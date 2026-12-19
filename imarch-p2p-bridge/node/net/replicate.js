'use strict'

const { pipeline } = require('node:stream')
const Hyperswarm = require('hyperswarm')
const b4a = require('b4a')
const { bufToHex, hexToBuf } = require('../util/crypto')

let CS_MAJOR = 7
try {
  CS_MAJOR = Number(String(require('corestore/package.json').version).split('.')[0]) || 7
} catch { CS_MAJOR = 7 }

class RoomReplicator {
  constructor (opts) {
    this.room = opts.room
    this.logger = opts.logger
    this.discovery = null
    this.streams = new Set()
    this.swarm = new Hyperswarm()
    this.swarm.on('connection', (conn, peerInfo) => this._onConnection(conn, peerInfo))
    this.swarm.on('error', (err) => this.logger.warn('data swarm error', { room: this.room.roomKeyHex, err: String(err && err.message || err) }))
  }

  publicKey () { return bufToHex(this.swarm.keyPair.publicKey) }

  dial (hex) {
    const buf = hexToBuf(hex)
    if (!buf) return false
    try { this.swarm.joinPeer(buf); return true } catch { return false }
  }

  async join () {
    if (!this.room.base) throw new Error('room base is not ready')
    this.discovery = this.swarm.join(this.room.base.discoveryKey, { server: true, client: true })
    if (this.discovery && typeof this.discovery.flushed === 'function') {
      this.discovery.flushed().catch(() => {})
    }
    this.logger.info('data topic joined', { room: this.room.roomKeyHex, discoveryKey: bufToHex(this.room.base.discoveryKey) })
    return this.discovery
  }

  _onConnection (conn, peerInfo) {
    const peerHex = bufToHex(peerInfo.publicKey)
    const store = this.room.store
    if (!store) { conn.destroy(); return }

    let stream = null
    try {
      if (CS_MAJOR >= 7) {
        stream = store.replicate(conn)
      } else {
        stream = store.replicate(!!peerInfo.client)
        pipeline(stream, conn, stream, () => {})
      }
    } catch (err) {
      this.logger.warn('replicate failed', { room: this.room.roomKeyHex, err: String(err && err.message || err) })
      conn.destroy()
      return
    }

    this.streams.add(stream)
    this.room.addPeer(peerHex)

    let cleaned = false
    const cleanup = () => {
      if (cleaned) return
      cleaned = true
      this.streams.delete(stream)
      this.room.removePeer(peerHex)
    }
    conn.on('close', cleanup)
    conn.on('error', () => {})
    if (stream && stream !== conn && typeof stream.on === 'function') {
      stream.on('close', cleanup)
      stream.on('error', () => {})
    }
  }

  destroy () {
    for (const s of this.streams) { try { if (typeof s.destroy === 'function') s.destroy() } catch {} }
    this.streams.clear()
    try { this.swarm.destroy() } catch {}
  }
}

module.exports = { RoomReplicator, CS_MAJOR }
