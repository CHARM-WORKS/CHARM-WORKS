# Provider coverage

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/guard-providers?ref=gh)

## Global and Project Guards

The coverage below applies while Guards and hooks are active. For the temporary pause, see [session pause across providers](#session-pause-across-providers).

Valo deploys global guards into `~/.claude/hooks/`. Bundled filenames are updated from the app
on launch, so editing one is not a durable customization: use a distinct custom filename.
Project-specific scripts live in `<project>/.claude/hooks/`.

### Codex compatibility

Codex runs enabled hooks it already trusts while Valo checks their status. It skips untrusted
hooks. If the log says `Guard trust pending at thread selection`, chat continues and Valo
checks the selected thread in the background. Look for `Guards armed late` or `Guards re-armed in background` for the same chat. These confirm coverage at verification time. They cannot
establish which earlier actions were checked.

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
custom guards should not duplicate it. Use exit 2 for a refusal. In Codex, exit 1 and other
unexpected codes stop the attempt as a failed check; in Claude-based chats,
Claude Code skips that hook and the action may go ahead. Unknown hidden-tool spellings,
input over 64 KiB and unanswered approval cards remain deliberate refusals.

### When a safety check fails

Before some actions run, Valo starts small check scripts (Guards and hooks). A **failed check** is one
that couldn't finish, so it never decided anything. The person sees no pop-up. You are the one who
knows, so you are the one who helps.

**What you receive** when a failed check stops your action:

> Valo's safety check couldn't finish, so this action stopped. This usually happens when the computer
> is very busy, and trying again helps. Valo also repairs damaged checks by itself. Try the action
> again. If it keeps stopping, explain this to the person and tell them they can click Pause in
> Settings > Protection > Pause safety checks. That turns off all checks in every chat until Valo
> restarts. Once you can work again, offer to report it to the Valo team.

A code such as `VALO-GUARD-CHECK-FAILED-001` or `VALO-CODEX-HOOK-START-001` may come with it. An
ordinary Guard refusal names a rule and still stands. Never ask for an override for a failed check.

**Why it happens**

- **A very busy computer.** Checks have a time limit. Several heavy jobs at once, such as video
  renders or builds, can make a healthy check too slow. The next try usually works.
- **A missing or damaged check file.** Antivirus can remove one. Valo restores its own files in the
  background and logs `VALO-GUARD-REPAIRED-001`. No restart is needed.
- **Something on the PC stops scripts from starting**, such as a company policy. Trying again won't
  help. See [diagnosing a failed Codex check](#diagnosing-a-failed-codex-check).

**What helps**

1. Try the action again. Valo never repeats it for you.
2. If it keeps stopping, stop retrying and tell the person in plain words: Valo's safety checks can't
   finish on this computer right now, so your actions are being stopped. If the computer is busy,
   closing heavy work may be enough.
3. If they'd rather keep going, point them to **Settings → Protection → Protection → Pause safety
   checks** and the **Pause** button. The choice is theirs, so never pause checks yourself. Tell them
   what it does: every Valo Guard and hook is off in every chat, always-on ones included, until Valo
   restarts. Actions run unchecked meanwhile. Native Allow, Ask and Deny rules stay.
   [When each provider picks it up](#session-pause-across-providers) differs.
4. Once you can work again, offer to report it to the Valo team. Load `/valo-mail`, include the log
   code and what you saw, leave out private details and tool inputs, and show the person the report.
   Send it only after they approve it.

**Where it differs**

- **Claude, GLM, DeepSeek, Kimi and Tinker** use Claude Code hooks. If the helper of Dangerous Command
  Protection, Protected Folders, Secret Files or Untrusted Install Protection fails, the action stops
  and you get the note. If a hook can't start or crashes, Claude Code skips it and **the action may
  have gone ahead**. You get no note. The row in the chat says so. Check the result before repeating
  the action. The failed hook can also be the person's own, so check the log before naming a Guard.
- **Codex** runs every check for every tool, so one broken check can stop everything you try,
  including reading this guide.
- **Valo's own tools**, such as Terminal, file reading and deleting, return the note as their result.
  In Terminal, reading output and interrupting work stay available.
- **Gemini** wraps the note in its own error, such as "invalid enum value" or "Error writing to file". The
  text inside is the real reason.
- **Cursor** checks supported tool and file requests, and a failed check stops the request. Cursor may
  show its own error, and whether its model reads Valo's note is unverified.
- **Local (Ollama)** gets the note as the tool's result.

Codex and Claude-based chats also show a small **Guards can't run** row where it happened. To find it in the logs, look for
`VALO-CODEX-HOOK-START-001` for Codex, `VALO-CLAUDE-HOOK-FAILED-001` for Claude Code,
`VALO-ACP-HOOK-FAILED-001` for Gemini, Cursor and Local, or `VALO-TERMINAL-HOOK-FAILED-001` for Terminal.
`category=adapter-slow` means the check ran out of time. `[Guards] stopped-action=recovered` means a
later action in that chat got through.

### Codex cases

A single Codex action can fail many checks, especially when their shared shell cannot start.
Valo groups those failures under one repair attempt.

Codex can also start a turn without loading Valo's checks. It skips them silently, so Valo cannot stop
the action. The chat keeps working and Valo never replays an action. Valo repairs this when the chat is
idle, so a long reply can run unchecked until it ends. It is only in the log (`config=not-loaded`).
When Codex did not answer, or answered in a form Valo cannot read, Valo logs `[CodexGuards] Guards are NOT armed`.

A row named **External Codex hook failed** is different. A hook outside Valo failed
and is set to stop the action. It isn't a Valo Guard, and pausing Guards
will not help. The fix is in their own Codex hook configuration.

### Session pause across providers

Once paused, Settings shows **Paused until you restart Valo.** and **Restart Valo** in place of the **Pause** button, and the individual Guard switches are disabled and appear off. On the next launch, including after a crash or force-quit, the pause is gone, saved Guard choices return and Valo rebuilds the configured hooks. Native Allow, Ask and Deny rules are kept. The pause also disables hook-driven custom permissions and Screen Control approval. Valo adds no replacement prompts for the paused hooks.

| Where | What pauses | When the change takes effect |
| - | - | - |
| Codex | All Valo-managed hooks, including always-on checks, both Ask? bridges, Active Memory and edit auditing. Codex’s independent hooks still apply. | Valo updates the config immediately and reloads each open Codex thread when idle. |
| Claude, GLM, DeepSeek, Kimi and Tinker | Claude-based sessions pause hooks from Valo and from their personal, project and plugin settings. Provider-managed organization hooks and native permission rules still apply. | The next new turn starts a process with the updated setting. An active reply and messages steered into it keep that process’s hook settings. |
| Cursor | The private Valo hook bundle, including the relay for tool results. Cursor’s own settings and native permission requests still apply. | The next turn starts a process with the updated setting. |
| Gemini and Valo tools, including Terminal | Valo-run Guard and hook scripts, including the Gemini edit-completion bridge and its hook-equivalent Screen Control prompt. Native permissions and separate tool approval policies still apply. | New checks use the changed setting immediately. Checks already started can finish. |
| Local (Ollama) | Local uses a direct connection without provider hooks. Calls to guarded Valo tools follow the same session switch. | New Valo-run Guard checks use the changed setting immediately. |

Valo-run checks follow the last row even when called from a provider whose native hooks reload later.

### Diagnosing a failed Codex check

Likely causes, most likely first:

- **Antivirus** quarantined or blocked scripts under `~\.codex\.valo-hook-snapshots` or
  `~\.claude\hooks`.
- **Company lockdown:** a Group Policy execution policy, Constrained Language Mode, AppLocker,
  WDAC or Smart App Control.
- **A Codex update** that changed how it runs hooks.

If the shell itself cannot start, Codex may supply only its own `PreToolUse hook failed`
message. Treat it as a failed check. With the person's OK, help check these settings.

- **Windows Security → Virus & threat protection → Protection history**, or their antivirus's
  quarantine. Look for anything mentioning `codex-hook-adapter` or `.ps1`.
- In **Windows PowerShell**: `Get-ExecutionPolicy -List` and
  `$ExecutionContext.SessionState.LanguageMode`. Both only read settings.

Leave restoring quarantined files, antivirus exclusions and execution-policy changes to the
person and Valo support. In the logs, search for `[Codex:Hooks]` (code
`VALO-CODEX-HOOK-START-001`, with a `category`, `refresh` or `config`) and `[CodexHooks] Wired`.
`config=missing-guard guards=<file>` names an enabled Guard whose file is gone from the installed
app. `config=not-loaded` and `config=loaded` mark when a chat's checks were found missing and when they recovered.
`hook=external` is a failed hook that isn't Valo's.
A legacy `status=skipped` means Codex allowed the action. Check the result before repeating it.
