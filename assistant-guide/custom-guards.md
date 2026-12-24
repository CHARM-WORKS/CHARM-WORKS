# Custom Guards

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/custom-guards?ref=gh)

## How They Work

Guards hook into Claude Code's lifecycle system. Each guard specifies:

- **Timing** — `PreToolUse` (runs before the tool, can block it) or `PostToolUse` (runs after)
- **Matcher** — which tools it watches (`Bash`, `Edit`, `Write`, `Edit|Write`, etc.)

A PreToolUse guard that exits with code 2 blocks the tool call entirely — the assistant sees the guard's error message and adjusts. PostToolUse guards can't block, but they can trigger follow-up work (like Auto-Tidy running cleanup after every edit).

## Creating a Custom Guard

A guard is one script in a hooks folder — `.claude/hooks/` (project) or `~/.claude/hooks/`
(global). Discovery requires the platform extension, supported timing and metadata below.
Global enabled state lives in the CLI configuration folder, which can be inside Valo's data
folder; it is not necessarily beside the deployed scripts. Project state lives in that
project's `.claude/settings.json`. Do not infer the active settings path from the script path.

### Use the right extension — this one is fatal

| Platform | Extension | Language |
| - | - | - |
| Windows | `.ps1` | PowerShell |
| macOS / Linux | `.sh` | bash |

Valo scans only files matching the current platform's extension. **A `.sh` guard on Windows is ignored**, so it cannot be registered in `settings.json` and never runs. No error, no empty-state hint, nothing. Write for the platform you're on.

### The skeleton

The two required lines are `# Guard:` (display name) and `# Hook:` (timing + matcher). Without both, the guard loader skips the script.

```bash
#!/bin/bash
# Guard: My Guard Name
# Hook: PreToolUse Bash
# One line describing what this guard does.

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // empty')

# exit 0 = allow, exit 2 = block (PreToolUse only)
exit 0
```

```powershell
# Guard: My Guard Name
# Hook: PreToolUse Bash
# One line describing what this guard does.

function Block-Exit { $host.SetShouldExit(2); exit 2 }

[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$Reader = New-Object System.IO.StreamReader([Console]::OpenStandardInput(), (New-Object System.Text.UTF8Encoding($false)))
$InputText = $Reader.ReadToEnd()
$Data = $InputText | ConvertFrom-Json
$Command = $Data.tool_input.command

# [Console]::Error.WriteLine the reason, then Block-Exit to block.
exit 0
```

### Windows rules that matter

1. **Use `$host.SetShouldExit(2); exit 2` for portable blocking.**
   - **Claude/GLM:** use `Block-Exit` so the host returns 2. Plain `exit 2` alone becomes exit 1 under the registered `-Command` launch.
   - If a guard invokes a second PowerShell script that can block, check `$LASTEXITCODE` immediately and call `Block-Exit` in the parent on 2. Under `-File` a later parent exit can overwrite the helper's block.
   - **Codex:** Valo's managed Codex hooks run bundled script snapshots only. Plain `exit 2` blocks in those scripts because the adapter runs the child with `-File` and translates the refusal. A check failure stops the attempt. Valo [tries to repair the files](guard-providers.md#when-a-safety-check-fails) and tells you to try again.
   - **Valo's own pass:** plain `exit 2` blocks for Terminal, `read_file`, `read_lines`, `delete_files`, and ACP file requests.
   - **PostToolUse:** `exit 2` does not block because the tool has already run.
2. **Use an encoding PowerShell 5.1 can read.** **Pure ASCII, no BOM** is the simplest choice for portable guard scripts and is required for Valo's shipped hooks. Windows PowerShell 5.1 otherwise treats BOM-less non-ASCII text as cp1252. If a custom script needs non-ASCII characters, save it as UTF-8 with a BOM; Valo's metadata reader strips that BOM before reading `# Guard:` and `# Hook:`.
3. **Read provider stdin and write messages as UTF-8.** Use an explicit UTF-8 `StreamReader` over `[Console]::OpenStandardInput()`, and set `[Console]::OutputEncoding` to `New-Object System.Text.UTF8Encoding($false)`. The default console reader can garble accented and CJK paths even when policy files are read correctly. Bundled hooks use these explicit encodings; the Codex adapter also decodes child output as UTF-8.

A bad exit or an unreadable script can fail silently while the guard looks installed and enabled.

### What's actually in the tool call

The guard gets the tool call as JSON on stdin. What you read depends on the tool:

| Tool | Where the target is |
| - | - |
| `Bash`, `Terminal` | `.tool_input.command` |
| `Write`, `Edit` | `.tool_input.file_path` |
| `apply_patch` (Codex) | `.tool_input.command` — a patch envelope. **There is no `file_path`.** |

That last row matters for bundled Guards registered with Codex. Codex edits through `apply_patch`, so bundled Guards must inspect the patch envelope. Installing a custom Guard in Claude's settings does not add it to Valo's managed Codex hooks.

