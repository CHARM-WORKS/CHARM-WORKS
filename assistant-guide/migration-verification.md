# Manual migration verification

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/migration-verification?ref=gh)

### What lives where

The layout changed: machine-internal plumbing moved into a `Valo System/` folder, so several paths older guides list at the root no longer exist there.

**Copy everything, then remove the exceptions below. Do not work from a list of what to copy.** The real migrator walks the root and subtracts its source-defined denylist, so a new persistence file travels by default. A hand-written copy list rots because every new mailbox, reminder, or transcript location would need another manual edit. At the data-folder root, anything not named below is portable user data and travels, including files this page has never heard of (`.telegram-secret`, `projects.json` backups, `test-projects/`, and whatever the next feature adds). The `<DATA_DIR>/.claude/` directory is the deliberate special case described below.

**Skip at the root** — machine-local, regeneratable, or install-bound. This mirrors `DENY_ROOT` in `src/main/persistence/data-migration.ts`:

`config.json`, `license.json`, `.crash-marker`, `.machine-id`, `wal/`, `logs/`, `.native-modules/`, `.valo-ipc/`, `.valo-browser/`, `stable/` (Valo Stable's separate data world), `jsonl-backups/`, `shell-snapshots/`, `.DS_Store`, `Thumbs.db`, and Chromium's Linux single-instance lock links `SingletonLock`, `SingletonSocket`, `SingletonCookie` (symlinks that exist only while Valo runs; a default `~/.config/Valo` always has them during a move).

**Also skip Electron's own browser profile at the root.** It is there only when the data folder is the default location (Valo's `userData`); Electron keeps writing it at `userData` after a move and never reads it from the new folder, and it changes under a running Valo, which makes a live copy fail to stabilize. Directories: `blob_storage/`, `Cache/`, `Code Cache/`, `Crashpad/`, `DawnCache/`, `DawnGraphiteCache/`, `DawnWebGPUCache/`, `Dictionaries/`, `GPUCache/`, `IndexedDB/`, `Local Storage/`, `Network/`, `Service Worker/`, `Session Storage/`, `Shared Dictionary/`, `WebStorage/`, `databases/`. Files: `Cookies`, `Cookies-journal`, `DIPS`, `DIPS-journal`, `DIPS-wal`, `DevToolsActivePort`, `Local State`, `Network Persistent State`, `Preferences`, `SharedStorage`, `SharedStorage-wal`, `TransportSecurity`, `Trust Tokens`, `Trust Tokens-journal`.

**`backups/` travels with the data folder.** Its flat `projects-*.json` files are bounded rolling history and may be pruned by the backup limit. Deliberate recovery subdirectories such as `legacy-root-projects/` and `cleanup-quarantine/` are durable evidence: the rolling-file pruner does not descend into them, and a data-folder move must not strand them.

**Skip inside `Valo System/`** — the same rule one level deeper (`CLOSET_MACHINE_LOCAL`):
`wal/`, `logs/`, `jsonl-backups/`, `.native-modules/`, `search-db/`,
`.search-db-migration-stage/`, crash-only `.search-db-stage-prepare-*` directories,
`session-index/`, `vector-index/`, `provider-session-locks/`,
`provider-session-writers/`, `session-relationship-locks/`, `session-sidecar-locks/`,
`.valo-browser/` (Dev Browser's active Playwright profile at `<DATA_DIR>/Valo System/.valo-browser/`),
`.crash-marker`, `codex-native-delivery-receipt`, `card-integrity.json`,
`.search-db-migration.json`, `.search-db-migration-stage-owned.json`, and `.machine-id` (this
install's device id; layout v4 moved it here from the root). Everything else in there travels —
including `settings.json`, `drafts.json`, `routines/` (scheduled prompts),
`migrations/` (migration cursors), `generated-skills/`, `child-parent-map.json`
(mini-chat parentage), `window-state.json`, `codex-cli/`, and the other v4 arrivals: setup
progress, `vault-remember.enc`, and trial evidence (`.valo-trial*`).

**Also skip anywhere:** `.valo-data` / `.valo-data.pending` (completion/in-progress
markers), `.valo-data-migration.json`, its append-only journal, and temporary files (ownership state), `_search.db`,
`_search.db-wal`, and `_search.db-shm`. Those names remain excluded for backward compatibility with
the retained pre-P2 trio under `projects/`; the active trio now lives at
`Valo System/search-db/`, and that whole machine-local unit is excluded above. A new data path
rebuilds the derived index from session files instead of raw-copying a live WAL database. Also skip
`valo-askpass*`.

**`.claude/` is the one root entry handled as an allowlist, not a denylist.** Copy only:
the subtrees `projects/`, `commands/`, `skills/`, `agents/`, `hooks/`, and `docs/` (each carried
whole — a hand-authored personal file sits in the same directory as shipped/regenerated ones, and
the destination's next-launch sync reconciles the shipped side in place without touching
hand-authored entries), plus the canonical files `global-CLAUDE.md`, `global-AGENTS-native.md`,
and `settings.json`. Everything else under `.claude` stays behind, excluded by not being on the
list rather than by an explicit deny check: `.credentials.json` (regenerates from login),
`.claude.json` (mixed — holds user MCP server definitions inside the same file as CLI-managed
trust/onboarding/account state; selective MCP preservation is a separate, not-yet-built unit, so
the whole file is excluded rather than copied verbatim), `remote-settings.json` and
`policy-limits.json` (org/CLI-managed, re-fetched), `guard-overrides.json` (a 60-second override
TTL — meaningless a moment later), `settings.json.bak-before-guard-off` (a one-off backup file,
not the live settings), `.last-cleanup`, and the regenerated/runtime directories `cache/`,
`context-lens-cache/`, `telemetry/`, `debug/`, `session-env/`, `shell-snapshots/`, `tasks/`,
`sessions/`, `backups/`, `plans/`, and `chrome/`.

**Provider files have different boundaries.** Codex's native `<CODEX_HOME>/sessions`
(normally `~/.codex/sessions`) stays separate; project-local `.valo/codex-transcripts`
mirrors and readable cards travel with their project. Verify the needed history before
retiring an old machine; do not repoint the provider's login home as a migration shortcut.
Gemini's new `.valo/providers/gemini` home travels with its project, while historical
`%USERPROFILE%\.gemini` and OS-temp files remain untouched. Cursor's native chats under
`%USERPROFILE%\.cursor` remain outside both the data folder and its encrypted workspace.
See [data.md](data.md) for recovery and cleanup limits.

**Things this page used to get wrong, so do not "correct" them back:** `memes/` (the user's own memes — the bundled ones live in the app resources, not here), `recordings/`, and `.valo-trial*` all **do** travel. The trial file is signed with a key derived from the machine fingerprint, so it is inert on a different machine and correct to keep on the same one. Only `.machine-id` and `license.json` are the install-bound anchors that must not move.

**Ask before copying:** anything of the user's own that happens to live in the folder.

### Verify

```powershell
Test-Path "<new>\vault.enc"                    # must be True
(Get-ChildItem "<new>\projects" -Recurse -File).Count
```

Then the only verification that counts: **restart Valo and ask the user whether their chats, mail, and saved secrets are all there.**

See [After migration](data-migration.md#after-migration) for restart, drive availability and partial failures.
