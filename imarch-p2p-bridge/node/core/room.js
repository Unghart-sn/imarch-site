'use strict'

const { EventEmitter } = require('node:events')
const path = require('node:path')
const Corestore = require('corestore')
const Autobase = require('autobase')
const b4a = require('b4a')

const {
  RECORD_VERSION, sha256hex, bufToHex, hexToBuf, isHex32,
  signRecord, verifyRecord, topicKeyOf
} = require('../util/crypto')
const { saveConfig } = require('../config')

const VIEW_NAME = 'view'
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

class Room extends EventEmitter {
  constructor (opts) {
    super()
    this.topicSeed = opts.topicSeed
    this.roomKey = opts.roomKey
    this.roomKeyHex = bufToHex(opts.roomKey)
    this.title = opts.title || ''
    this.storageRoot = opts.storageRoot
    this.storageDir = opts.storageDir
    this.identity = opts.identity
    this.logger = opts.logger
    this.vault = opts.vault
    this.limits = opts.limits

    this.requestedBaseKey = opts.baseKey || null
    this.alreadyJoined = !!opts.alreadyJoined
    this.baseKeyHex = null
    this.createdLocally = false
    this.appended = 0

    this.store = null
    this.base = null
    this.localWriterHex = null

    this.cursor = 0
    this.seen = new Set()
    this.members = new Map()
    this.records = []
    this.peers = new Set()
    this.signalPeers = new Set()
    this.remoteWriters = new Map()

    this._closed = false
    this._draining = false
    this._dirty = false
    this._syncTimer = null
    this._lastSyncCount = -1
    this._memberThrottle = new Map()
    this._onRegistryChange = opts.onRegistryChange || (() => {})
  }

  async open () {
    this.store = new Corestore(this.storageDir)
    await this.store.ready()
    this._createBase(this.alreadyJoined ? null : this.requestedBaseKey)
    await this.base.ready()
    this.baseKeyHex = bufToHex(this.base.key)
    this.localWriterHex = bufToHex(this.base.local.key)
    await this.base.update()
    await this._drain()
    try { await this.base.update() } catch {}
    return this
  }

  _createBase (bootstrapHex) {
    const bootstrap = bootstrapHex ? hexToBuf(bootstrapHex) : null
    const room = this
    this.createdLocally = bootstrap === null

    this.base = new Autobase(this.store, bootstrap, {
      optimistic: false,
      ackInterval: 1000,
      open: (viewStore) => viewStore.get(VIEW_NAME),
      // apply обязан быть детерминированным: только view + host
      apply: async function apply (nodes, view, host) {
        for (const node of nodes) {
          const raw = node.value
          if (!raw) continue
          let rec = null
          try { rec = JSON.parse(b4a.toString(raw, 'utf8')) } catch { rec = null }
          if (!rec || rec.v !== RECORD_VERSION) continue
          if (rec.room && rec.room !== room.roomKeyHex) continue
          if (!verifyRecord(rec)) continue
          if (rec.type === 'member-add') {
            const key = isHex32(rec.writer) ? hexToBuf(rec.writer) : null
            if (key) await host.addWriter(key, { indexer: true })
            await view.append(raw)
            continue
          }
          await view.append(raw)
        }
      }
    })

    this.base.on('update', () => {
      this._drain().catch(err => this.logger.error('drain failed', { room: this.roomKeyHex, err: String(err && err.message || err) }))
    })
    this.base.on('writable', () => this.emit('room-event', { event: 'room_writable', data: { roomKey: this.roomKeyHex } }))
    this.base.on('unwritable', () => this.emit('room-event', { event: 'room_unwritable', data: { roomKey: this.roomKeyHex } }))
    this.base.on('is-indexer', () => this.emit('room-event', { event: 'room_indexer', data: { roomKey: this.roomKeyHex } }))
    this.base.on('warning', (w) => this.logger.warn('autobase warning', { room: this.roomKeyHex, warning: String(w) }))
    this.base.on('error', (err) => this.logger.error('autobase error', { room: this.roomKeyHex, err: String(err && err.message || err) }))
  }

  // ---------- чтение view ----------

