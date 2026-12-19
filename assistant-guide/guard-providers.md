# Provider coverage

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/guard-providers?ref=gh)

## Global and Project Guards

Valo deploys global guards into `~/.claude/hooks/`. Bundled filenames are updated from the app
on launch, so editing one is not a durable customization: use a distinct custom filename.
Project-specific scripts live in `<project>/.claude/hooks/`.

### Codex compatibility

The Protection switches in Valo are global. They apply in every project, and Codex receives
their enabled **PreToolUse security guards** from
`~/.claude/hooks/` whose filenames start with `guard-`, plus Valo
MemoryCode as one exact built-in exception.

A **project-specific guard** is a custom script in `<project>/.claude/hooks/`, managed in Automation.
Those custom project files are not mirrored
into Codex's native lifecycle today. This does not mean they can never execute outside Claude:
Valo-owned tool gates and Gemini/Cursor bridges also discover registered project scripts on their
supported paths. Always-on PostToolUse scripts run through those bridges even without registration;
an unchecked switch reports missing Claude registration, not proof that such a script cannot run.
Full custom-hook coverage across providers is unverified; test the actual provider and tool path.
A global `guard-*` filename is also insufficient:
the managed Codex block currently selects build-owned bundled scripts and executes their
canonical snapshots. Do not promise that moving a custom script to the global folder gives
it Codex protection. This is a current coverage limitation, not verification of a custom rule.
Codex does not automatically receive Claude's PostToolUse workflow helpers.
Its built-in exceptions are Audit Trail and **Unicode Edit Hint**, registered and
trusted for `apply_patch`. Unicode Edit Hint also runs after Claude Write, Edit and
MultiEdit. It warns about newly introduced invisible characters in recognized code/config
files: mid-file U+FEFF, U+200B–U+200D, U+2060, U+00A0, and bidi controls
U+202A–U+202E / U+2066–U+2069. The assistant receives the file, line, character name,
code point and escape advice immediately after the edit. It never blocks or rewrites.
Keep intentional characters in i18n strings; a warning is a prompt to check intent.
Markdown and `.txt` files, ordinary Unicode and a BOM at the start of a file stay quiet.
The hint uses Node (not jq), checks files up to 2 MiB, and reports up to ten locations.
It needs changed text that can be located in the resulting file; Write replacements
also need Claude's `originalFile` baseline. Missing baselines, unreadable files and
replacement text that cannot be located uniquely are skipped. Edit/MultiEdit also use
the original-file baseline when available, including all `replace_all` occurrences.
Diff work is bounded; unusually large changed regions may be skipped. Shell-command
writes are not covered.

Gemini and Cursor have a separate ACP completion bridge: completed Edit/Write diffs run enabled
PostToolUse scripts, including audit-edits; Cursor first checks its completion evidence through
the native relay. Hook hints reach the next prompt. This does not certify every workflow helper
or every native operation; built-app acceptance remains pending. See [permissions.md](permissions.md)
for Gemini's confirmation-error writes and Cursor's unhooked `pi_*` limits.

Codex registers its guards with a wildcard matcher, so the script itself must inspect
`tool_name` and exit 0 for tools it does not handle. Do not rely on `# Hook:` metadata alone
to keep unrelated Codex tool calls away from the script.

Valo MemoryCode appears under **Settings → Protection → Automation** because it uses the same hook plumbing, but it is not
a security guard. It delivers relevant notes; guards stop dangerous actions.

Valo also ships **Valo Memory Code Projections**, an always-on edit guard. It only acts on
files containing `VALO-HUMAN-APPROVED` projection markers, in any project. Changes to
the projected wording must be made in that project's Constitution and propagated with
its projection sync command. Prose around a projected block remains editable. The later
`check:human-approved` command still detects drift from other write paths. Shell commands
that write files are not parsed as edits by this guard.

Valo also ships **Generated Skill Copy Warning**, an always-on advisory edit guard. When a
Write, Edit or Codex patch targets a copy Valo generates — a project's `.claude/skills` or
`.claude/agents` projection, Codex's `.agents/skills` or `.codex/agents` mirror, or a bundled
skill's copy while the chat runs in the Valo repo — and the exact source file exists, it adds
a note naming that source. It never blocks, and it stays silent for native skills that have
no Valo source. When the note appears, revert the edit in the copy and make it in the source.
The same guard speaks when Grep is pointed straight at one of those copy folders in a Git
project. Valo lists its copies in `.git/info/exclude` to keep them out of Git status, and
ripgrep, which runs Grep, honours that file, so Grep returns nothing there however much text
the copies hold. The note names `Project Agents` or `Project Skills`, which Grep does search.
A project-wide Grep skips the copies silently on purpose: they duplicate their sources.

Valo also ships **Long Bash Command Help**, an always-on Windows hook for Claude's Bash tool.
Git Bash cuts a command off near 8,000 characters and reports a quoting error, so the hook
stops an over-long command first, with a message that starts `NOT RUN`. Where it can, it saves
the long heredoc text to the scratch folder and hands back the same command using that file.
It is not a security guard and has nothing to override; [terminal.md](terminal.md) has the
details. It does nothing on macOS or Linux, where the limit does not exist. It has no entry
or switch of its own in the Guards panel: the always-on Skill & Agent Deletion Warning hook,
which already runs before every Bash call, checks the command's length and calls it only for
an over-long command, so ordinary Bash calls start nothing extra for it.

Keep writing the normal Claude-compatible [exit-2 guard example](custom-guards.md). Valo runs Codex hooks
through its own adapter, because live codex-cli 0.145.0 ignored a direct exit-2 denial but
did enforce structured deny output. The adapter translates that provider difference for you;
custom guards should not duplicate it.
