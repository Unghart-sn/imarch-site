'use strict'
const fs = require('fs')
const path = require('path')
const WebSocket = require('ws')

function arg (name, fallback) {
  const i = process.argv.indexOf('--' + name)
  if (i === -1) return fallback
  return process.argv[i + 1] || fallback
}

async function main () {
  const port = Number(arg('port', '8889'))
  const roomKey = arg('room', null)
  const lot = arg('lot', 'RN-8888-2026-12-04-22-46')
  const marker = arg('marker', 'chronicle-capital-01')
  const title = arg('title', 'Chronicle Capital - investment memorandum')
  const file = arg('file', null)
  const listenMs = Number(arg('listen', '3000'))

  const files = []
  if (file) {
    const abs = path.resolve(file)
    const bytes = fs.readFileSync(abs)
    files.push({ name: path.basename(abs), dataBase64: bytes.toString('base64') })
  }

  const ws = new WebSocket('ws://127.0.0.1:' + port, { origin: 'http://localhost:1313' })
  const pending = new Map()
  let id = 0
  ws.on('message', (data) => {
    const msg = JSON.parse(data.toString('utf8'))
    if (msg.type === 'event') { console.log('EVENT ' + msg.event + ' ' + JSON.stringify(msg.data).slice(0, 400)); return }
    const p = pending.get(msg.id)
    if (p) { pending.delete(msg.id); p(msg) }
  })
  await new Promise((res, rej) => { ws.once('open', res); ws.once('error', rej) })
  const call = (method, params) => new Promise((resolve) => { const myId = ++id; pending.set(myId, resolve); ws.send(JSON.stringify({ id: myId, method: method, params: params })) })

  const res = await call('send_work_passport', { roomKey: roomKey, lot_id: lot, node_marker: marker, title: title, files: files })
  console.log('PASSPORT ' + JSON.stringify(res.result || res.error))
  await new Promise(r => setTimeout(r, listenMs))
  ws.close()
}

main().catch(e => { console.error('LOT FAILED ' + (e && e.stack || e)); process.exit(1) })
