# Manual migration on Windows

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/migration-windows?ref=gh)

Use this fallback only when the [built-in migrator](data-migration.md) cannot run.

**`vault.enc` is the one file you cannot lose.** It holds the Valo Mail identity and every stored API key. API keys can be regenerated from their dashboards; a lost mail identity cannot be recovered by anyone. Copy it first, verify it landed, and never let a new identity be created before it's in place — creating one overwrites the key.

**`rsync` does not exist on Windows** — neither in PowerShell nor in the Bash tool. Use `robocopy`, and run it **via PowerShell, not Bash**: MSYS mangles `/E` into `E:/`, and robocopy then "succeeds" with exit code 0 having copied nothing. Robocopy considers anything under 8 a success, so check `$LASTEXITCODE -lt 8`.

**Reject reparse points before copying.** Junctions, directory symlinks, and mount points carry the `FILE_ATTRIBUTE_REPARSE_POINT` bit checked by production's `assertNormalEntry` in `src/main/persistence/data-migration-path-safety.ts`. Robocopy can follow them into unrelated data or loops. Before any robocopy call, use this walk to abort on the first reparse point without descending into it. Do not substitute `Get-ChildItem -Recurse`: its link behavior varies across PowerShell versions.

```powershell
function Assert-NoReparsePoints {
  param([Parameter(Mandatory)][string]$Root)
  $rootItem = Get-Item -LiteralPath $Root -Force -ErrorAction Stop
  if ($rootItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
    throw "DATA COPY FAILED: '$Root' is a link or reparse point"
  }
  $pending = [System.Collections.Generic.Stack[string]]::new()
  $pending.Push($Root)
  while ($pending.Count -gt 0) {
    $dir = $pending.Pop()
    foreach ($entry in Get-ChildItem -LiteralPath $dir -Force -ErrorAction Stop) {
      if ($entry.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
        throw "DATA COPY FAILED: '$($entry.FullName)' is a link or reparse point"
      }
      if ($entry.PSIsContainer) { $pending.Push($entry.FullName) }
    }
  }
}

# Run once, over the whole source root, before step 1 below. .claude is nested
# under <old>, so this single walk also proves step 3's subtree link-free.
Assert-NoReparsePoints -Root '<old>'
```

Only once that call returns without throwing is the subtree proven ordinary — proceed to the copy below. `-Force` is required on both `Get-Item` and `Get-ChildItem`: without it, a hidden or system-attributed reparse point is skipped instead of inspected, and the whole check silently passes something it never looked at.

Copy the vault first and confirm it landed, then sweep everything else and subtract the exceptions. `/XD` and `/XF` receive full paths for root-only exclusions and explicit `Valo System/` paths for the closet exclusions. That distinction is load-bearing: a same-named directory nested inside portable recovery evidence under `backups/` still travels.

