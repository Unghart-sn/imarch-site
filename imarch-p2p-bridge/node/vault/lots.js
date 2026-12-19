'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { sha256hex, isHex32 } = require('../util/crypto')

const SAFE_SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/
const SAFE_FILE = /^[A-Za-z0-9][A-Za-z0-9._ -]{0,119}$/

function safeSegment (value, what) {
  const s = String(value == null ? '' : value).trim()
  if (!SAFE_SEGMENT.test(s) || s.indexOf('..') !== -1) {
    const err = new Error('unsafe ' + what + ': must match ' + SAFE_SEGMENT)
    err.code = 'UNSAFE_PATH'
    throw err
  }
  return s
}

function safeFileName (value) {
  const base = path.basename(String(value || '').trim())
  if (!SAFE_FILE.test(base) || base.indexOf('..') !== -1) {
    const err = new Error('unsafe file name')
    err.code = 'UNSAFE_PATH'
    throw err
  }
  return base
}

function dateOf (timestamp) {
  return new Date(Number(timestamp) || Date.now()).toISOString().slice(0, 10)
}

class Vault {
  constructor (opts) {
    this.dir = path.resolve(opts.dir)
    this.logger = opts.logger
    fs.mkdirSync(path.join(this.dir, 'lots'), { recursive: true })
  }

  lotDir (lotId, nodeMarker, date) {
    const lot = safeSegment(lotId, 'lot_id')
    const marker = safeSegment(nodeMarker, 'node_marker')
    const dir = path.resolve(this.dir, 'lots', lot, date + '_' + marker)
    if (dir.indexOf(this.dir + path.sep) !== 0) {
      const err = new Error('path escapes vault')
      err.code = 'UNSAFE_PATH'
      throw err
    }
    return dir
  }

  // Отправка: браузер отдал байты, узел сам считает SHA-256
  async prepareOutgoing (opts) {
    const limits = opts.limits
    const lot = safeSegment(opts.lot_id, 'lot_id')
    const marker = safeSegment(opts.node_marker, 'node_marker')
    const files = opts.files
    if (!Array.isArray(files) || files.length === 0) {
      const err = new Error('files[] is required')
      err.code = 'BAD_REQUEST'
      throw err
    }
    if (files.length > limits.maxFilesPerPassport) {
      const err = new Error('too many files (max ' + limits.maxFilesPerPassport + ')')
      err.code = 'TOO_MANY_FILES'
      throw err
    }
    const out = []
    let inlineTotal = 0
    for (const f of files) {
      const name = safeFileName(f.name)
      const bytes = f.bytes || (typeof f.dataBase64 === 'string' ? Buffer.from(f.dataBase64, 'base64') : null)
      if (!bytes || bytes.length === 0) {
        const err = new Error('no bytes received for ' + name)
        err.code = 'BAD_REQUEST'
        throw err
      }
      const size = bytes.length
      const digest = sha256hex(bytes)
      const inline = size <= limits.maxFileBytes
      if (inline) inlineTotal += size
      const item = { name: name, sha256: digest, size: size, blob_ref: (inline ? 'inline:sha256:' : 'local:sha256:') + digest }
      if (inline) item.data = bytes.toString('base64')
      out.push(item)
    }
    if (inlineTotal > limits.maxPassportBytes) {
      const err = new Error('passport payload too large (max ' + limits.maxPassportBytes + ' B inline)')
      err.code = 'PAYLOAD_TOO_LARGE'
      throw err
    }
    return { lot_id: lot, node_marker: marker, title: String(opts.title || '').slice(0, 300), files: out }
  }

  // Приём: sha256 + подпись (подпись проверена в apply/ingest), раскладка на диск
  async acceptWorkPassport (record) {
    const payload = record.payload || {}
    const lot = safeSegment(payload.lot_id, 'lot_id')
    const marker = safeSegment(payload.node_marker, 'node_marker')
    const date = dateOf(record.timestamp)
    const dir = this.lotDir(lot, marker, date)
    fs.mkdirSync(dir, { recursive: true })

    const files = []
    let allVerified = true

    for (const f of (payload.files || [])) {
      const name = safeFileName(f.name)
      const expected = String(f.sha256 || '').toLowerCase()
      if (!isHex32(expected)) { allVerified = false; continue }

      const bytes = typeof f.data === 'string' && f.data.length ? Buffer.from(f.data, 'base64') : null
      const target = path.join(dir, name)
      let verified = false

      if (bytes) {
        verified = sha256hex(bytes) === expected && (f.size == null || Number(f.size) === bytes.length)
        if (verified) {
          const exists = fs.existsSync(target)
          if (!exists || sha256hex(fs.readFileSync(target)) !== expected) fs.writeFileSync(target, bytes)
        } else {
          allVerified = false
        }
      } else {
        allVerified = false
      }

      const tsr = {
        type: 'work-passport-file',
        lot_id: lot,
        node_marker: marker,
        name: name,
        sha256: expected,
        size: f.size == null ? null : Number(f.size),
        blob_ref: f.blob_ref || null,
        authorKey: record.authorKey,
        timestamp: record.timestamp,
        signature: record.sig,
        recordHash: record.hash || null,
        verified: verified,
        stored: verified ? path.relative(this.dir, target) : null,
        receivedAt: new Date().toISOString()
      }
      fs.writeFileSync(path.join(dir, name + '.tsr'), JSON.stringify(tsr, null, 2))

      files.push({
        name: name,
        sha256: expected,
        size: f.size == null ? null : Number(f.size),
        blob_ref: f.blob_ref || null,
        verified: verified,
        path: verified ? path.relative(this.dir, target) : null
      })
    }

    const manifest = {
      lot_id: lot,
      node_marker: marker,
      title: payload.title || '',
      files: files.map(f => ({ name: f.name, sha256: f.sha256, size: f.size, blob_ref: f.blob_ref })),
      authorKey: record.authorKey,
      timestamp: record.timestamp,
      signature: record.sig,
      recordHash: record.hash || null,
      receivedAt: new Date().toISOString()
    }
    const manifestPath = path.join(dir, 'manifest.json')
    const next = JSON.stringify(manifest, null, 2)
    if (!fs.existsSync(manifestPath) || fs.readFileSync(manifestPath, 'utf8') !== next) {
      fs.writeFileSync(manifestPath, next)
    }

    return {
      lot_id: lot,
      node_marker: marker,
      title: payload.title || '',
      files: files,
      authorKey: record.authorKey,
      timestamp: record.timestamp,
      signature: record.sig,
      recordHash: record.hash || null,
      dir: dir,
      verified: allVerified
    }
  }
}

module.exports = { Vault, safeSegment, safeFileName }
