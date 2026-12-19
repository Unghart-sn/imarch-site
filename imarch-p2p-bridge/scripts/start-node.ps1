param(
  [int]$Port = 8889,
  [string]$Profile = ".\profiles\default",
  [string]$Vault,
  [string]$Peer,
  [string]$DataPeer,
  [string]$Level = "info"
)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
$a = @("node/index.js", "--profile", $Profile, "--port", "$Port", "--level", $Level)
if ($Vault)    { $a += @("--vault", $Vault) }
if ($Peer)     { $a += @("--peer", $Peer) }
if ($DataPeer) { $a += @("--data-peer", $DataPeer) }
& node @a