Codex currently has one upstream shell limitation: if a shell tool chooses a different working
folder for one call, its PreToolUse payload still reports the conversation's folder and omits the
call's effective folder. A folder-based Guard therefore cannot reliably resolve a relative path in
that specific call. Absolute paths are unaffected. Valo does not guess the missing folder or block
all relative commands; either would create a misleading or unusable boundary. The upstream issue is
tracked at <https://github.com/openai/codex/issues/32360>.

The envelope declares absolute or relative targets on header lines — one per file, plus a separate header for renames:

```
*** Add File: C:\abs\path\new.ts
*** Update File: C:\abs\path\existing.ts
*** Delete File: C:\abs\path\gone.ts
*** Move to: C:\abs\path\renamed.ts
```

Pull the paths off those headers. In Valo's source guards, copy the canonical block from
`guard-secret-files` rather than writing another parser.

```bash
TARGETS=$(printf '%s' "$COMMAND" | tr -d '\r' | sed -n -E \
  -e 's/^\*\*\*[[:space:]]+(Add|Update|Delete)[[:space:]]+File:[[:space:]]*(.+)$/\2/p' \
  -e 's/^\*\*\*[[:space:]]+Move[[:space:]]+to:[[:space:]]*(.+)$/\1/p')
```

```powershell
$PatchPaths = @()
$PathRe = '(?m)^\*\*\*\s+(?:Add|Update|Delete)\s+File:\s*(.+?)\s*$'
foreach ($M in [regex]::Matches($Command, $PathRe)) {
    $PatchPaths += $M.Groups[1].Value
}
foreach ($M in [regex]::Matches($Command, '(?m)^\*\*\*\s+Move\s+to:\s*(.+?)\s*$')) {
    $PatchPaths += $M.Groups[1].Value
}
```

Match against those extracted paths — never against the raw envelope. A diff line that merely *mentions* a sensitive filename must not block. A patch may declare several files, so check each extracted path independently. Extraction alone is not enough: passing a newline-joined list into a single prefix comparison can hide every protected target after the first.

Treat the verified envelope contract as a safety boundary. A nonempty `apply_patch` with no
recognized target headers must block loudly, not fall through to allow.

**A relative header is normal — resolve it, don't refuse it.** A repo-relative header is an ordinary form, and the tool resolves it
from its own working directory. The hook payload carries that directory as `cwd`, so join
the two and collapse any `.` / `..` segments before you compare. Refusing relative headers
outright hard-blocks in-project patches for no gain; resolving them is also *safer*, because
a resolved path has no `..` left to walk out of a folder you allowed and back into one you
blocked. Fail closed only when there is nothing to resolve against — a relative header and
no `cwd`. Normalize `/` and `\` before comparing Windows paths.

### Writing a pattern that doesn't misfire

An over-blocking guard is worse than a missing one, because people switch it off. Every false positive we've had came from one of these:

- **Unbounded `.*` crossing statement boundaries.** `(echo|cat).*secret` matches a print verb in one statement and the word "secret" in an unrelated one. Bound the gap so the verb and its target share a statement: `(echo|cat)[^|&;]*secret`.
- **End anchors against a multi-valued target.** When a target holds several newline-joined values (one per file in a patch), `$` means end-of-*string*, so only the last value can ever match — a two-file patch hides its first file. Use `(?m)` in PowerShell; loop per line in bash.
- **Confusing naming a file with reading it.** `cat .env` leaks a secret. `echo "check your .env"` leaks nothing. Match the verb's *argument*, not co-occurrence anywhere in the command.
- **Scanning tools that carry prose.** Agent/Task prompts, outgoing messages, and `request_guard_override` contain English describing commands, not commands. Exit 0 for them immediately — a guard that scans the override tool blocks its own appeal, which has happened twice. Subagent tool calls fire the same guard individually; that's where the real check belongs.
- **A `default` branch that scans the whole `tool_input`.** JSON-serializing every unrecognized tool re-scans the guard's own explanation of itself. Give unknown tools an explicit `exit 0`.

### Test it by running it

Reading can reveal a suspected bug. Feed the guard a harmless fixture payload and check its
actual decision; then verify through the provider when its execution boundary changes:

```bash
echo '{"tool_name":"Bash","tool_input":{"command":"rm -rf /"}}' | ./guard-my-rule.sh; echo "exit=$?"
```

```powershell
'{"tool_name":"Bash","tool_input":{"command":"rm -rf /"}}' |
  powershell -NoProfile -File .\guard-my-rule.ps1
"exit=$LASTEXITCODE"
```

Test both directions. A case that *should* pass is as important as one that should block — that's the half people skip, and it's the half that gets guards disabled.

### Report check failures

If a dependency is missing or input cannot be parsed, write the specific failure to stderr and exit 1. Valo's managed Codex adapter treats that as a failed check: the action stops and the assistant is told to try again. Exit 0 reports success, including when it carries an advisory message. Check how the target provider or Valo tool reports nonzero hook exits before relying on it for a custom Guard.
