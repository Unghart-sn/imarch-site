<#
.SYNOPSIS
  IMARCH - add a lot to data/lots.yaml and bind its artifacts.

.DESCRIPTION
  Appends a new lot entry to data/lots.yaml (Hugo data file, read by the
  lot-card shortcode), computes SHA-256 + size for every artifact and
  optionally copies the artifacts into the local node vault layout:

      imarch-p2p-bridge/vault/lots/<lot_id>/<date>_<node_marker>/

  which is exactly where imarch-p2p-bridge writes work-passport artifacts and
  their local .tsr receipts (Ed25519 signature + SHA-256 digest).
  NOTE: a .tsr here is a LOCAL NODE RECEIPT, not an RFC 3161 timestamp.

.EXAMPLE
  ./add-lot.ps1 -LotId RN-8888-2026-12-04-22-46 -Title "Chronicle Capital" -NodeMarker chronicle-capital-01 -Artifacts "content/en/docs/collegium/RN-8888-2026-12-04-22-46-COL-DOC-ST.md" -BindVault

.EXAMPLE
  ./add-lot.ps1 -LotId RN-8889-2027-01-15-10-00 -Title "New lot" -NodeMarker chronicle-capital-01 -Artifacts "content/en/docs/collegium/RN-8888-2026-12-04-22-46-LN.md" -DryRun
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$LotId,
  [Parameter(Mandatory = $true)][string]$Title,
  [string]$Teaser = "",
  [string]$Kind = "lot",
  [ValidateSet("published", "draft")][string]$Status = "published",
  [string]$Date = (Get-Date -Format "yyyy-MM-dd"),
  [string]$Issuer = "IMARCH LTD, Company No. 16791765 (England and Wales)",
  [string]$NodeMarker = "",
  [string]$LandingUrl = "",
  [string[]]$Artifacts = @(),
  [string[]]$Tags = @(),
  [switch]$BindVault,
  [string]$VaultRoot = "",
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"

$Root     = Split-Path -Parent $MyInvocation.MyCommand.Path
$YamlPath = Join-Path $Root "data\lots.yaml"
$Encoder  = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path -LiteralPath $YamlPath)) {
  throw "data/lots.yaml not found at $YamlPath"
}

# ---- 1. validate lot id -----------------------------------------------------
if ($LotId -notmatch '^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$') {
  throw "LotId '$LotId' is invalid: use letters, digits and dashes only (e.g. RN-8888-2026-12-04-22-46)."
}

$yamlText = [System.IO.File]::ReadAllText($YamlPath, $Encoder)
$escape   = [regex]::Escape($LotId)
if ($yamlText -match ('(?m)^\s*-?\s*lot_id:\s*"?' + $escape + '"?\s*$')) {
  throw "Lot '$LotId' already exists in data/lots.yaml - nothing appended."
}

# ---- 2. helpers -------------------------------------------------------------
function Get-ArtifactType([string]$fileName) {
  $ext = [System.IO.Path]::GetExtension($fileName)
  if (-not $ext) { return "bin" }
  return $ext.TrimStart(".").ToLowerInvariant()
}

function Get-ArtifactRole([string]$fileName) {
  $n = [System.IO.Path]::GetFileNameWithoutExtension($fileName).ToUpperInvariant()
  if ($n -match 'CBB-CARD')   { return "landing-card" }
  if ($n -match 'VD-ST')      { return "verdictum" }
  if ($n -match 'COL-DOC-ST') { return "collegium" }
  if ($n -match '-LN$')       { return "collegium-note" }
  return "artifact"
}

function ConvertTo-YamlString([string]$value) {
  $s = [string]$value
  $s = $s.Replace('"', '""')
  $s = $s -replace '[\r\n]+', ' '
  return '"' + $s + '"'
}

function ConvertTo-RepoRelative([string]$fullPath) {
  if ($fullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
    $rel = $fullPath.Substring($Root.Length)
    $rel = $rel.TrimStart([char]92, [char]47)
    return $rel.Replace([char]92, [char]47)
  }
  return $fullPath
}

# ---- 3. resolve artifacts ---------------------------------------------------
$artifactRows = New-Object System.Collections.Generic.List[object]
$missing      = New-Object System.Collections.Generic.List[string]

