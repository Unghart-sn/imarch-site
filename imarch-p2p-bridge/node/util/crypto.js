'use strict'

const nodeCrypto = require('node:crypto')
const b4a = require('b4a')
const hcrypto = require('hypercore-crypto')

const SIGN_PREFIX = 'imarch-p2p-bridge/v1\n'
const RECORD_VERSION = 1

function sha256 (data) {
  return nodeCrypto.createHash('sha256').update(data).digest()
}
function sha256hex (data) {
  return sha256(data).toString('hex')
}
// topicKey = sha256(topicSeed)
function topicKeyOf (topicSeed) {
  return sha256(Buffer.from(String(topicSeed), 'utf8'))
}
function bufToHex (buf) {
  return b4a.toString(buf, 'hex')
}
function isHex32 (value) {
  return typeof value === 'string' && /^[0-9a-f]{64}$/.test(value)
}
function hexToBuf (hex) {
  if (!isHex32(hex)) return null
  const buf = b4a.from(hex, 'hex')
  return buf.length === 32 ? buf : null
}
function fingerprint (publicKeyHex) {
  const h = sha256hex(Buffer.from(publicKeyHex, 'hex')).slice(0, 32).toUpperCase()
  return h.match(/.{4}/g).join('-')
}
function stableStringify (value) {
  if (value === null || typeof value !== 'object') return JSON.stringify(value)
  if (Array.isArray(value)) return '[' + value.map(stableStringify).join(',') + ']'
  const keys = Object.keys(value).sort()
  return '{' + keys.map(k => JSON.stringify(k) + ':' + stableStringify(value[k])).join(',') + '}'
}
function signRecord (record, identity) {
  const rest = Object.assign({}, record)
  delete rest.sig
  const bytes = b4a.from(SIGN_PREFIX + stableStringify(rest), 'utf8')
  return bufToHex(hcrypto.sign(bytes, identity.secretKey))
}
function verifyRecord (record) {
  try {
    if (!record || typeof record !== 'object') return false
    if (!isHex32(record.authorKey)) return false
    if (typeof record.sig !== 'string' || record.sig.length !== 128) return false
    const rest = Object.assign({}, record)
    delete rest.sig
    const bytes = b4a.from(SIGN_PREFIX + stableStringify(rest), 'utf8')
    return hcrypto.verify(bytes, b4a.from(record.sig, 'hex'), b4a.from(record.authorKey, 'hex'))
  } catch {
    return false
  }
}

module.exports = {
  SIGN_PREFIX, RECORD_VERSION, sha256, sha256hex, topicKeyOf, bufToHex,
  hexToBuf, isHex32, fingerprint, stableStringify, signRecord, verifyRecord
}
