param([switch]$VerifyBuild)

$ErrorActionPreference = "Stop"

$testRoot = [System.IO.Path]::GetFullPath((Join-Path ([System.IO.Path]::GetTempPath()) "game-wiki-scaffold-tests"))
$target = [System.IO.Path]::GetFullPath((Join-Path $testRoot ("smoke-" + [guid]::NewGuid().ToString("N"))))
$checkout = $target + "-checkout"

New-Item -ItemType Directory -Path $testRoot -Force | Out-Null

try {
  & (Join-Path $PSScriptRoot "create-game-wiki.ps1") `
    -GameName "Smoke Test Game" `
    -Domain "smoketest.invalid" `
    -SteamAppId "123456" `
    -DeveloperName "Smoke Studio" `
    -TargetDirectory $target

  Push-Location $target
  try {
    & node.exe scripts/check-template.mjs
    if ($LASTEXITCODE -ne 0) { throw "Protected template check failed in scaffolded project." }

    $config = Get-Content -LiteralPath "project.config.json" -Raw | ConvertFrom-Json
    $lock = Get-Content -LiteralPath "package-lock.json" -Raw
    if ($config.gameName -ne "Smoke Test Game") { throw "Scaffold config mismatch." }
    if ($lock -notmatch 'smoke-test-game-wiki') { throw "Scaffold package-lock name mismatch." }
  } finally {
    Pop-Location
  }

  # A first push often starts from a GitHub checkout containing only a README.
  New-Item -ItemType Directory -Path $checkout | Out-Null
  Set-Content -LiteralPath (Join-Path $checkout "README.md") -Value "Existing GitHub README"
  & git -C $checkout init --quiet
  if ($LASTEXITCODE -ne 0) { throw "Could not initialize the Git fixture." }
  & git -C $checkout add -- README.md
  if ($LASTEXITCODE -ne 0) { throw "Could not stage the Git fixture." }
  & git -C $checkout -c user.name="Scaffold Test" -c user.email="test@example.invalid" -c commit.gpgsign=false commit --quiet -m "Initial README"
  if ($LASTEXITCODE -ne 0) { throw "Could not commit the Git fixture." }
  $initialHead = & git -C $checkout rev-parse HEAD

  # Recreate the failure case without touching the main template.
  Remove-Item -LiteralPath (Join-Path $target "ads\banner-728x90.html")
  & (Join-Path $target "scripts\create-game-wiki.ps1") `
    -GameName "Roblox Smoke Test" `
    -Domain "roblox-smoke.invalid" `
    -DeveloperName "Smoke Studio" `
    -TargetDirectory $checkout

  Push-Location $checkout
  try {
    & node.exe scripts/check-template.mjs
    if ($LASTEXITCODE -ne 0) { throw "Protected template check failed in the Git checkout." }
    if (-not (Test-Path -LiteralPath "components\ads\AdSlots.tsx" -PathType Leaf)) { throw "Advertising component was not copied." }
    if ((& git rev-parse HEAD) -ne $initialHead) { throw "Existing Git history changed." }
    if ((Get-Content -LiteralPath "README.md") -ne "Existing GitHub README") { throw "Existing README changed." }
    if (Test-Path -LiteralPath "docs\research\smoke-test-game") { throw "Research from the source project was copied." }
    $config = Get-Content -LiteralPath "project.config.json" -Raw | ConvertFrom-Json
    if ($config.steamAppId) { throw "The non-Steam scaffold unexpectedly has a Steam App ID." }

    # Exercise the inherited content gate from the new checkout, not the source.
    & node.exe --test scripts/verify-content-quality.test.mjs
    if ($LASTEXITCODE -ne 0) { throw "Content quality defaults were not inherited by the scaffold." }

    if ($VerifyBuild) {
      & npm.cmd ci
      if ($LASTEXITCODE -ne 0) { throw "Dependency installation failed in the scaffolded checkout." }
      & npm.cmd run verify
      if ($LASTEXITCODE -ne 0) { throw "Build verification failed in the scaffolded checkout." }
    }
  } finally {
    Pop-Location
  }

  Write-Host "Scaffold smoke test passed."
} finally {
  foreach ($directory in @($checkout, $target)) {
    if (-not (Test-Path -LiteralPath $directory)) { continue }
    $resolvedTarget = (Resolve-Path -LiteralPath $directory).ProviderPath
    if (-not $resolvedTarget.StartsWith($testRoot + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase)) {
      throw "Refusing to clean a path outside the scaffold test root."
    }
    Remove-Item -LiteralPath $resolvedTarget -Recurse -Force
  }
}
