# Move or reopen a data folder

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/data-migration?ref=gh)

In Settings, Workspace offers two actions under **Data folder**. **Move my data to a new location…**
copies portable data into an empty location and verifies it, leaving the old folder intact.
**Use a Valo data folder I already have…** selects a completed folder for the next launch.
Its settings, projects, mail and vault stay in place. Nothing from the running folder is copied.
Finish running chats and agents before confirming and restart after either action.
For a move interrupted before the switch, choose Move again. Valo offers **Resume move** only
when its records match the source and destination. A completed copy can also open as it stands.

At restart the installation checks the selected directory identity and marker. Stable verifies its own child too. If a selected drive is missing or a different directory appears there, reconnect it or explicitly choose another completed Valo folder in the recovery dialog. Recovery leaves other folders untouched. A Stable move interrupted before the parent marker was published can resume from the same parent when its only entry is the verified move's `stable` child.

Automatic **Change data folder** does not scan or copy four machine/process namespaces under
`Valo System/`: `provider-session-locks/`, `provider-session-writers/`,
`session-relationship-locks/`, and `session-sidecar-locks/`. It also excludes
`Valo System/card-integrity.json`, whose absolute paths and project IDs belong to the current data
root and are re-derived from chat cards after a move. These machine-local items stay unchanged in
the old folder and remain absent from the destination plan.
`codex-cli/` still travels automatically because the managed copy may be the user's only Codex
installation; restart does not yet guarantee that it will be installed again. These exclusions are
automatic-migration rules, not filesystem barriers: manually copying the whole folder in Explorer
can still carry stale integrity findings, live leases, and locks.

Project chat files keep their own conversation messages. Upgrades from older builds run
a copy-only migration: Valo backs up and verifies each original project chat file, copies
the readable provider conversation into it, and leaves the provider transcript untouched.
The project copy is the portable chat; the provider transcript remains a second recovery copy.

This is not a complete provider/workflow migration. The built-in migrator now copies personal
`.claude/commands/`, `.claude/skills/`, `.claude/agents/`, `.claude/hooks/`, and `.claude/docs/`,
plus `.claude/global-CLAUDE.md`, `.claude/global-AGENTS-native.md`, and `.claude/settings.json`
— each subtree carried whole so the destination's next-launch sync can reconcile shipped/
regenerated entries against hand-authored ones it cannot reconstruct. The user's own Valo skills
and agents in `Global Skills/` and `Global Agents/`, and the generated
`Valo System/generated-skills/`, are ordinary data-folder content and move with everything else. It still deliberately does
**not** copy `.claude.json` (it mixes user MCP server definitions into the same file as
regenerated CLI trust/onboarding/account state; selective MCP-definition preservation is a
separate, not-yet-built unit) or the rest of `.claude`'s credential/cache/runtime content. It also
has no step that relocates Codex's native `~/.codex/sessions` home. Valo's project-owned
`.valo/codex-transcripts` mirrors and readable chat cards do travel with the project.
Cursor still stores native chats under `%USERPROFILE%\.cursor`, outside the data folder
and its encrypted workspace; changing the Workspace data location does not move them.
Tell the user these limits before a machine transfer. Do not promise migration of native
provider homes or MCP server definitions, or mistake that limit for loss of Valo's chat copies.

**Trigger phrases:** "migrate my chats", "move my data", "transfer my chats"

> **For the assistant: do not hand-copy on top of the built-in migrator.** It is copy-only,
> denylist-based (a new persistence file migrates by default rather than being forgotten), and it
> verifies the exact included path/type/size set in the source plan plus
> SHA-256 content for every included regular file before reporting success. Exactness is scoped to that plan and the durable
> owned namespace: unrelated destination extras stay untouched and are not claimed as migration-
> owned. The Move action refuses an occupied destination.

Before copying, Valo rejects source/destination overlap in either direction and refuses linked,
reparse-point, hardlinked, or case-ambiguous trees. The only links it passes over are its own:
Chromium's Linux `Singleton*` lock links at the root and the `.claude/hooks` and `.claude/docs`
links the POSIX CLI sync points at `~/.claude` (see the [macOS / Linux fallback](migration-posix.md)). A cross-process owner prevents two Settings
requests from racing. Every planned destination path is recorded in a durable ownership manifest;
unrelated pre-existing files are not claimed, and incomplete retries never delete an unproved path.
Every repair stages and fingerprints new content, records a durable intent before publishing or
removing anything, and accepts a retry only when the current destination matches the exact recorded
before-state or the migration-owned staged identity. Same bytes on an unrelated filesystem object
are not ownership proof.