```powershell
# 1. The irreplaceable file, on its own, verified.
New-Item -ItemType Directory -Force -Path '<new>' | Out-Null
Copy-Item -LiteralPath '<old>\vault.enc' -Destination '<new>\vault.enc' -ErrorAction Stop
$sourceVaultHash = (Get-FileHash -LiteralPath '<old>\vault.enc' -Algorithm SHA256 -ErrorAction Stop).Hash
$destVaultHash = (Get-FileHash -LiteralPath '<new>\vault.enc' -Algorithm SHA256 -ErrorAction Stop).Hash
if ($sourceVaultHash -ne $destVaultHash) { throw 'VAULT COPY FAILED: SHA-256 mismatch' }

# 2. Everything else, minus exact root + Valo System exclusions.
#    .claude is excluded here and handled in step 3.
$skipDirs = @(
  '<old>\wal', '<old>\logs', '<old>\.native-modules', '<old>\.valo-ipc',
  '<old>\.valo-browser', '<old>\stable', '<old>\jsonl-backups',
  '<old>\shell-snapshots', '<old>\.claude',
  '<old>\Valo System\wal', '<old>\Valo System\logs',
  '<old>\Valo System\jsonl-backups', '<old>\Valo System\.native-modules',
  '<old>\Valo System\search-db', '<old>\Valo System\.search-db-migration-stage',
  '<old>\Valo System\.search-db-stage-prepare-*',
  '<old>\Valo System\session-index', '<old>\Valo System\vector-index',
  '<old>\Valo System\provider-session-locks',
  '<old>\Valo System\provider-session-writers',
  '<old>\Valo System\session-relationship-locks',
  '<old>\Valo System\session-sidecar-locks',
  '<old>\Valo System\.valo-browser',
  # Electron's browser profile; present only at the default location, never read from <new>.
  '<old>\blob_storage', '<old>\Cache', '<old>\Code Cache', '<old>\Crashpad',
  '<old>\DawnCache', '<old>\DawnGraphiteCache', '<old>\DawnWebGPUCache',
  '<old>\Dictionaries', '<old>\GPUCache', '<old>\IndexedDB', '<old>\Local Storage',
  '<old>\Network', '<old>\Service Worker', '<old>\Session Storage',
  '<old>\Shared Dictionary', '<old>\WebStorage', '<old>\databases'
)
$skipFiles = @(
  '<old>\config.json', '<old>\license.json', '<old>\.crash-marker',
  '<old>\.machine-id', '<old>\Thumbs.db', '<old>\vault.enc',
  '<old>\Valo System\.crash-marker', '<old>\Valo System\codex-native-delivery-receipt',
  '<old>\Valo System\card-integrity.json', '<old>\Valo System\.machine-id',
  '<old>\Valo System\.search-db-migration.json',
  '<old>\Valo System\.search-db-migration-stage-owned.json',
  '.valo-data', '.valo-data.pending',
  '.valo-data-migration.json', '.valo-data-migration.journal',
  '.valo-data-migration.json.*.tmp', '_search.db',
  '_search.db-wal', '_search.db-shm', '.DS_Store', 'valo-askpass*',
  # Linux-only Chromium lock links; never present on Windows, listed so both recipes mirror DENY_ROOT.
  '<old>\SingletonLock', '<old>\SingletonSocket', '<old>\SingletonCookie',
  # Electron's browser profile files (default location only).
  '<old>\Cookies', '<old>\Cookies-journal', '<old>\DIPS', '<old>\DIPS-journal', '<old>\DIPS-wal',
  '<old>\DevToolsActivePort', '<old>\Local State', '<old>\Network Persistent State',
  '<old>\Preferences', '<old>\SharedStorage', '<old>\SharedStorage-wal',
  '<old>\TransportSecurity', '<old>\Trust Tokens', '<old>\Trust Tokens-journal'
)
robocopy "<old>" "<new>" /E /XD $skipDirs /XF $skipFiles
if ($LASTEXITCODE -ge 8) { throw "ROBOCOPY FAILED: $LASTEXITCODE" }

# 3. Of .claude, copy only the portable allowlist: subtrees `projects`, `commands`, `skills`,
#    `agents`, `hooks`, `docs` (carried whole, matching the real migrator), plus the canonical
#    files `global-CLAUDE.md`, `global-AGENTS-native.md`, `settings.json`. Everything else under
#    .claude (credentials, .claude.json, remote/policy config, caches, telemetry, sessions,
#    backups, plans, chrome, guard-overrides.json, and any other unlisted file) stays behind.
#    The Assert-NoReparsePoints preflight above already proved this whole .claude subtree is
#    link-free, so plain robocopy here is safe.
$claudeSubtrees = 'projects', 'commands', 'skills', 'agents', 'hooks', 'docs'
foreach ($dir in $claudeSubtrees) {
  $src = Join-Path '<old>\.claude' $dir
  if (Test-Path -LiteralPath $src) {
    robocopy $src (Join-Path '<new>\.claude' $dir) /E
    if ($LASTEXITCODE -ge 8) { throw "ROBOCOPY FAILED: $LASTEXITCODE" }
  }
}
New-Item -ItemType Directory -Force -Path '<new>\.claude' | Out-Null
foreach ($file in 'global-CLAUDE.md', 'global-AGENTS-native.md', 'settings.json') {
  $src = Join-Path '<old>\.claude' $file
  if (Test-Path -LiteralPath $src) {
    Copy-Item -LiteralPath $src -Destination (Join-Path '<new>\.claude' $file) -ErrorAction Stop
  }
}
```

**A caught link race requires a fresh destination.** The destination may be partially copied;
do not point Valo at it or report success. The source remains intact. Resolve the source link,
then rerun the whole recipe against a clean, fresh `<new>`. This fallback has no production
transactional retry or rollback. Both platform recipes use the portable `.claude` allowlist
in [copy rules and verification](migration-verification.md).

Finish with [verification and restart](migration-verification.md#verify).
