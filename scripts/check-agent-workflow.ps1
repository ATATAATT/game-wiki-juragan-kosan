[CmdletBinding()]
param(
    [switch]$SkipNeo
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$requiredSkills = @(
    "game-wiki-research",
    "browseros-neo",
    "seo",
    "cloudflare-pages-domain-launch",
    "awesome-seo-writing"
)
$failed = $false

foreach ($skillName in $requiredSkills) {
    $skillPath = Join-Path $projectRoot ".agents\skills\$skillName\SKILL.md"
    if (-not (Test-Path -LiteralPath $skillPath -PathType Leaf)) {
        Write-Error "Missing project-local skill: $skillPath"
        $failed = $true
        continue
    }

    $content = Get-Content -LiteralPath $skillPath -Raw -Encoding utf8
    if ($content -notmatch "(?m)^name:\s+$([regex]::Escape($skillName))\s*$") {
        Write-Error "Skill frontmatter name does not match its directory: $skillPath"
        $failed = $true
        continue
    }

    Write-Host "[ok] $skillName"
}

if (-not $SkipNeo) {
    $client = [System.Net.Sockets.TcpClient]::new()
    try {
        $connect = $client.ConnectAsync("127.0.0.1", 9010)
        if (-not $connect.Wait([TimeSpan]::FromSeconds(2)) -or -not $client.Connected) {
            throw "connection timed out"
        }
        Write-Host "[ok] BrowserOS Neo endpoint is listening on 127.0.0.1:9010"
    }
    catch {
        Write-Error "BrowserOS Neo is not reachable at http://127.0.0.1:9010/mcp. Install/start Neo and connect the MCP before running the workflow."
        $failed = $true
    }
    finally {
        $client.Dispose()
    }
}

Write-Host "[info] Verify the authenticated Cloudflare connector and provider logins inside the active Codex session; repository files cannot contain those credentials."

if ($failed) {
    exit 1
}

Write-Host "Agent workflow prerequisites passed."