  async _drain () {
    if (this._closed || !this.base) return
    if (this._draining) { this._dirty = true; return }
    this._draining = true
    try {
      do {
        this._dirty = false
        const view = this.base && this.base.view
        if (!view || typeof view.length !== 'number') break
        if (view.length < this.cursor) {
          this.logger.warn('view rewound, reindexing', { room: this.roomKeyHex, from: this.cursor, to: view.length })
          this.cursor = 0
          this.records = []
          this.members.clear()
          this.seen.clear()
        }
        while (this.cursor < view.length) {
          const raw = await view.get(this.cursor)
          if (!raw) break
          this.cursor++
          try { await this._ingest(raw) } catch (err) {
            this.logger.warn('ingest failed', { room: this.roomKeyHex, err: String(err && err.message || err) })
          }
        }
      } while (this._dirty && !this._closed)
    } finally {
      this._draining = false
      this._scheduleSyncCheck()
    }
  }

  async _ingest (raw) {
    const hash = sha256hex(raw)
    if (this.seen.has(hash)) return
    let rec = null
    try { rec = JSON.parse(b4a.toString(raw, 'utf8')) } catch { return }
    if (!rec || rec.v !== RECORD_VERSION) return
    if (rec.room && rec.room !== this.roomKeyHex) return
    if (!verifyRecord(rec)) {
      this.logger.warn('record with invalid signature dropped', { room: this.roomKeyHex, authorKey: rec.authorKey || null })
      return
    }
    this.seen.add(hash)

    if (rec.type === 'member-add') {
      if (isHex32(rec.writer)) {
        this.members.set(rec.writer, isHex32(rec.identity) ? rec.identity : null)
        if (rec.writer === this.localWriterHex) {
          this.emit('room-event', { event: 'room_writable', data: { roomKey: this.roomKeyHex } })
        }
      }
      return
    }

    const entry = Object.assign({}, rec, { hash: hash })
    this.records.push(entry)

    if (rec.type === 'work-passport') {
      const artifact = await this.vault.acceptWorkPassport(entry)
      this.emit('room-event', { event: 'lot_artifact_received', data: artifact })
    } else {
      this.emit('room-event', { event: 'new_message', data: entry })
    }
  }

  _scheduleSyncCheck () {
    if (this._syncTimer || this._closed) return
    this._syncTimer = setTimeout(() => {
      this._syncTimer = null
      if (this._closed || !this.base) return
      const indexed = typeof this.base.indexedLength === 'number' ? this.base.indexedLength : 0
      const total = this.base.length || 0
      if (indexed >= total && this._lastSyncCount !== this.records.length) {
        this._lastSyncCount = this.records.length
        this.emit('room-event', {
          event: 'sync_complete',
          data: { roomKey: this.roomKeyHex, records: this.records.length, baseLength: total }
        })
      }
    }, 300)
    if (typeof this._syncTimer.unref === 'function') this._syncTimer.unref()
  }

  // ---------- запись ----------

  async _append (rec) {
    rec.sig = signRecord(rec, this.identity)
    await this.base.append(b4a.from(JSON.stringify(rec), 'utf8'))
    this.appended++
    await this.base.update()
    return rec
  }

  async waitWritable (timeoutMs, mustBeWritable) {
    const deadline = Date.now() + (timeoutMs || 5000)
    while (Date.now() < deadline) {
      if (this.base && this.base.writable) return true
      await sleep(100)
    }
    if (mustBeWritable) {
      const err = new Error('room is not writable: writer confirmation is pending')
      err.code = 'ROOM_NOT_WRITABLE'
      throw err
    }
    return !!(this.base && this.base.writable)
  }

  async sendMessage (opts) {
    await this.waitWritable(5000, true)
    const rec = {
      v: RECORD_VERSION,
      type: 'message',
      room: this.roomKeyHex,
      authorKey: this.identity.publicKeyHex,
      writer: this.localWriterHex,
      timestamp: Date.now(),
      body: { kind: opts.kind || 'text', text: String(opts.text == null ? '' : opts.text).slice(0, this.limits.maxTextBytes) }
    }
    return this._append(rec)
  }

  async sendWorkPassport (opts) {
    await this.waitWritable(5000, true)
    const payload = await this.vault.prepareOutgoing({
      lot_id: opts.lot_id, node_marker: opts.node_marker, title: opts.title, files: opts.files, limits: this.limits
    })
    const rec = {
      v: RECORD_VERSION,
      type: 'work-passport',
      room: this.roomKeyHex,
      authorKey: this.identity.publicKeyHex,
      writer: this.localWriterHex,
      timestamp: Date.now(),
      payload: payload
    }
    rec.sig = signRecord(rec, this.identity)
    await this.vault.acceptWorkPassport(Object.assign({}, rec, { hash: null }))
    delete rec.sig
    return this._append(rec)
  }