foreach ($item in $Artifacts) {
  if ([string]::IsNullOrWhiteSpace($item)) { continue }
  $full = $item
  if (-not [System.IO.Path]::IsPathRooted($full)) {
    $full = Join-Path $Root $item
  }
  if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
    $missing.Add($item)
    continue
  }
  $info = Get-Item -LiteralPath $full
  $hash = (Get-FileHash -LiteralPath $full -Algorithm SHA256).Hash.ToLowerInvariant()
  $artifactRows.Add([pscustomobject]@{
    Name    = $info.Name
    Type    = Get-ArtifactType $info.Name
    Role    = Get-ArtifactRole $info.Name
    Size    = $info.Length
    Sha256  = $hash
    Path    = ConvertTo-RepoRelative $full
    Receipt = ""
    Full    = $full
  })
}

if ($missing.Count -gt 0) {
  Write-Warning ("Artifacts not found and therefore not bound: " + ($missing -join ", "))
}

# ---- 4. build the YAML block ------------------------------------------------
$L = New-Object System.Collections.Generic.List[string]
$L.Add('')
$L.Add('- lot_id: ' + (ConvertTo-YamlString $LotId))
$L.Add('  slug: ' + (ConvertTo-YamlString ($LotId.ToLowerInvariant())))
$L.Add('  title: ' + (ConvertTo-YamlString $Title))
$L.Add('  kind: ' + (ConvertTo-YamlString $Kind))
$L.Add('  status: ' + (ConvertTo-YamlString $Status))
$L.Add('  date: ' + (ConvertTo-YamlString $Date))
if ($Issuer)     { $L.Add('  issuer: ' + (ConvertTo-YamlString $Issuer)) }
if ($NodeMarker) { $L.Add('  node_marker: ' + (ConvertTo-YamlString $NodeMarker)) }
if ($LandingUrl) { $L.Add('  landing_url: ' + (ConvertTo-YamlString $LandingUrl)) }
if ($Teaser)     { $L.Add('  teaser: ' + (ConvertTo-YamlString $Teaser)) }

if ($Tags -and $Tags.Count -gt 0) {
  $L.Add('  tags:')
  foreach ($t in $Tags) { $L.Add('    - ' + (ConvertTo-YamlString $t)) }
}

if ($artifactRows.Count -gt 0) {
  $L.Add('  artifacts:')
  foreach ($a in $artifactRows) {
    $L.Add('    - name: ' + (ConvertTo-YamlString $a.Name))
    $L.Add('      type: ' + (ConvertTo-YamlString $a.Type))
    $L.Add('      role: ' + (ConvertTo-YamlString $a.Role))
    $L.Add('      size: ' + $a.Size)
    $L.Add('      sha256: ' + (ConvertTo-YamlString $a.Sha256))
    $L.Add('      path: ' + (ConvertTo-YamlString $a.Path))
    $L.Add('      receipt: ' + (ConvertTo-YamlString $a.Receipt))
  }
}

$NL = [string][char]10
$block = ($L -join $NL) + $NL

# ---- 5. bind artifacts into the node vault layout ---------------------------
$vaultTarget = $null
if ($BindVault -and $artifactRows.Count -gt 0) {
  if (-not $NodeMarker) {
    Write-Warning "-BindVault needs -NodeMarker; vault binding skipped."
  } else {
    if ([string]::IsNullOrWhiteSpace($VaultRoot)) {
      $VaultRoot = Join-Path $Root "imarch-p2p-bridge\vault"
    }
    $folder = "{0}_{1}" -f $Date, $NodeMarker
    $vaultTarget = Join-Path (Join-Path (Join-Path $VaultRoot "lots") $LotId) $folder
    if (-not $DryRun) {
      New-Item -ItemType Directory -Force -Path $vaultTarget | Out-Null
      foreach ($a in $artifactRows) {
        Copy-Item -LiteralPath $a.Full -Destination (Join-Path $vaultTarget $a.Name) -Force
      }
    }
  }
}

# ---- 6. write data/lots.yaml ------------------------------------------------
if ($DryRun) {
  Write-Host "DRY RUN - the following block would be appended to data/lots.yaml:" -ForegroundColor Yellow
  Write-Host $block
  if ($vaultTarget) { Write-Host "DRY RUN - artifacts would be copied to: $vaultTarget" }
  return
}

Copy-Item -LiteralPath $YamlPath -Destination ($YamlPath + ".bak") -Force
[System.IO.File]::WriteAllText($YamlPath, $yamlText.TrimEnd() + $NL + $block, $Encoder)

Write-Host "OK  lot '$LotId' appended to data/lots.yaml" -ForegroundColor Green
foreach ($a in $artifactRows) {
  Write-Host ("    - {0}  {1} B  sha256 {2}" -f $a.Name, $a.Size, $a.Sha256)
}
if ($vaultTarget) {
  Write-Host "OK  artifacts bound to vault: $vaultTarget" -ForegroundColor Green
}
Write-Host "Next: hugo server (the lot-card shortcode now renders the new lot)"
