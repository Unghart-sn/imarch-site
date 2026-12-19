'use strict'
const LOG = 'C:/Users/user/vis-realitis/imarch-p2p-bridge/tmp/probe.log'
const log = (...a) => { const s = a.join(' '); console.log(s); require('fs').appendFileSync(LOG, s + '\n') }
const fs = require('fs'), os = require('os'), path = require('path')
const Corestore = require('corestore'), Autobase = require('autobase'), b4a = require('b4a')
const hcrypto = require('hypercore-crypto')

const OPEN = (s) => s.get('view')
const APPLY = async (nodes, view, host) => {
  for (const n of nodes) {
    if (!n.value) continue
    const t = b4a.toString(n.value, 'utf8')
    if (t.startsWith('ADD:')) { await host.addWriter(b4a.from(t.slice(4), 'hex'), { indexer: true }); continue }
    await view.append(n.value)
  }
}

async function variant (useKeyPair) {
  const dA = fs.mkdtempSync(path.join(os.tmpdir(), 'p-a-'))
  const dB = fs.mkdtempSync(path.join(os.tmpdir(), 'p-b-'))
  const sA = new Corestore(dA), sB = new Corestore(dB)
  const kpA = useKeyPair ? hcrypto.keyPair() : null
  const kpB = useKeyPair ? hcrypto.keyPair() : null

  const baseA = new Autobase(sA, null, { keyPair: kpA, open: OPEN, apply: APPLY })
  await baseA.ready()
  let baseB
  try {
    baseB = new Autobase(sB, baseA.key, { keyPair: kpB, open: OPEN, apply: APPLY })
    await baseB.ready()
  } catch (e) {
    log('  [' + (useKeyPair ? 'keyPair' : 'plain') + '] JOIN THREW:', e.message)
    return
  }
  const lkA = b4a.toString(baseA.local.key, 'hex'), lkB = b4a.toString(baseB.local.key, 'hex')
  log('  [' + (useKeyPair ? 'keyPair' : 'plain') + '] A.local=' + lkA.slice(0, 12) + ' B.local=' + lkB.slice(0, 12) + ' sameLocal=' + (lkA === lkB))
  log('  writable: A=' + baseA.writable + ' B=' + baseB.writable + ' baseKeyMatch=' + (b4a.toString(baseA.key,'hex') === b4a.toString(baseB.key,'hex')))

  const st1 = sA.replicate(true), st2 = sB.replicate(false)
  st1.pipe(st2).pipe(st1)

  await baseA.append(b4a.from('ADD:' + lkB, 'utf8'))
  for (let i = 0; i < 30 && !baseB.writable; i++) { await baseA.update(); await baseB.update(); await new Promise(r => setTimeout(r, 200)) }
  log('  after addWriter: A.writable=' + baseA.writable + ' B.writable=' + baseB.writable)

  if (baseB.writable) {
    await baseB.append(b4a.from('from-B', 'utf8'))
    for (let i = 0; i < 30; i++) { await baseA.update(); await baseB.update(); await new Promise(r => setTimeout(r, 150)) }
    const out = []
    for (let i = 0; i < baseA.view.length; i++) out.push(b4a.toString(await baseA.view.get(i), 'utf8'))
    log('  A view:', JSON.stringify(out))
    const outB = []
    for (let i = 0; i < baseB.view.length; i++) outB.push(b4a.toString(await baseB.view.get(i), 'utf8'))
    log('  B view:', JSON.stringify(outB))
  }
  try { st1.destroy(); st2.destroy() } catch {}
  await baseA.close(); await baseB.close(); await sA.close(); await sB.close()
  fs.rmSync(dA, { recursive: true, force: true }); fs.rmSync(dB, { recursive: true, force: true })
}

;(async () => {
  log('--- variant plain (no keyPair)')
  await variant(false)
  log('--- variant keyPair')
  await variant(true)
  log('PROBE DONE')
})().catch(e => { log('FATAL', e && e.stack || e); process.exit(1) })