The migrator also restores and verifies portable access/last-write times for the destination root,
its copied regular files, and its copied directories after content verification. One ordinary live
source write during a long copy is not a destination failure: Valo uses a fixed three-round budget
with full portable-inventory rescans at its verification gates, recopies only the added or changed
paths, and safely removes migration-owned paths deleted or renamed at the source. If the source
never settles it fails distinctly with `SOURCE_CHANGED_DURING_MIGRATION`; it never loops forever or
switches paths on an unstable copy.

That stabilization does **not** soften date preservation. Valo first requires the destination to
still match the timestamp captured before its copy. A destination reset to now, a backdated/wrong-
direction mismatch, or any filesystem that cannot preserve the promised dates remains a hard
`DESTINATION_TIMESTAMP_PRESERVATION_FAILED`, and migration refuses to switch paths.
Source content and last-write times stay unchanged. Verification reads can advance source access
times on filesystems that record reads. Creation/birth time is not portable through public Node
filesystem APIs (including NTFS), so content hashes remain authoritative when moving between
filesystems.

## First: find out what actually went wrong

Before copying anything, work out which situation you're in. They need opposite responses.

| Situation | What to do |
| - | - |
| User is *about to* move their data | Have them finish running chats and agents, set the new path in **Settings → Workspace → Data folder**, then restart Valo right after. The app does the rest. Nothing manual. |
| User already changed the path and things look empty | Check whether migration ran and which project folders the destination registry references. If files arrived but chats remain missing, investigate membership and paths below. |
| User copied a data folder to a **different machine** by hand | Choose **Use a Valo data folder I already have…** and restart. If projects appear missing, check their IDs and folder paths. A manual copy may retain old-machine paths; legacy imports into a different registry may also need re-keying. |
| User changed the path on an old build that predates the migrator | The one case that needs a manual copy. See the fallback. |

To check whether data arrived: compare the two folders' `projects/` and `vault.enc`, and ask the user what they actually see in the app — a file count that matches proves nothing (see the next section).

## Chats present on disk but missing from the app

Legacy imports can leave chats on disk but outside the destination project's history when their
`projectId` does not match its registry, or their `folders[]` still names the old machine. A
historical incident hid 81 of about 139 chats despite a complete file copy.

Current **Change data folder** preserves project IDs and rebases destination registry/card paths
for projects inside the old data root, including Claude transcript lookup copies. External project
paths stay unchanged. Diagnose the remaining mismatch before using a re-keyer; do not assign new
IDs merely because data moved.

- Valo self-heals folder-matched orphans on the next launch, so **restart first and re-check** before doing anything else.
- If chats are still missing, the repo has a proven re-keyer and verifier: `scripts/migrate-project-chats.mjs` and `scripts/verify-all.mjs`. Full background and the exact procedure: `docs/concepts/chat-migration-rekey.md`.
- **Verify by asking "do your chats appear?"** — never by `find | wc -l`. Orphaned chats count perfectly and show up nowhere.

## Manual fallback (only when the built-in migrator can't run)

**`vault.enc` is the one file you cannot lose.** It holds the Valo Mail identity and every stored API key. API keys can be regenerated from their dashboards; a lost mail identity cannot be recovered by anyone. Copy it first, verify it landed, and never let a new identity be created before it's in place — creating one overwrites the key.

Use the [Windows](migration-windows.md) or [macOS / Linux](migration-posix.md) recipe and finish with [copy verification](migration-verification.md#verify).

## After migration

1. **For a move, tell the user what was copied** — and what was deliberately skipped, and why.
2. **Restart Valo.** Required, not optional. Mid-session, internal paths (logging, CLI config, mail, search indexes) still point at the old location. Search indexes rebuild on launch — they don't need copying.
3. **Don't delete the old data** unless the user explicitly asks. It's their safety net.

## Edge cases

- **Internal → external drive:** the drive must be mounted at boot or Valo won't find its data. Warn the user.
- **Different machine:** the portable Valo payload migrates, including the mail identity — it travels inside `vault.enc` and is unlocked by the password, not bound to any machine. `.claude.json` MCP server definitions and Codex transcripts remain subject to the [copy limits](migration-verification.md). The user needs to know the vault password.
- **Partial failure:** robocopy and rsync can resume ordinary interrupted copies without changing the source. A caught link race is different: follow the fresh-destination procedure in the platform recipe.
