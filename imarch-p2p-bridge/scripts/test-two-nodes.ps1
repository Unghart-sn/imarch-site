# Два инстанса (8889 / 8890): один топик, обмен сообщениями и work-passport.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$tmp = Join-Path $root "tmp"
New-Item -ItemType Directory -Force -Path $tmp | Out-Null
$doc = Join-Path (Split-Path -Parent $root) "content\en\docs\collegium\RN-8888-2026-12-04-22-46-COL-DOC-ST.md"
Copy-Item $doc (Join-Path $tmp "RN-8888-2026-12-04-22-46-COL-DOC-ST.md") -Force
$seed = "imarch:test:room:v1"

$a = Start-Process node -ArgumentList @("node/index.js","--profile","./tmp/prof-a","--port","8889","--vault","./tmp/vault-a") -PassThru -RedirectStandardOutput (Join-Path $tmp "node-a.log") -RedirectStandardError (Join-Path $tmp "node-a.err")
Start-Sleep -Seconds 5
Write-Host "== A: join room + send message"
node scripts/smoke-client.js --port 8889 --seed $seed --title "IMARCH test" --text "hello from A" --listen 2000

$cfg = Get-Content (Join-Path $tmp "prof-a\config.json") -Raw | ConvertFrom-Json
$base = $cfg.rooms[0].baseKey
$room = $cfg.rooms[0].roomKey
Write-Host "baseKey=$base"

$b = Start-Process node -ArgumentList @("node/index.js","--profile","./tmp/prof-b","--port","8890","--vault","./tmp/vault-b") -PassThru -RedirectStandardOutput (Join-Path $tmp "node-b.log") -RedirectStandardError (Join-Path $tmp "node-b.err")
Start-Sleep -Seconds 5
Write-Host "== B: join same room by baseKey + send message"
node scripts/smoke-client.js --port 8890 --seed $seed --title "IMARCH test" --base $base --text "hello from B" --listen 6000

Write-Host "== A view after B"
node scripts/smoke-client.js --port 8889 --seed $seed --listen 1500

Write-Host "== work-passport from B"
node scripts/lot-client.js --port 8890 --room $room --file tmp/RN-8888-2026-12-04-22-46-COL-DOC-ST.md --listen 4000

Write-Host "== vault-a"
Get-ChildItem -Recurse -File (Join-Path $tmp "vault-a\lots") | ForEach-Object { $_.FullName.Replace($root, ".") }

Stop-Process -Id $a.Id, $b.Id -Force -ErrorAction SilentlyContinue
Start-Sleep -Milliseconds 800
Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
Write-Host "== tmp cleaned"
