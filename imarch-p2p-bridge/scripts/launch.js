'use strict'
// Запуск фонового процесса: node scripts/launch.js <logFile> <script> [args...]
const cp = require('child_process')
const fs = require('fs')
const path = require('path')
const ROOT = 'C:/Users/user/vis-realitis/imarch-p2p-bridge'
const log = path.resolve(ROOT, process.argv[2])
const args = process.argv.slice(3)
fs.mkdirSync(path.dirname(log), { recursive: true })
const out = fs.openSync(log, 'a')
const child = cp.spawn(process.execPath, args, {
  detached: true,
  stdio: ['ignore', out, out],
  windowsHide: true,
  cwd: ROOT
})
child.unref()
console.log('spawned pid ' + child.pid + ' -> ' + args.join(' '))
