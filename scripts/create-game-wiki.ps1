param(
  [Parameter(Mandatory=$true)][string]$GameName,
  [Parameter(Mandatory=$true)][string]$Domain,
  [string]$Platform = "",
  [string]$PlatformGameId = "",
  [string]$StoreUrl = "",
  [string]$StoreLabel = "",
  [string]$SteamAppId = "",
  [Parameter(Mandatory=$true)][string]$DeveloperName,
  [Parameter(Mandatory=$true)][string]$TargetDirectory,
  [string]$SteamUrl,
  [string]$OfficialSiteUrl = "https://example.invalid/official",
  [string]$DeveloperUrl = "https://example.invalid/developer",
  [switch]$InitializeGit
)

$ErrorActionPreference = "Stop"
$source = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot ".."))
$target = [System.IO.Path]::GetFullPath($TargetDirectory)

if ($target -eq $source -or $target.StartsWith($source + "\", [System.StringComparison]::OrdinalIgnoreCase)) {
  throw "TargetDirectory must be outside the template repository."
}

$slug = ($GameName.ToLowerInvariant() -replace "[^a-z0-9]+", "-").Trim("-")
if (-not $slug) { throw "GameName could not be converted to a safe slug." }
if (-not $SteamUrl -and $SteamAppId) { $SteamUrl = "https://store.steampowered.com/app/$SteamAppId/" }

$existingGit = $false
if (Test-Path -LiteralPath $target) {
  $existing = @(Get-ChildItem -LiteralPath $target -Force)
  if ($existing.Count -gt 0) {
    $existingGit = Test-Path -LiteralPath (Join-Path $target ".git") -PathType Container
    $unexpected = @($existing | Where-Object { $_.Name -ne ".git" -and ($_.PSIsContainer -or $_.Name -ne "README.md") })
    if (-not $existingGit -or $unexpected.Count -gt 0) {
      throw "TargetDirectory must be empty or a fresh Git checkout with at most a README.md: $target"
    }
    $gitStatus = & git -C $target status --porcelain
    if ($LASTEXITCODE -ne 0 -or $gitStatus) { throw "Target Git checkout must be clean: $target" }
  }
}

# Placement names come from the same registry read by the production build.
Push-Location $source
try {
  $adSnippets = & node.exe --input-type=module -e "import { uniqueAdFiles } from './lib/ad-tags.mjs'; for (const file of uniqueAdFiles()) console.log(file)"
  if ($LASTEXITCODE -ne 0 -or -not $adSnippets) { throw "Could not read the template advertising placement files." }
} finally {
  Pop-Location
}
if (-not (Test-Path -LiteralPath (Join-Path $source "components\ads\AdSlots.tsx") -PathType Leaf)) {
  throw "The template is missing components/ads/AdSlots.tsx."
}

if (-not (Test-Path -LiteralPath $target)) {
  New-Item -ItemType Directory -Path $target | Out-Null
}

$excluded = @(".git", "node_modules", ".next", "out", ".research", ".tmp", "ads", "docs", "tsconfig.tsbuildinfo")
foreach ($item in Get-ChildItem -LiteralPath $source -Force) {
  if ($excluded -contains $item.Name) { continue }
  if ($item.Name -eq "README.md" -and (Test-Path -LiteralPath (Join-Path $target "README.md"))) { continue }
  Copy-Item -LiteralPath $item.FullName -Destination $target -Recurse -Force
}

$adDirectory = Join-Path $target "ads"
New-Item -ItemType Directory -Path $adDirectory | Out-Null
foreach ($snippet in $adSnippets) {
  New-Item -ItemType File -Path (Join-Path $adDirectory $snippet) | Out-Null
}

$docsSource = Join-Path $source "docs"
$docsTarget = Join-Path $target "docs"
New-Item -ItemType Directory -Path (Join-Path $docsTarget "research") | Out-Null
foreach ($item in Get-ChildItem -LiteralPath $docsSource -Force) {
  if ($item.Name -eq "research") { continue }
  Copy-Item -LiteralPath $item.FullName -Destination $docsTarget -Recurse -Force
}
Copy-Item -LiteralPath (Join-Path $docsSource "research\_template") -Destination (Join-Path $docsTarget "research") -Recurse

$configPath = Join-Path $target "project.config.json"
$config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
$resolvedPlatform = if ($Platform) { $Platform.ToLowerInvariant() } elseif ($SteamAppId) { "steam" } else { "other" }
$resolvedPlatformId = if ($PlatformGameId) { $PlatformGameId } else { $SteamAppId }
$resolvedStoreUrl = if ($StoreUrl) { $StoreUrl } elseif ($SteamUrl) { $SteamUrl } else { "" }

$config.templateMode = $true
$config.siteSlug = $slug
$config.siteUrl = "https://$Domain"
$config.siteName = "$GameName Wiki"
$config.gameName = $GameName
$config.platform = $resolvedPlatform
$config.platformGameId = $resolvedPlatformId
$config.storeUrl = $resolvedStoreUrl
$config.storeLabel = $StoreLabel
$config.steamAppId = $SteamAppId
if ($SteamUrl) { $config.steamUrl = $SteamUrl }
$config.officialSiteUrl = $OfficialSiteUrl
$config.developerName = $DeveloperName
$config.developerUrl = $DeveloperUrl
$config.gaMeasurementId = ""
$config.contactEmail = ""
$config.mediaPath = "/template-media/"
$config.translatedLocales = @()
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$configJson = $config | ConvertTo-Json -Depth 10
[System.IO.File]::WriteAllText($configPath, $configJson + [Environment]::NewLine, $utf8NoBom)

$packagePath = Join-Path $target "package.json"
$package = Get-Content -LiteralPath $packagePath -Raw | ConvertFrom-Json
$package.name = "$slug-wiki"
$packageJson = $package | ConvertTo-Json -Depth 20
[System.IO.File]::WriteAllText($packagePath, $packageJson + [Environment]::NewLine, $utf8NoBom)

$lockPath = Join-Path $target "package-lock.json"
$lockText = Get-Content -LiteralPath $lockPath -Raw
$lockText = $lockText.Replace('"game-wiki-starter"', '"' + "$slug-wiki" + '"')
[System.IO.File]::WriteAllText($lockPath, $lockText, $utf8NoBom)

$wranglerPath = Join-Path $target "wrangler.jsonc"
if (Test-Path -LiteralPath $wranglerPath) {
  $wranglerText = Get-Content -LiteralPath $wranglerPath -Raw
  $wranglerText = $wranglerText.Replace('"game-wiki-starter"', '"' + "$slug-wiki" + '"')
  [System.IO.File]::WriteAllText($wranglerPath, $wranglerText, $utf8NoBom)
}

$researchTemplate = Join-Path $target "docs\research\_template"
$researchTarget = Join-Path $target "docs\research\$slug"
Copy-Item -LiteralPath $researchTemplate -Destination $researchTarget -Recurse

if ($InitializeGit -and -not $existingGit) {
  & git -C $target init
  if ($LASTEXITCODE -ne 0) { throw "Could not initialize Git in $target." }
}

Write-Host "Created protected game-wiki project at $target"
Write-Host "Next: run npm ci and npm run verify, then research the game and replace the template content."
