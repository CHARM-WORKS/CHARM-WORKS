# Manual migration on macOS or Linux

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/migration-posix?ref=gh)

Use this fallback only when the [built-in migrator](data-migration.md) cannot run.

**`vault.enc` is the one file you cannot lose.** It holds the Valo Mail identity and every stored API key. API keys can be regenerated from their dashboards; a lost mail identity cannot be recovered by anyone. Copy it first, verify it landed, and never let a new identity be created before it's in place — creating one overwrites the key.

Run the symlink preflight over the whole source, including `.claude`, before creating the
destination or copying anything. A default macOS or Linux data folder holds links Valo made
itself: `.claude/hooks` and `.claude/docs` point at `~/.claude/hooks` and `~/.claude/docs`
(the CLI config sync links them instead of copying), and on Linux Chromium keeps its
`SingletonLock`, `SingletonSocket`, and `SingletonCookie` links at the root while Valo runs.
The built-in migrator skips exactly those: the Singleton links by name, and the two `.claude`
links only when their text is exactly `~/.claude/<name>`, because the next CLI spawn relinks
them at the destination. Every other link still fails it closed. The preflight below is
stricter and refuses all of them; when it stops on one of these five, prefer the built-in
migration over hand-editing the recipe.
`rsync -a` recreates links; `--no-links` silently skips them with exit `0`. Neither rejects
them as production does. The preflight refuses links without following them.

**Limit:** this fallback does not detect POSIX hardlinks, which production's `assertNormalEntry`
also rejects. That requires a separate `stat` scan of inode numbers or link counts;
`find -type l` alone cannot provide it.