  async addMember (writerHex, identityHex) {
    if (!this.base || !this.base.writable) return false
    if (!isHex32(writerHex)) return false
    if (writerHex === this.localWriterHex) return false
    if (this.members.has(writerHex)) return false
    const last = this._memberThrottle.get(writerHex) || 0
    if (Date.now() - last < 30000) return false
    this._memberThrottle.set(writerHex, Date.now())
    this.logger.info('adding writer', { room: this.roomKeyHex, writer: writerHex })
    await this._append({
      v: RECORD_VERSION,
      type: 'member-add',
      room: this.roomKeyHex,
      writer: writerHex,
      identity: isHex32(identityHex) ? identityHex : null,
      authorKey: this.identity.publicKeyHex,
      timestamp: Date.now()
    })
    return true
  }

  // ---------- пиры / статус ----------

  addPeer (peerHex) {
    if (this.peers.has(peerHex)) return
    this.peers.add(peerHex)
    this.emit('room-event', { event: 'peer_joined', data: { roomKey: this.roomKeyHex, peer: peerHex, plane: 'data', peers: this.peers.size } })
  }

  removePeer (peerHex) {
    if (!this.peers.delete(peerHex)) return
    this.emit('room-event', { event: 'peer_left', data: { roomKey: this.roomKeyHex, peer: peerHex, plane: 'data', peers: this.peers.size } })
  }

  addSignalPeer (peerHex) { this.signalPeers.add(peerHex) }
  removeSignalPeer (peerHex) { this.signalPeers.delete(peerHex) }

  summary () {
    const base = this.base
    return {
      roomKey: this.roomKeyHex,
      title: this.title,
      baseKey: base ? bufToHex(base.key) : null,
      discoveryKey: base ? bufToHex(base.discoveryKey) : null,
      writable: !!(base && base.writable),
      isIndexer: !!(base && base.isIndexer),
      baseLength: base ? base.length : 0,
      indexedLength: base && typeof base.indexedLength === 'number' ? base.indexedLength : 0,
      records: this.records.length,
      members: this.members.size,
      peers: this.peers.size,
      signalPeers: this.signalPeers.size,
      localWriter: this.localWriterHex,
      createdLocally: this.createdLocally
    }
  }

  exportLog (format) {
    const entries = this.records.map(r => ({
      timestamp: r.timestamp,
      type: r.type,
      authorKey: r.authorKey,
      writer: r.writer || null,
      hash: r.hash,
      body: r.body || null,
      payload: r.payload || null,
      sig: r.sig
    }))
    const exportedAt = new Date().toISOString()
    let document
    if (format === 'markdown') {
      const lines = [
        '# IMARCH P2P log - ' + (this.title || this.roomKeyHex),
        '',
        '- roomKey: ' + this.roomKeyHex,
        '- baseKey: ' + this.baseKeyHex,
        '- exportedAt: ' + exportedAt,
        '- entries: ' + entries.length,
        ''
      ]
      for (const e of entries) {
        const when = new Date(e.timestamp || 0).toISOString()
        if (e.type === 'work-passport') {
          lines.push('## ' + when + ' - work-passport - ' + e.payload.lot_id)
          lines.push('')
          lines.push('- node_marker: ' + e.payload.node_marker)
          lines.push('- title: ' + (e.payload.title || ''))
          for (const f of (e.payload.files || [])) {
            lines.push('- file: ' + f.name + ' - ' + f.size + ' B - sha256 ' + f.sha256)
          }
        } else {
          lines.push('## ' + when + ' - ' + ((e.body && e.body.kind) || 'text'))
          lines.push('')
          lines.push('- authorKey: ' + e.authorKey)
          lines.push('')
          lines.push(String((e.body && e.body.text) || '').replace(/^/gm, '> '))
        }
        lines.push('')
      }
      document = lines.join('\n')
    } else {
      document = JSON.stringify({ roomKey: this.roomKeyHex, baseKey: this.baseKeyHex, exportedAt: exportedAt, entries: entries }, null, 2)
    }
    return {
      format: format === 'markdown' ? 'markdown' : 'json',
      roomKey: this.roomKeyHex,
      baseKey: this.baseKeyHex,
      exportedAt: exportedAt,
      count: entries.length,
      document: document,
      sha256: sha256hex(Buffer.from(document, 'utf8'))
    }
  }

  async close () {
    this._closed = true
    if (this._syncTimer) { clearTimeout(this._syncTimer); this._syncTimer = null }
    try { if (this.base) await this.base.close() } catch {}
    try { if (this.store) await this.store.close() } catch {}
    this.base = null
    this.store = null
  }
}

