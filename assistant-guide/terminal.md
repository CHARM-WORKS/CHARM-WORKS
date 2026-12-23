# Terminals

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/terminal?ref=gh)

[Choose a terminal](#the-two-command-paths) · [Choose syntax](#shell-syntax-by-provider-and-platform) · [Windows length limit](#long-bash-commands-on-windows) · [Read a file](#reliable-complete-file-reads) · [Keep a command running](#long-running-commands) · [Sudo](#sudo)

Use `/valo-terminal` for the operating workflow. This page explains shell behavior and
verification limits. The skill is sufficient for ordinary use.

## The two command paths

The provider's ordinary shell tool runs behind-the-scenes commands. Valo's `Terminal` tool
controls persistent shells visible in the right panel. Choose based on the task; a long command
does not automatically belong in a background job. Honor explicit foreground requirements and
stay with work that the person expects you to finish.

Ordinary shell output is available in tool-call details. Summarize results the person needs;
do not make them inspect raw output to learn whether the work completed.

The chat-bound panel is **Terminal**; ordinary extras are **Terminal 2**, **Terminal 3**,
and so on. Closing an extra keeps the surviving numbers stable. Targeted program terminals
may have a purpose-specific title. These labels do not change tool terminal IDs or routing.

## Shell syntax by provider and platform

Follow the actual tool's shell contract. The ordinary shell and live Terminal may differ:
Claude Bash uses Bash syntax; a Windows PowerShell tool uses PowerShell syntax; Valo's Windows
live terminal normally uses cmd.exe. macOS live terminals normally use zsh. The live shell keeps
its current directory and environment between calls; the project directory sets only its initial
location. Never assume changing project context changes an existing shell's directory.

Provider shells and newly spawned live terminals receive `VALO_DATA_DIR` and, when one
exists, `VALO_NODE_BINARY` (Valo's bundled Node, else the system Node) from the running Valo
instance; packaged installs also receive `VALO_FILM_CLI`. These are non-secret
setup paths, not Guard authority. Use the actual shell's variable syntax (`%NAME%` in
cmd.exe, `$env:NAME` in PowerShell). An existing shell keeps its original environment.

Terminal execution reports `terminal_panel: visible` only after the owning renderer
acknowledges a terminal container with nonzero displayed geometry. This is renderer evidence,
not confirmation from the person. `unconfirmed` means panel adoption was not observed;
command output and command completion remain separate facts. Do not claim the person
can see a panel merely because a terminal ID or process output exists.

## Long Bash commands on Windows

Git Bash cuts a command off at 8,186 characters when a Windows program starts it, which is how
Claude's Bash tool runs every command. The CLI wraps the command before handing it over, so
the room left is roughly 7,600 characters, and each single quote in the command costs four
more. A cut command fails with `unexpected EOF while looking for matching` and runs nothing.
The message points at quoting; the cause is length. The cut is inside Git for Windows, so no
Valo setting changes it.

Valo stops a Bash command above 7,300 such characters before it runs, with a message that
starts `NOT RUN`. This is help, not a refusal: there is nothing to override.

- Valo shortens the command itself when two things hold. It is flat: plain words, quoted
  strings, `$name` variables, comments, operators such as `&&`, `|` and `>`, and heredocs.
  And every command in it starts with a plain program from a short list (`cd`, `cat`,
  `tee`, `echo`, `mkdir`, `grep`, `head`, `tail`, `sed`, `node`, `npx`, `npm`, `python`,
  `git`, `curl` and similar), optionally after `NAME=value`, or with a program named by a
  path containing `/`. When the length then comes from a heredoc of 400 characters or more
  with a quoted delimiter (`<<'EOF'`), or from one whose text has nothing for Bash to
  expand, Valo saves that text in the scratch folder's `long-command` folder exactly as
  Bash would have read it. The message carries the same command with the heredoc replaced
  by `< 'file'`. Run that command as given; nothing has to be written again. Valo does
  not remove the saved files; they go when the person clears scratch.
- Otherwise the message says why it could not shorten the command. The usual reasons:
  the command is more than flat (`$( )`, backticks, `${ }`, parentheses, braces, brackets,
  `$'...'`, an unusual heredoc delimiter, a backslash line break inside a word), or one
  of its commands starts with something off the list: a loop, `if`, `eval`, `exec`,
  `source`, `read`, `set`, `export`, `alias`, `printf`, `test`, `bash`, a quoted or
  variable program name, a bare `NAME=value`. Valo deliberately does not follow shell
  syntax further than this, because a rewrite it got wrong would run without error and do
  something else. The others: no long heredoc a file can replace, still too long without
  the heredoc, a mention of `LINENO`, `HISTCMD`, a `BASH_` variable, `/dev/stdin`,
  `/dev/fd/` or `/proc/`, a doubled backslash outside single quotes and heredoc text, a
  command ending in a backslash line break, Windows line endings, a command over 200,000
  characters, or a scratch folder that cannot be written. None of these means the command
  was wrong. Put the long part in a file with the Write tool, then run a short command
  that uses it.

The shortened command makes Bash itself do the same thing, and gives each program the same
arguments and the same input. The input arrives as a file where the heredoc was a pipe,
from a shell whose own command line is shorter. A program that simply reads its input
behaves the same. What Valo cannot see from the command: a program or script that reads
the same input in several steps or opens it a second time, one that checks whether its
input is a file or a pipe, one that looks up the command line of the shell that started
it, and line numbers in Bash's own error messages, which count the shorter command.

To avoid the stop, write long content with the Write tool and keep the Bash command short.
Commit messages through a heredoc are far below the limit.

The same Git Bash code turns each doubled backslash in a Bash tool command into a single one,
unless a double quote follows it directly. `'a\\b'` reaches Bash as `'a\b'`, inside a quoted
heredoc too, and nothing reports it. When doubled backslashes matter (regular expressions,
JSON, Windows paths written into code), put that content in a file instead of the command.
Heredoc text that Valo saved after a `NOT RUN` stop is the exception: it is saved as written,
with both backslashes.

## Reliable complete file reads

Use `read_file` for complete UTF-8 text reads. Follow its literal continuation until `next_offset`
is null, retaining the returned version. Shell output may be truncated without a resumable cursor.
If a PowerShell file read is necessary, specify UTF-8 explicitly; PowerShell 5.1's default decoder
can corrupt BOM-less UTF-8 before output reaches the assistant.

## Ripgrep searches in PowerShell

When using `rg`, pass a directory and use `-g` for file patterns, for example
`rg -n -g '*.ts' 'pattern' folder`. Passing `folder/*.ts` as a literal path can produce
Windows error 123 (invalid filename). A native search piped directly into
`Select-Object -First` can report failure when that limiter closes its output early.
Collect the results first and preserve the search's actual exit code:

```powershell
$found = @(rg -n -g '*.ts' 'pattern' folder)
$searchExit = $LASTEXITCODE
$found | Select-Object -First 30
exit $searchExit
```

For ripgrep, exit 0 means matches, 1 means no matches, and 2 means an error.

## Failed command previews

Long failed tool results show their last four lines before their first two lines, within
1,200 characters. Very long lines are clipped. Short previews stay unchanged. These are
excerpts, not an identified failure cause; inspect the full tool result when necessary.

## Placement and multiple terminals

Terminals live in the right panel. Calls without `terminal_id` use the chat's primary shell.
`open` creates an extra and returns its ID; target that ID for independent commands. IDs belong
to their chat. `close` terminates the named shell; only confirmed termination counts as closed.
Use `list` to recover IDs for this chat's assistant-accessible shells and captures without running anything.
It distinguishes live shells from retained output for closed shells; existence never proves readiness.
Manually added shells without main-process chat ownership and authentication terminals are excluded.
Follow `next_list_offset` with `list_offset` if present; inventory pages are live, not frozen.
Missing capture information is not evidence of an idle shell. Read a recovered command ID first.
Separate existing shells do not wait for each other's command guards or output observation.
Initialization and writes remain ordered for the targeted shell; closing revokes pending writes
even when process termination has not yet been confirmed.

Open the chat before creating an extra so its UI can adopt the shell. A failed adoption returns
an error and requests termination; check whether termination was confirmed. The tool bounds the
number of extras. Closing the right panel hides shells; app quit ends them.
Switching between open chats keeps shells, output subscriptions and displayed history alive.
Closing a chat removes its terminal UI and terminates extras; its primary shell keeps its
existing chat-owned lifetime. Closing the entire right panel can still lose displayed history.

## Short checks with Local Qwen 3.5 9B

Pass one line in `command`. Valo waits up to 30 seconds for a confirmed exit and
returns the code and up to five lines of output. Zero means success. Windows may
report a failure without the exact code. If the result is uncertain, check Terminal
before trying again. Once you type in that shell, Qwen leaves it to you. Finish any
work there before choosing Reset in Terminal, or use a different chat.

On Windows, the panel normally shows the command and its output. If the shell
formats the command differently, you may also see Valo's exit check. The tool
card reports whether the command succeeded.

## Long-running commands

`execute` starts a command capture and returns a `command_id`. `read` observes it without writing
to stdin or rerunning work. Reads return immediately unless `wait_ms` is supplied with
`since_snapshot_id`. That bounded wait returns on readable output or observed state change,
or its deadline; unchanged output at the deadline does not mean completion. It leaves input,
interruption and other shells available. Expiry or cancellation ends the read, not the command.
`read_wait_ended_by` distinguishes changed output/state, closure, unconfirmed termination and the
deadline. State is checked periodically; it is not a shell completion notification.
Use `notify_on_exit: true` on execute to wake the starting chat when the shell reports
completion. The notice includes the terminal and command IDs, the command (one line, up to
200 characters), elapsed time, exit status and up to five last output lines (blank runs collapsed).
In chat the person sees it as a compact card: outcome, duration, command and output, with the
full notice behind a disclosure. Windows cmd reports zero or nonzero. Use one complete command
line there. Bourne-style shells report the numeric status. A quiet build or prompt-shaped output never triggers it.
The notice survives the assistant CLI ending. Closing the chat drops the wake. Use one
fallback schedule for important work in case the shell is killed or Valo restarts before
the shell reports its result. Check the intended result when that fallback fires.
Fresh reads show current output; use the returned `snapshot_id` with
`offset` to page a frozen snapshot. Follow `next_offset` to its end. Fresh snapshots replace the
previous one. Each terminal retains its latest command within bounded global storage; replacement,
eviction, and restart expire IDs. Omitted ranges and discarded raw output are explicit.

To follow changes, pass the last `snapshot_id` as `since_snapshot_id`. This returns appended text
from its beginning, an unchanged-output notice, or a marked refreshed view when earlier text changed
or retention advanced. A snapshot includes text omitted from its displayed page: inspect needed
pages before advancing the baseline. Page large updates with the returned `snapshot_id` and
`next_offset` before following that new snapshot. Do not combine `since_snapshot_id` with
`snapshot_id` or `offset`. An expired baseline requires a fresh read, not rerunning the command.
Unchanged text does not mean the process stopped; status is observed separately.

`input` sends intentional text to an existing command; `append_enter` controls submission.
`interrupt` sends Ctrl+C without an appended Enter. Both retain the original capture and require
its command ID. To reuse a shell, inspect whether the previous work finished, then supply its
current `command_id` with a new `execute`: this explicitly sends a new command and replaces
the old capture. A heuristic prompt alone never authorizes replacement. If readiness is
uncertain, open an independent shell; input is not an execute workaround, and an expired ID
is not permission to rerun side effects.
An evicted capture requires a fresh shell for new commands; its old shell may still be busy.

A PTY supplies a stream, not individual command exit codes. The current tool recognizes prompts
heuristically: `prompt-observed` does not prove success, `completion-unconfirmed` means unknown,
and `terminal-closed` means the shell ended. Verify output or the command's intended effect.
An interruption acknowledgement means the signal was sent, not that the job stopped.
After input or interrupt, read the same command ID to see the response.

When `execute` returns with completion unconfirmed, a generic **Background terminal running**
pill and ticking elapsed clock remain above that chat's typing box, in main and mini chats alike,
once the command has run for five seconds. Archiving the chat stops its Terminal commands
([data.md](data.md)).
The pill never shows command text. An observed prompt or terminal closure removes that command
from the pill; other tracked work can keep it visible. This signals completion-unconfirmed work,
not exit-code proof: its disappearance does not establish success. Verify output or intended effects.

The execute timeout limits observation, not process lifetime. Capture continues through observed
prompts until replacement, eviction or shutdown, including later human input in the shared shell.
Later output resets the prompt observation. The panel and retained tool capture share
a shell but are different views: visible output can outlive a bounded capture. Full-screen terminal
applications are not faithfully represented by cleaned text snapshots.

## Sudo

On macOS and local Linux desktops (X11 or Wayland), tell the person Valo may open a password
dialog. Run the command once and wait. Ask them to enter the password only in that dialog.
If the tool times out while sudo is waiting, use Terminal `read` with the same command ID.
On Linux, sudo can reopen the dialog when authentication fails. A cancelled dialog or a
headless or SSH session leaves sudo without a password. Verify the command's result.

Claude Home cannot perform sudo. For Windows elevation, explain what needs administrator
access and let the person handle it. Other credentials belong in Keyguard.

## Regrouping lines without retyping them

Every provider, plus Gemma 4 in Local, has `read_lines` and `arrange_lines`. `read_lines` shows a
file as numbered lines with a version; `arrange_lines` creates a **new** file from those lines by
number, plus short lines the assistant writes (headings). Valo copies each referenced line
byte-for-byte, so content the assistant never retypes cannot pick up a typo.

The safety is a check, not the copying: nothing is written unless every non-empty source line
appears exactly once (whitespace-only lines count as data; only truly empty lines may be left out,
and a blank separator is written as `{"text": ""}`). A forgotten or doubled line is refused with
its line numbers, and the assistant fixes it and calls again; the person does not need to audit
the line count. Each line keeps its own line ending. A changed source (stale version) and an
existing target are refused too, and a failed write leaves no partial file. The source file is
never touched, so it stays the person's backup until they delete it themselves — Valo makes no
extra copy of the file. Reach for it when someone wants a list, notes, or a password file sorted or
grouped. What the assistant reads still lands in the chat transcript like any tool result, and in
cloud chats it reaches the provider; only Local keeps it on the computer. The separate
[Incognito tab](incognito.md) keeps its conversation and tool results in memory and
offers these two tools only for explicitly selected files outside indexed project/data folders.
Built-app fake-data verification is still required before using that preview for real passwords.
