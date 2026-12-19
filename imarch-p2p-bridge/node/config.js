'use strict'

const fs = require('node:fs')
const path = require('node:path')
const hcrypto = require('hypercore-crypto')
const { fingerprint } = require('./util/crypto')

const DEFAULT_ORIGINS = ['https://imarch.ltd', 'http://localhost:1313', 'http://127.0.0.1:1313']

function readJson (file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return fallback }
}

function writeJson (file, value, mode) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const tmp = file + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { mode: mode || 0o600 })
  fs.renameSync(tmp, file)
}

function parseArgs (argv) {
  const out = {}
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.slice(0, 2) !== '--') continue
    const eq = a.indexOf('=')
    if (eq !== -1) { out[a.slice(2, eq)] = a.slice(eq + 1); continue }
    const next = argv[i + 1]
    if (next !== undefined && next.slice(0, 2) !== '--') { out[a.slice(2)] = next; i++ } else { out[a.slice(2)] = true }
  }
  return out
}

function list (value) {
  if (!value || value === true) return []
  return String(value).split(',').map(s => s.trim()).filter(Boolean)
}

function loadConfig (argv) {
  argv = argv || process.argv.slice(2)
  const args = parseArgs(argv)
  const profileDir = path.resolve(args.profile || process.env.IMARCH_PROFILE || path.join(process.cwd(), 'profiles', 'default'))
  const file = path.join(profileDir, 'config.json')
  const stored = readJson(file, {})

  const config = Object.assign({
    version: '1.0.0',
    host: '127.0.0.1',
    port: 8889,
    origins: DEFAULT_ORIGINS.slice(),
    allowNoOrigin: true,
    logLevel: 'info',
    rooms: [],
    limits: {
      maxTextBytes: 8192,
      maxFilesPerPassport: 16,
      maxFileBytes: 512 * 1024,
      maxPassportBytes: 2 * 1024 * 1024
    }
  }, stored, { profileDir: profileDir, configFile: file })

  config.port = Number(args.port || process.env.IMARCH_PORT || config.port) || 8889
  config.host = String(args.host || config.host)
  config.logLevel = String(args.level || process.env.IMARCH_LEVEL || config.logLevel)
  const explicitOrigins = list(args.origin || process.env.IMARCH_ORIGINS)
  const storedOrigins = Array.isArray(config.origins) ? config.origins : []
  config.origins = Array.from(new Set(explicitOrigins.length ? explicitOrigins : DEFAULT_ORIGINS.concat(storedOrigins)))
  config.storageDir = path.resolve(profileDir, args.storage || stored.storageDir || 'store')
  config.vaultDir = path.resolve(args.vault || stored.vaultDir || path.join(process.cwd(), 'vault'))
  config.peers = {
    signal: list(args.peer || process.env.IMARCH_PEER),
    data: list(args['data-peer'] || process.env.IMARCH_DATA_PEER)
  }
  return config
}

function saveConfig (config) {
  writeJson(config.configFile, {
    version: config.version,
    port: config.port,
    origins: config.origins,
    allowNoOrigin: config.allowNoOrigin,
    logLevel: config.logLevel,
    vaultDir: config.vaultDir,
    rooms: config.rooms
  })
}

function loadIdentity (profileDir) {
  const file = path.join(profileDir, 'identity.json')
  let stored = readJson(file, null)
  if (!stored || !stored.publicKey || !stored.secretKey) {
    const kp = hcrypto.keyPair()
    stored = {
      v: 1,
      publicKey: kp.publicKey.toString('hex'),
      secretKey: kp.secretKey.toString('hex'),
      createdAt: new Date().toISOString()
    }
    writeJson(file, stored, 0o600)
  }
  return {
    file: file,
    publicKey: Buffer.from(stored.publicKey, 'hex'),
    secretKey: Buffer.from(stored.secretKey, 'hex'),
    publicKeyHex: stored.publicKey,
    fingerprint: fingerprint(stored.publicKey)
  }
}

module.exports = { loadConfig, saveConfig, loadIdentity, readJson, writeJson, parseArgs }
