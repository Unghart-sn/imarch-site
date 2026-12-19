'use strict'

// Быстрая проверка API autobase v7 на этом стенде.
const fs = require('fs'), os = require('os'), path = require('path')
const Corestore = require('corestore'), Autobase = require('autobase'), b4a = require('b4a')

async function main () {
  console.log('autobase   :', require('autobase/package.json').version)
  console.log('corestore  :', require('corestore/package.json').version)
  console.log('hypercore  :', require('hypercore/package.json').version)
  console.log('hyperswarm :', require('hyperswarm/package.json').version)

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'imarch-probe-'))
  const store = new Corestore(dir)
  const base = new Autobase(store, null, {
    optimistic: false,
    ackInterval: 1000,
    open: (viewStore) => viewStore.get('view'),
    apply: async (nodes, view, host) => { for (const n of nodes) { if (n.value) await view.append(n.value) } }
  })
  await base.ready()
  console.log('base.key   :', b4a.toString(base.key, 'hex'))
  console.log('local.key  :', b4a.toString(base.local.key, 'hex'))
  console.log('writable   :', base.writable, '| isIndexer:', base.isIndexer)

  await base.append(b4a.from(JSON.stringify({ v: 1, type: 'message', body: { text: 'probe' } }), 'utf8'))
  await base.update()
  await new Promise(r => setTimeout(r, 300))
  console.log('view.length:', base.view.length, '| base.length:', base.length, '| indexedLength:', base.indexedLength)
  if (base.view.length > 0) console.log('view[0]    :', b4a.toString(await base.view.get(0), 'utf8'))
  console.log('heads()    :', base.heads().length)

  await base.close(); await store.close()
  fs.rmSync(dir, { recursive: true, force: true })
  console.log('PROBE OK')
}

main().catch(e => { console.error('PROBE FAILED:', e && e.stack || e); process.exit(1) })