class RoomManager extends EventEmitter {
  constructor (opts) {
    super()
    this.config = opts.config
    this.identity = opts.identity
    this.logger = opts.logger
    this.vault = opts.vault
    this.rooms = new Map()
  }

  get (roomKeyHex) { return this.rooms.get(roomKeyHex) || null }
  list () { return Array.from(this.rooms.values()) }

  async joinRoom (opts) {
    const topicSeed = opts.topicSeed
    if (!topicSeed || typeof topicSeed !== 'string' || topicSeed.length < 8) {
      const err = new Error('topicSeed must be a string of at least 8 characters')
      err.code = 'BAD_TOPIC_SEED'
      throw err
    }
    const roomKey = topicKeyOf(topicSeed)
    const roomKeyHex = bufToHex(roomKey)
    const existing = this.rooms.get(roomKeyHex)
    if (existing) return existing

    const stored = (this.config.rooms || []).find(r => r.roomKey === roomKeyHex)
    const baseKey = (opts.baseKey && isHex32(opts.baseKey)) ? opts.baseKey : ((stored && stored.baseKey) || null)
    const alreadyJoined = !!(stored && stored.joined)

    const room = new Room({
      storageRoot: path.join(this.config.storageDir, 'rooms'),
      storageDir: path.join(this.config.storageDir, 'rooms', roomKeyHex),
      topicSeed: topicSeed,
      roomKey: roomKey,
      title: opts.title || (stored && stored.title) || '',
      baseKey: baseKey,
      alreadyJoined: alreadyJoined,
      identity: this.identity,
      logger: this.logger,
      vault: this.vault,
      limits: this.config.limits,
      onRegistryChange: (r) => this.persistRoom(r)
    })

    room.on('room-event', (ev) => this.emit('room-event', ev))

    this.rooms.set(roomKeyHex, room)
    await room.open()
    this.persistRoom(room)
    this.emit('room', room)
    return room
  }

  persistRoom (room) {
    const rooms = this.config.rooms || (this.config.rooms = [])
    const i = rooms.findIndex(r => r.roomKey === room.roomKeyHex)
    const prev = i === -1 ? null : rooms[i]
    const entry = {
      roomKey: room.roomKeyHex,
      topicSeed: room.topicSeed,
      title: room.title,
      baseKey: room.baseKeyHex,
      joined: true,
      createdAt: (prev && prev.createdAt) || new Date().toISOString()
    }
    if (i === -1) rooms.push(entry); else rooms[i] = entry
    saveConfig(this.config)
  }

  async openAll () {
    for (const entry of (this.config.rooms || []).slice()) {
      try {
        await this.joinRoom({ topicSeed: entry.topicSeed, title: entry.title, baseKey: entry.baseKey })
      } catch (err) {
        this.logger.error('failed to reopen room', { room: entry.roomKey, err: String(err && err.message || err) })
      }
    }
  }

  // Свежая (пустая) комната может принять чужой base-ключ: детерминированный tie-break.
  canAdopt (room) {
    return !!(room && room.createdLocally && room.appended === 0 && room.records.length === 0)
  }

  async adoptBase (roomKeyHex, baseKeyHex) {
    const room = this.rooms.get(roomKeyHex)
    if (!room || !isHex32(baseKeyHex)) return false
    if (room.baseKeyHex === baseKeyHex) return false
    if (!this.canAdopt(room)) {
      this.logger.warn('cannot adopt remote base (room is not empty)', { room: roomKeyHex, local: room.baseKeyHex, remote: baseKeyHex })
      return false
    }
    const fs = require('node:fs')
    const entry = (this.config.rooms || []).find(r => r.roomKey === roomKeyHex) || {}
    this.logger.info('adopting remote base key', { room: roomKeyHex, baseKey: baseKeyHex })
    this.rooms.delete(roomKeyHex)
    try { await room.close() } catch {}
    try { fs.rmSync(room.storageDir, { recursive: true, force: true }) } catch {}
    const fresh = await this.joinRoom({ topicSeed: entry.topicSeed || room.topicSeed, title: room.title, baseKey: baseKeyHex })
    this.emit('room-adopted', fresh)
    return true
  }

  async leaveRoom (roomKeyHex) {
    const room = this.rooms.get(roomKeyHex)
    if (!room) return false
    this.rooms.delete(roomKeyHex)
    await room.close()
    this.config.rooms = (this.config.rooms || []).filter(r => r.roomKey !== roomKeyHex)
    saveConfig(this.config)
    return true
  }

  async close () {
    for (const room of Array.from(this.rooms.values())) await room.close()
    this.rooms.clear()
  }
}

module.exports = { Room, RoomManager, sleep }
