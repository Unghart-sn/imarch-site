'use strict'

const { WebSocketServer } = require('ws')
const { randomUUID } = require('node:crypto')

const MAX_PAYLOAD = 4 * 1024 * 1024

class Bridge {
  constructor (opts) {
    this.config = opts.config
    this.identity = opts.identity
    this.manager = opts.manager
    this.logger = opts.logger
    this.signaling = opts.signaling
    this.clients = new Set()
    this.wss = null
  }

  _originAllowed (origin, req) {
    if (!origin) return this.config.allowNoOrigin === true
    if (this.config.origins.indexOf(origin) === -1) return false
    // защита от DNS-rebinding: Host должен быть локальным
    const host = String((req && req.headers && req.headers.host) || '')
    return /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/i.test(host)
  }

  async listen (port, host) {
    this.wss = new WebSocketServer({
      host: host,
      port: port,
      maxPayload: MAX_PAYLOAD,
      verifyClient: (info, callback) => {
        if (this._originAllowed(info.origin, info.req)) return callback(true)
        this.logger.warn('ws origin rejected', { origin: info.origin || null })
        callback(false, 403, 'origin not allowed')
      }
    })
    this.wss.on('connection', (ws, req) => this._onConnection(ws, req))
    this.wss.on('error', (err) => this.logger.error('ws server error', { err: String(err && err.message || err) }))
    await new Promise((resolve, reject) => {
      this.wss.once('listening', resolve)
      this.wss.once('error', reject)
    })
    return this.wss.address()
  }

  _onConnection (ws, req) {
    const client = { id: randomUUID(), ws: ws, origin: (req.headers && req.headers.origin) || null }
    this.clients.add(client)
    ws.on('message', (data) => {
      this._handleMessage(client, data).catch(err => {
        this._send(client, { type: 'error', error: { code: 'internal', message: String(err && err.message || err) } })
      })
    })
    ws.on('close', () => this.clients.delete(client))
    ws.on('error', () => this.clients.delete(client))
    this._send(client, { type: 'event', event: 'status', data: this.status() })
  }

  _send (client, payload) {
    try { if (client.ws.readyState === 1) client.ws.send(JSON.stringify(payload)) } catch {}
  }

  broadcast (event, data) {
    const payload = JSON.stringify({ type: 'event', event: event, data: data })
    for (const client of this.clients) {
      try { if (client.ws.readyState === 1) client.ws.send(payload) } catch {}
    }
  }

  async _handleMessage (client, data) {
    let msg = null
    try { msg = JSON.parse(data.toString('utf8')) } catch {
      return this._send(client, { type: 'error', error: { code: 'bad_json' } })
    }
    if (!msg || typeof msg !== 'object') return
    const id = msg.id === undefined ? null : msg.id
    try {
      const result = await this._dispatch(msg.method, msg.params || {})
      this._send(client, { id: id, ok: true, result: result })
    } catch (err) {
      this._send(client, { id: id, ok: false, error: { code: err.code || 'error', message: String(err.message || err) } })
    }
  }

  async _dispatch (method, params) {
    switch (method) {
      case 'ping':
        return { pong: Date.now() }

      case 'get_status':
        return this.status()

      case 'get_identity':
        return { publicKey: this.identity.publicKeyHex, fingerprint: this.identity.fingerprint }

      case 'join_room': {
        const room = await this.manager.joinRoom({
          topicSeed: params.topicSeed,
          title: params.title,
          baseKey: params.baseKey || null
        })
        return room.summary()
      }

      case 'leave_room': {
        const room = this.manager.get(params.roomKey)
        const ok = await this.manager.leaveRoom(params.roomKey)
        if (ok && room) { try { await this.signaling.leave(room) } catch {} }
        return { left: ok }
      }

      case 'send_message': {
        const room = this._room(params.roomKey)
        const rec = await room.sendMessage({ text: params.text, kind: params.kind })
        return { queued: true, timestamp: rec.timestamp, authorKey: rec.authorKey, sig: rec.sig }
      }

      case 'send_work_passport': {
        const room = this._room(params.roomKey)
        const rec = await room.sendWorkPassport({
          lot_id: params.lot_id,
          node_marker: params.node_marker,
          title: params.title,
          files: Array.isArray(params.files) ? params.files : []
        })
        return {
          queued: true,
          timestamp: rec.timestamp,
          files: rec.payload.files.map(f => ({ name: f.name, sha256: f.sha256, size: f.size, blob_ref: f.blob_ref }))
        }
      }

      case 'get_log': {
        const room = this._room(params.roomKey)
        return room.exportLog(params.format === 'markdown' ? 'markdown' : 'json')
      }

      default: {
        const err = new Error('unknown method: ' + method)
        err.code = 'UNKNOWN_METHOD'
        throw err
      }
    }
  }

  _room (roomKey) {
    const room = this.manager.get(roomKey)
    if (!room) {
      const err = new Error('room is not joined')
      err.code = 'ROOM_NOT_JOINED'
      throw err
    }
    return room
  }

  status () {
    const rooms = this.manager.list().map(r => r.summary())
    return {
      node: {
        version: this.config.version,
        host: this.config.host,
        port: this.config.port,
        uptimeSec: Math.round(process.uptime()),
        pid: process.pid,
        signalSwarmKey: this.signaling ? this.signaling.publicKey() : null
      },
      identity: { publicKey: this.identity.publicKeyHex, fingerprint: this.identity.fingerprint },
      origins: this.config.origins,
      vaultDir: this.config.vaultDir,
      rooms: rooms,
      peers: { data: rooms.reduce((n, r) => n + r.peers, 0), signal: rooms.reduce((n, r) => n + r.signalPeers, 0) }
    }
  }

  async close () {
    for (const client of this.clients) { try { client.ws.close() } catch {} }
    this.clients.clear()
    if (this.wss) await new Promise((resolve) => this.wss.close(resolve))
    this.wss = null
  }
}

module.exports = { Bridge }
