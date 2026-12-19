'use strict'

const WebSocket = require('ws')

function arg (name, fallback) {
  const i = process.argv.indexOf('--' + name)
  if (i === -1) return fallback
  return process.argv[i + 1] || fallback
}

async function main () {
  const port = Number(arg('port', '8889'))
  const seed = arg('seed', 'imarch:test:room:v1')
  const baseKey = arg('base', null)
  const text = arg('text', null)
  const title = arg('title', 'test room')
  const listenMs = Number(arg('listen', '3000'))
  const origin = arg('origin', 'http://localhost:1313')

  const ws = new WebSocket('ws://127.0.0.1:' + port, { origin: origin })
  const events = []
  let id = 0
  const pending = new Map()

  ws.on('message', (data) => {
    const msg = JSON.parse(data.toString('utf8'))
    if (msg.type === 'event') {
      events.push(msg)
      console.log('EVENT ' + msg.event + ' ' + JSON.stringify(msg.data).slice(0, 240))
      return
    }
    const p = pending.get(msg.id)
    if (p) { pending.delete(msg.id); p(msg) }
  })

  await new Promise((resolve, reject) => {
    ws.once('open', resolve)
    ws.once('error', reject)
  })

  function call (method, params) {
    return new Promise((resolve) => {
      const myId = ++id
      pending.set(myId, resolve)
      ws.send(JSON.stringify({ id: myId, method: method, params: params }))
    })
  }

  const status = await call('get_status', {})
  console.log('NODE ' + JSON.stringify(status.result.node))
  console.log('IDENTITY ' + JSON.stringify(status.result.identity))

  const joined = await call('join_room', { topicSeed: seed, title: title, baseKey: baseKey })
  if (!joined.ok) { console.log('JOIN FAILED ' + JSON.stringify(joined.error)); ws.close(); return }
  console.log('JOIN ' + JSON.stringify(joined.result))

  if (text) {
    const sent = await call('send_message', { roomKey: joined.result.roomKey, text: text })
    console.log('SEND ' + JSON.stringify(sent.result || sent.error))
  }

  await new Promise(r => setTimeout(r, listenMs))

  const log = await call('get_log', { roomKey: joined.result.roomKey, format: 'json' })
  if (log.ok) {
    const doc = JSON.parse(log.result.document)
    console.log('LOG count=' + log.result.count + ' sha256=' + log.result.sha256)
    console.log('LOG entries=' + JSON.stringify(doc.entries.map(e => ({ t: e.type, a: (e.authorKey || '').slice(0, 8), text: e.body && e.body.text }))))
  }

  ws.close()
  console.log('EVENTS ' + events.length + ' :: ' + events.map(e => e.event).join(','))
}

main().catch((err) => { console.error('SMOKE FAILED: ' + (err && err.stack || err)); process.exit(1) })
