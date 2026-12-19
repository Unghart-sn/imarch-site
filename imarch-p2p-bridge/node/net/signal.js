'use strict'

const { EventEmitter } = require('node:events')
const Hyperswarm = require('hyperswarm')
const b4a = require('b4a')
const { bufToHex, hexToBuf, isHex32 } = require('../util/crypto')

const MAX_LINE = 16 * 1024
const HELLO_TIMEOUT = 15000
const REHELLO_INTERVAL = 5000

class LineReader {
  constructor (onLine, onOverflow) {
    this.chunks = []
    this.size = 0
    this.onLine = onLine
    this.onOverflow = onOverflow
  }
  push (chunk) {
    this.chunks.push(chunk)
    this.size += chunk.length
    if (this.size > MAX_LINE) { this.chunks = []; this.size = 0; this.onOverflow(); return }
    const buf = this.chunks.length === 1 ? this.chunks[0] : b4a.concat(this.chunks)
    let start = 0
    for (let i = 0; i < buf.length; i++) {
      if (buf[i] !== 0x0a) continue
      const line = b4a.toString(buf.subarray(start, i), 'utf8')
      start = i + 1
      if (line) this.onLine(line)
    }
    const rest = buf.subarray(start)
    this.chunks = rest.length ? [rest] : []
    this.size = rest.length
  }
}

class Signaling extends EventEmitter {
  constructor (opts) {
    super()
    this.manager = opts.manager
    this.identity = opts.identity
    this.logger = opts.logger
    this.discoveries = new Map()
    this.conns = new Map()
    this.swarm = new Hyperswarm()
    this.swarm.on('connection', (conn, peerInfo) => this._onConnection(conn, peerInfo))
    this.swarm.on('error', (err) => this.logger.error('signal swarm error', { err: String(err && err.message || err) }))
    this._timer = setInterval(() => this._rehello(), REHELLO_INTERVAL)
    if (typeof this._timer.unref === 'function') this._timer.unref()
  }

  publicKey () { return bufToHex(this.swarm.keyPair.publicKey) }

  dial (hex) {
    const buf = hexToBuf(hex)
    if (!buf) return false
    try { this.swarm.joinPeer(buf); return true } catch (err) {
      this.logger.warn('joinPeer failed', { err: String(err && err.message || err) })
      return false
    }
  }

  async join (room) {
    if (this.discoveries.has(room.roomKeyHex)) return
    this.discoveries.set(room.roomKeyHex, this.swarm.join(room.roomKey, { server: true, client: true }))
    this.logger.info('signal topic joined', { room: room.roomKeyHex })
  }

  async leave (room) {
    this.discoveries.delete(room.roomKeyHex)
    try { await this.swarm.leave(room.roomKey) } catch {}
  }

  _helloFor (room) {
    return {
      t: 'hello',
      v: 1,
      room: room.roomKeyHex,
      base: room.baseKeyHex,
      writer: room.localWriterHex,
      identity: this.identity.publicKeyHex
    }
  }

  _onConnection (conn, peerInfo) {
    const peerHex = bufToHex(peerInfo.publicKey)
    const topics = (peerInfo.topics || []).map(t => bufToHex(t))
    const rooms = topics.map(t => this.manager.get(t)).filter(Boolean)

    let gotHello = false
    let closed = false
    this.conns.set(conn, { conn: conn, peerHex: peerHex, topics: topics })

    const reader = new LineReader(
      (line) => {
        let frame = null
        try { frame = JSON.parse(line) } catch { return }
        if (!frame || typeof frame !== 'object') return
        gotHello = true
        this._onFrame(conn, peerHex, frame).catch(err => this.logger.warn('signal frame failed', { err: String(err && err.message || err) }))
      },
      () => conn.destroy()
    )

    conn.on('data', (chunk) => reader.push(chunk))
    conn.on('error', () => {})
    conn.on('close', () => {
      if (closed) return
      closed = true
      this.conns.delete(conn)
      for (const room of rooms) room.removeSignalPeer(peerHex)
    })

    const timer = setTimeout(() => { if (!gotHello) conn.destroy() }, HELLO_TIMEOUT)
    if (typeof timer.unref === 'function') timer.unref()

    for (const room of rooms) {
      room.addSignalPeer(peerHex)
      try { conn.write(JSON.stringify(this._helloFor(room)) + '\n') } catch {}
    }
    this.logger.info('signal peer connected', { peer: peerHex, rooms: rooms.map(r => r.roomKeyHex) })
  }

  async _onFrame (conn, peerHex, frame) {
    if (frame.t !== 'hello' && frame.t !== 'welcome') return
    const room = this.manager.get(frame.room)
    if (!room) return

    if (isHex32(frame.base) && frame.base !== room.baseKeyHex) {
      if (this.manager.canAdopt(room) && frame.base < room.baseKeyHex) {
        const ok = await this.manager.adoptBase(room.roomKeyHex, frame.base)
        if (ok) {
          const fresh = this.manager.get(room.roomKeyHex)
          if (fresh) {
            await this.join(fresh)
            try { conn.write(JSON.stringify(this._helloFor(fresh)) + '\n') } catch {}
          }
          return
        }
      }
      this.logger.warn('base key mismatch', { room: room.roomKeyHex, local: room.baseKeyHex, remote: frame.base })
    }

    if (isHex32(frame.writer) && frame.writer !== room.localWriterHex) {
      room.remoteWriters.set(peerHex, { writer: frame.writer, identity: frame.identity || null })
      await room.addMember(frame.writer, frame.identity)
    }

    try {
      conn.write(JSON.stringify({
        t: 'welcome',
        v: 1,
        room: room.roomKeyHex,
        base: room.baseKeyHex,
        writer: room.localWriterHex,
        identity: this.identity.publicKeyHex
      }) + '\n')
    } catch {}
  }

  _rehello () {
    for (const entry of this.conns.values()) {
      const conn = entry.conn
      if (conn.destroyed) continue
      for (const room of this.manager.list()) {
        if (room._closed || !room.base) continue
        if (!room.base.writable) {
          try { conn.write(JSON.stringify(this._helloFor(room)) + '\n') } catch {}
        }
      }
    }
  }

  destroy () {
    clearInterval(this._timer)
    for (const entry of this.conns.values()) { try { entry.conn.destroy() } catch {} }
    this.conns.clear()
    try { this.swarm.destroy() } catch {}
  }
}

module.exports = { Signaling, LineReader }
