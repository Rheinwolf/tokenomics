# Tokenomics updater for Windows (Windows PowerShell 5.1 or PowerShell 7).
#
# Brings an installed Tokenomics (plugin "tokenomics-bar") up to the newest version on GitHub.
# It only runs Claude Code's own plugin commands:
#   claude plugin list --json
#   claude plugin marketplace update <marketplace>
#   claude plugin update tokenomics-bar@<marketplace> --scope <scope> --json
# It installs nothing new, changes no other plugin and sends nothing anywhere itself.
#
# Run it in PowerShell:
#   irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
# Or download update.ps1, read it, and run:
#   powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"
#
# Every install is updated: user scope, and project or local installs in their own folders.
# It finds the claude command, or the copy of Claude Code that comes with the desktop app.
# Set CLAUDE_BIN to the full path of claude.exe if it is somewhere unusual.

function Get-ClaudeCandidate {
  $list = New-Object System.Collections.Generic.List[string]
  if ($env:CLAUDE_BIN) { $list.Add($env:CLAUDE_BIN) }
  foreach ($c in @(Get-Command claude -CommandType Application -ErrorAction SilentlyContinue)) { $list.Add($c.Source) }
  $native = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
  if (Test-Path -LiteralPath $native -PathType Leaf) { $list.Add($native) }
  # The desktop app's copy: %LOCALAPPDATA%\Claude-Data\<app>\claude-code\<version>\<build>\claude.exe, newest first.
  $data = Join-Path $env:LOCALAPPDATA 'Claude-Data'
  if (Test-Path -LiteralPath $data) {
    Get-ChildItem -LiteralPath $data -Filter 'claude.exe' -Recurse -Depth 4 -File -ErrorAction SilentlyContinue |
      Where-Object { $_.Directory.Parent -and $_.Directory.Parent.Parent -and $_.Directory.Parent.Parent.Name -eq 'claude-code' } |
      ForEach-Object {
        $v = $null
        if (-not [version]::TryParse($_.Directory.Parent.Name, [ref]$v)) { $v = [version]'0.0' }
        [pscustomobject]@{ Path = $_.FullName; Version = $v; Time = $_.LastWriteTime }
      } |
      Sort-Object Version, Time -Descending |
      ForEach-Object { $list.Add($_.Path) }
  }
  $seen = @{}
  foreach ($p in $list) {
    if ($p -and -not $seen.ContainsKey($p) -and (Test-Path -LiteralPath $p -PathType Leaf)) { $seen[$p] = $true; $p }
  }
}

# Runs claude with the given arguments; returns its output lines (stdout and stderr) and exit code.
function Invoke-Claude {
  param([string]$Claude, [string[]]$Arguments)
  $ErrorActionPreference = 'Continue'
  $lines = @(& $Claude @Arguments 2>&1 | ForEach-Object { "$_" })
  [pscustomobject]@{ Lines = $lines; Code = $LASTEXITCODE }
}

# The plugin list as objects with id, version, scope and projectPath; $null when it cannot be read.
function Read-PluginList {
  param([string[]]$Lines)
  # The list is a JSON array; anything printed before it (a warning) is skipped.
  $first = -1
  for ($i = 0; $i -lt $Lines.Count; $i++) { if ($Lines[$i].TrimStart().StartsWith('[')) { $first = $i; break } }
  if ($first -lt 0) { return $null }
  $json = ($Lines[$first..($Lines.Count - 1)]) -join "`n"
  try {
    $all = ConvertFrom-Json -InputObject $json -ErrorAction Stop
    $out = @()
    foreach ($p in $all) { $out += [pscustomobject]@{ id = [string]$p.id; version = [string]$p.version; scope = [string]$p.scope; projectPath = [string]$p.projectPath } }
    return ,$out
  } catch {
    # Another plugin's data can trip ConvertFrom-Json; the fields needed here are plain strings.
    $out = @()
    $parts = [regex]::Split($json, '(?="id"\s*:)')
    foreach ($part in $parts) {
      $id = [regex]::Match($part, '^"id"\s*:\s*"([^"]*)"')
      if (-not $id.Success) { continue }
      $get = { param($k) $m = [regex]::Match($part, '"' + $k + '"\s*:\s*"((?:[^"\\]|\\.)*)"'); if ($m.Success) { [regex]::Unescape($m.Groups[1].Value) } else { '' } }
      $out += [pscustomobject]@{ id = $id.Groups[1].Value; version = (& $get 'version'); scope = (& $get 'scope'); projectPath = (& $get 'projectPath') }
    }
    return ,$out
  }
}