```bash
assert_no_symlinks() {
  local root="$1"
  if [ -L "$root" ]; then
    echo "DATA COPY FAILED: '$root' is itself a link" >&2
    exit 1
  fi
  local hits errs
  hits="$(mktemp)"
  errs="$(mktemp)"
  find "$root" -mindepth 1 -type l -print0 > "$hits" 2> "$errs"
  local status=$?
  if [ "$status" -ne 0 ] || [ -s "$errs" ]; then
    echo "DATA COPY FAILED: symlink scan of '$root' errored (exit $status) -- resolve the scan error before copying anything" >&2
    cat "$errs" >&2
    rm -f "$hits" "$errs"
    exit 1
  fi
  if [ -s "$hits" ]; then
    echo "DATA COPY FAILED: symlink(s) found under '$root' -- resolve or remove the link(s) yourself, or use Valo's built-in migration (Settings -> Workspace -> Data folder) instead of this manual fallback. The manual fallback must never silently drop or silently reproduce a link." >&2
    tr '\0' '\n' < "$hits" >&2
    rm -f "$hits" "$errs"
    exit 1
  fi
  rm -f "$hits" "$errs"
}

# Run once, over the whole source root, before any copy step below -- destination
# creation and the vault copy included. .claude is nested under <old>, so this single
# walk also proves the later .claude pass link-free. Nothing below, not even mkdir,
# runs until this call returns without throwing.
assert_no_symlinks "<old>"

mkdir -p "<new>"

cp -- "<old>/vault.enc" "<new>/vault.enc"
if ! cmp -s "<old>/vault.enc" "<new>/vault.enc"; then
  echo 'VAULT COPY FAILED: content mismatch' >&2
  exit 1
fi

rsync_log="$(mktemp)"
if ! rsync -av --progress --no-links \
  --exclude '/wal/' --exclude '/logs/' --exclude '/.native-modules/' \
  --exclude '/.valo-ipc/' --exclude '/.valo-browser/' --exclude '/stable/' \
  --exclude '/jsonl-backups/' --exclude '/shell-snapshots/' --exclude '/.claude/' \
  --exclude '/Valo System/wal/' --exclude '/Valo System/logs/' \
  --exclude '/Valo System/jsonl-backups/' --exclude '/Valo System/.native-modules/' \
  --exclude '/Valo System/search-db/' --exclude '/Valo System/.search-db-migration-stage/' \
  --exclude '/Valo System/.search-db-stage-prepare-*' \
  --exclude '/Valo System/session-index/' --exclude '/Valo System/vector-index/' \
  --exclude '/Valo System/provider-session-locks/' \
  --exclude '/Valo System/provider-session-writers/' \
  --exclude '/Valo System/session-relationship-locks/' \
  --exclude '/Valo System/session-sidecar-locks/' \
  --exclude '/Valo System/.valo-browser/' \
  --exclude '/config.json' --exclude '/license.json' --exclude '/.crash-marker' \
  --exclude '/.machine-id' --exclude '/Thumbs.db' --exclude '/vault.enc' \
  --exclude '/SingletonLock' --exclude '/SingletonSocket' --exclude '/SingletonCookie' \
  --exclude '/blob_storage/' --exclude '/Cache/' --exclude '/Code Cache/' --exclude '/Crashpad/' \
  --exclude '/DawnCache/' --exclude '/DawnGraphiteCache/' --exclude '/DawnWebGPUCache/' \
  --exclude '/Dictionaries/' --exclude '/GPUCache/' --exclude '/IndexedDB/' \
  --exclude '/Local Storage/' --exclude '/Network/' --exclude '/Service Worker/' \
  --exclude '/Session Storage/' --exclude '/Shared Dictionary/' --exclude '/WebStorage/' \
  --exclude '/databases/' --exclude '/Cookies' --exclude '/Cookies-journal' \
  --exclude '/DIPS' --exclude '/DIPS-journal' --exclude '/DIPS-wal' --exclude '/DevToolsActivePort' \
  --exclude '/Local State' --exclude '/Network Persistent State' --exclude '/Preferences' \
  --exclude '/SharedStorage' --exclude '/SharedStorage-wal' --exclude '/TransportSecurity' \
  --exclude '/Trust Tokens' --exclude '/Trust Tokens-journal' \
  --exclude '/Valo System/.crash-marker' --exclude '/Valo System/codex-native-delivery-receipt' \
  --exclude '/Valo System/card-integrity.json' --exclude '/Valo System/.machine-id' \
  --exclude '/Valo System/.search-db-migration.json' \
  --exclude '/Valo System/.search-db-migration-stage-owned.json' \
  --exclude '.valo-data' \
  --exclude '.valo-data.pending' --exclude '.valo-data-migration.json' \
  --exclude '.valo-data-migration.journal' \
  --exclude '.valo-data-migration.json.*.tmp' \
  --exclude '_search.db' --exclude '_search.db-wal' --exclude '_search.db-shm' \
  --exclude '.DS_Store' --exclude 'valo-askpass*' \
  "<old>/" "<new>/" > "$rsync_log" 2>&1; then
  echo 'DATA COPY FAILED' >&2
  cat "$rsync_log" >&2
  rm -f "$rsync_log"
  exit 1
fi
if grep -q '^skipping non-regular file' "$rsync_log"; then
  echo 'DATA COPY FAILED: rsync skipped a link that reached the main copy after the preflight already passed -- the only realistic cause is a symlink created at the source in the race window between the preflight and this call. Do not switch Valo to "<new>": it is now an incomplete destination. "<old>" is untouched and remains the retained, complete copy. Resolve or remove the link at the source, then retry this entire recipe from the top against a clean, fresh "<new>".' >&2
  cat "$rsync_log" >&2
  rm -f "$rsync_log"
  exit 1
fi
cat "$rsync_log"
rm -f "$rsync_log"

mkdir -p "<new>/.claude"
for dir in projects commands skills agents hooks docs; do
  if [ -d "<old>/.claude/$dir" ]; then
    dir_log="$(mktemp)"
    if ! rsync -av --progress --no-links "<old>/.claude/$dir/" "<new>/.claude/$dir/" > "$dir_log" 2>&1; then
      echo "DATA COPY FAILED: .claude/$dir" >&2
      cat "$dir_log" >&2
      rm -f "$dir_log"
      exit 1
    fi
    if grep -q '^skipping non-regular file' "$dir_log"; then
      echo "DATA COPY FAILED: rsync skipped a link under .claude/$dir that reached this call after the preflight already passed -- the same source race as the main pass. Do not switch Valo to this destination; the source under .claude/$dir is untouched. Resolve or remove the link, then retry this entire recipe against a clean, fresh <new>." >&2
      cat "$dir_log" >&2
      rm -f "$dir_log"
      exit 1
    fi
    cat "$dir_log"
    rm -f "$dir_log"
  fi
done
for file in global-CLAUDE.md global-AGENTS-native.md settings.json; do
  if [ -f "<old>/.claude/$file" ]; then
    cp -- "<old>/.claude/$file" "<new>/.claude/$file"
  fi
done
```

The `--no-links` and log checks supplement the preflight: they catch a symlink created
between that scan and a later rsync call. Keep the check anchored to the exact
`skipping non-regular file` diagnostic; matching any mention of "symlink" would also reject
ordinary filenames such as `manage-symlinks` in rsync's verbose listing.

**A caught link race requires a fresh destination.** The destination may be partially copied;
do not point Valo at it or report success. The source remains intact. Resolve the source link,
then rerun the whole recipe against a clean, fresh `<new>`. This fallback has no production
transactional retry or rollback. Both platform recipes use the portable `.claude` allowlist
in [copy rules and verification](migration-verification.md).

Finish with [verification and restart](migration-verification.md#verify).
