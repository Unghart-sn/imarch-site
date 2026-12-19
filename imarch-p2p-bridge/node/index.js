'use strict'

const { loadConfig, loadIdentity } = require('./config')
const { createLogger } = require('./util/logger')
const { Vault } = require('./vault/lots')
const { RoomManager } = require('./core/room')
const { Signaling } = require('./net/signal')
const { RoomReplicator } = require('./net/replicate')
const { Bridge } = require('./ws/server')

async function main () {
  const config = loadConfig()
  const logger = createLogger({ level: config.logLevel })
  const identity = loadIdentity(config.profileDir)

  logger.info('node starting', {
    version: config.version,
    host: config.host,
    port: config.port,
    profileDir: config.profileDir,
    storageDir: config.storageDir,
    vaultDir: config.vaultDir,
    origins: config.origins,
    fingerprint: identity.fingerprint
  })

  const vault = new Vault({ dir: config.vaultDir, logger: logger })
  const manager = new RoomManager({ config: config, identity: identity, logger: logger, vault: vault })
  const signaling = new Signaling({ manager: manager, identity: identity, logger: logger })
  const replicators = new Map()
  const bridge = new Bridge({ config: config, identity: identity, manager: manager, logger: logger, signaling: signaling })

  function attachRoom (room) {
    signaling.join(room).catch(err => logger.warn('signal join failed', { room: room.roomKeyHex, err: String(err && err.message || err) }))

    const rep = new RoomReplicator({ room: room, logger: logger })
    replicators.set(room.roomKeyHex, rep)
    rep.join()
      .then(() => {
        for (const peer of config.peers.data) rep.dial(peer)
      })
      .catch(err => logger.warn('data join failed', { room: room.roomKeyHex, err: String(err && err.message || err) }))

    logger.info('room joined', {
      room: room.roomKeyHex,
      dataSwarmKey: rep.publicKey(),
      baseKey: room.baseKeyHex,
      writable: !!(room.base && room.base.writable),
      createdLocally: room.createdLocally
    })
  }

  manager.on('room', attachRoom)
  manager.on('room-adopted', (room) => {
    const old = replicators.get(room.roomKeyHex)
    if (old) { try { old.destroy() } catch {} }
    attachRoom(room)
  })
  manager.on('room-event', (ev) => bridge.broadcast(ev.event, ev.data))

  const address = await bridge.listen(config.port, config.host)
  logger.info('ws listening', { url: 'ws://' + config.host + ':' + config.port, address: address })

  await manager.openAll()

  for (const peer of config.peers.signal) {
    if (signaling.dial(peer)) logger.info('dialing signal peer', { peer: peer })
  }

  logger.info('swarm keys', {
    signal: signaling.publicKey(),
    data: Array.from(replicators.keys()).reduce((acc, k) => { acc[k] = replicators.get(k).publicKey(); return acc }, {})
  })

  const shutdown = async (reason) => {
    logger.info('shutting down', { reason: reason })
    try { await bridge.close() } catch {}
    try { signaling.destroy() } catch {}
    for (const rep of replicators.values()) { try { rep.destroy() } catch {} }
    try { await manager.close() } catch {}
    process.exit(0)
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('unhandledRejection', (err) => logger.error('unhandledRejection', { err: String(err && err.stack || err) }))
  process.on('uncaughtException', (err) => {
    logger.error('uncaughtException', { err: String(err && err.stack || err) })
    shutdown('uncaughtException')
  })
}

main().catch((err) => {
  console.error('fatal:', err && err.stack || err)
  process.exit(1)
})