function Update-Tokenomics {
  $ErrorActionPreference = 'Continue'
  Write-Host ''
  Write-Host 'Tokenomics updater' -ForegroundColor Cyan

  $claude = $null
  $plugins = $null
  $lastError = $null
  foreach ($candidate in @(Get-ClaudeCandidate)) {
    $r = Invoke-Claude -Claude $candidate -Arguments @('plugin', 'list', '--json')
    $parsed = if ($r.Code -eq 0) { Read-PluginList -Lines $r.Lines } else { $null }
    if ($null -ne $parsed) { $claude = $candidate; $plugins = $parsed; break }
    $lastError = "$candidate (exit $($r.Code)): $(($r.Lines | Select-Object -First 3) -join ' ')"
  }
  if (-not $claude) {
    if ($lastError) {
      Write-Host 'Claude Code was found, but its plugin list could not be read:' -ForegroundColor Yellow
      Write-Host "  $lastError"
      Write-Host 'Update Claude Code (or the desktop app) and try again, or set CLAUDE_BIN to a current claude.exe.'
    } else {
      Write-Host 'Claude Code was not found on this computer.' -ForegroundColor Yellow
      Write-Host 'Update in the Claude desktop app instead (+ next to the prompt box, Plugins), or set CLAUDE_BIN to the full path of claude.exe.'
    }
    return
  }
  Write-Host "Using Claude Code at: $claude"

  # Up to 0.10.0 the plugin was called "tokenomics" in a marketplace called "tokenomics". It cannot be updated in place.
  foreach ($old in @($plugins | Where-Object { $_.id -eq 'tokenomics@tokenomics' })) {
    Write-Host ''
    Write-Host "Found a very old install: tokenomics@tokenomics $($old.version) ($($old.scope)). It cannot be updated in place." -ForegroundColor Yellow
    Write-Host 'Replace it in a terminal (or remove it under + > Plugins in the desktop app and install again):'
    Write-Host "  claude plugin uninstall tokenomics@tokenomics --scope $($old.scope)"
    Write-Host '  claude plugin marketplace remove tokenomics'
    Write-Host '  claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics'
    Write-Host 'Then run /tokenomics-setup again.'
  }

  $installs = @($plugins | Where-Object { $_.id -like 'tokenomics-bar@*' })
  if ($installs.Count -eq 0) {
    if (@($plugins | Where-Object { $_.id -eq 'tokenomics@tokenomics' }).Count -gt 0) { return }
    Write-Host ''
    Write-Host 'Tokenomics (tokenomics-bar) is not installed, so there is nothing to update.' -ForegroundColor Yellow
    Write-Host 'Install it: https://github.com/Rheinwolf/tokenomics#install'
    return
  }

  $refreshed = @{}
  $changed = 0
  $problems = 0
  foreach ($p in $installs) {
    $market = $p.id.Substring($p.id.IndexOf('@') + 1)
    $where = if ($p.projectPath -and $p.scope -ne 'user') { "$($p.scope), $($p.projectPath)" } else { $p.scope }
    Write-Host ''
    Write-Host "Installed: $($p.id) $($p.version) ($where)"

    if (-not $refreshed.ContainsKey($market)) {
      Write-Host "Fetching the newest version list from marketplace '$market' ..."
      $m = Invoke-Claude -Claude $claude -Arguments @('plugin', 'marketplace', 'update', $market)
      $refreshed[$market] = ($m.Code -eq 0)
      if ($m.Code -ne 0) {
        $m.Lines | Select-Object -Last 5 | ForEach-Object { Write-Host "  $_" }
      }
    }
    if (-not $refreshed[$market]) {
      Write-Host "  Not updated: the version list could not be fetched (offline, or GitHub not reachable)." -ForegroundColor Yellow
      $problems++
      continue
    }

    $inFolder = $false
    if ($p.projectPath -and $p.scope -ne 'user') {
      if (-not (Test-Path -LiteralPath $p.projectPath -PathType Container)) {
        Write-Host "  Skipped: the project folder no longer exists." -ForegroundColor Yellow
        $problems++
        continue
      }
      Push-Location -LiteralPath $p.projectPath
      $inFolder = $true
    }
    try {
      $updateArgs = @('plugin', 'update', $p.id, '--json')
      if ($p.scope) { $updateArgs += @('--scope', $p.scope) }
      $u = Invoke-Claude -Claude $claude -Arguments $updateArgs
    } finally {
      if ($inFolder) { Pop-Location }
    }

    $result = $null
    foreach ($line in $u.Lines) {
      if ($line.TrimStart().StartsWith('{')) { try { $result = ConvertFrom-Json -InputObject $line -ErrorAction Stop } catch {} }
    }
    if ($u.Code -ne 0 -or -not $result -or $result.outcome -ne 'ok') {
      $msg = if ($result -and $result.message) { $result.message } else { ($u.Lines | Select-Object -Last 3) -join ' ' }
      Write-Host "  Not updated: $msg" -ForegroundColor Yellow
      $problems++
    } elseif ($result.refreshFailed) {
      Write-Host "  Not updated: the version list could not be refreshed, so the newest version is unknown." -ForegroundColor Yellow
      $problems++
    } elseif ($result.updateOutcome -eq 'updated' -or ($result.newVersion -and $result.oldVersion -and $result.newVersion -ne $result.oldVersion)) {
      Write-Host "  Updated: $($result.oldVersion) -> $($result.newVersion)" -ForegroundColor Green
      $changed++
    } elseif ($result.updateOutcome -eq 'up_to_date') {
      Write-Host "  Already the newest version ($($result.newVersion))." -ForegroundColor Green
    } else {
      Write-Host "  Not updated: $($result.message)" -ForegroundColor Yellow
      $problems++
    }
  }

  Write-Host ''
  if ($changed -gt 0) {
    Write-Host 'Restart the Claude app (or start a new session) to load the new version.'
    Write-Host 'The bar starts with its version: "Tokenomics x.y.z".'
  }
  if ($problems -gt 0) {
    Write-Host "$problems install(s) were not updated; the lines above say why." -ForegroundColor Yellow
  } elseif ($changed -eq 0) {
    Write-Host 'Nothing to do: Tokenomics is up to date.'
  }
}

Update-Tokenomics
