'use strict'

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 }
const SECRET = /(secret|seed|token|password|passphrase|authorization|private)/i

function redact (value, depth) {
  depth = depth || 0
  if (depth > 4 || value === null || typeof value !== 'object') {
    if (typeof value === 'string') return value.length > 300 ? value.slice(0, 300) + '...' : value
    return value
  }
  if (Array.isArray(value)) return value.slice(0, 20).map(v => redact(v, depth + 1))
  const out = {}
  for (const k of Object.keys(value)) {
    out[k] = SECRET.test(k) ? '[redacted]' : redact(value[k], depth + 1)
  }
  return out
}

function createLogger (opts) {
  opts = opts || {}
  const level = opts.level || 'info'
  const sink = opts.sink || process.stdout
  const min = LEVELS[level] || LEVELS.info
  function write (lvl, msg, fields) {
    if ((LEVELS[lvl] || 20) < min) return
    const rec = { t: new Date().toISOString(), lvl, msg }
    if (fields && typeof fields === 'object') {
      const r = redact(fields)
      for (const k of Object.keys(r)) { if (!(k in rec)) rec[k] = r[k] }
    }
    sink.write(JSON.stringify(rec) + '\n')
  }
  return {
    debug: (m, f) => write('debug', m, f),
    info: (m, f) => write('info', m, f),
    warn: (m, f) => write('warn', m, f),
    error: (m, f) => write('error', m, f)
  }
}

module.exports = { createLogger, redact }
