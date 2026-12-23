# What reaches the model

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/model-context?ref=gh)

Valo lets people keep capabilities available without loading every description into every
conversation. Hiding a skill or agent from routine context should preserve the ability to
invoke it when needed. Hiding is separate from permissions: it does not grant or revoke access.

## How this works

Claude and Codex requests pass through provider-specific local proxies inside Valo. Claude's
proxy defers eligible tools; Codex defers tool schemas natively and new threads call Valo tools
by their registered names through the native catalog. Codex's proxy filters supported instruction
and skill advertisements, not tool schemas. For shown standalone Valo tools it also names each
available tool with a short purpose in a stable instruction block; skill-owned tools are excluded
except for foundations. In **Tools → Tool Context**, Codex shows the saved choice
immediately, even before a chat starts. **In context** means Valo should include the
tool's name and purpose in the next chat. The label alone cannot confirm what a running
chat received. Full definitions load on demand. Moving a row leaves permissions unchanged.
See [Tools](tools.md) for **Loaded when needed** and **Off**. Available foundation tools
are always included in the list. Hidden project servers and safety omissions remain
unavailable through native discovery. The proxies also apply provider-specific prompt recipes; Claude's proxy removes
memory material when Claude memory is disabled. Codex memory uses Codex's native read and learning
controls at process start instead of prompt rewriting. This changes provider input without
maintaining a modified provider CLI.

**Spoken skill recall** brings a hidden skill back when the person names it. If a message they send
from the composer names a hidden skill — typed or dictated, even misheard ("Valum memory code") — Valo
adds one line to that message as it is sent, for every provider:
`<system-reminder>Hidden skill, loadable by exact name: valo-mail — …</system-reminder>`. It is a
candidate, not a command: load the skill when the person clearly asked for it, ask when two are
offered. The line is part of the saved message; the bubble shows it as a small italic
"Hinted skill: valo-mail" caption under the text, so the person can see when it fired. No caption
means no hint was sent. Hidden agents work the same way in Claude and GLM chats:
`Hidden agent, callable by exact name: code-reviewer — …` means that subagent type may be what the
person asked for, and the caption reads "Hinted agent: …". Cross-Chat, ValoLink, and scheduled
messages never get one, and neither does an exact `/slug`. Telegram messages from the person do not
get one yet.

**Long-break time note.** When the user sends a composer message nine hours or more after they last
wrote in that chat, Valo adds one line at the end, for every provider:
`[Valo: 9h 12m since the user last wrote · now Fri 20 Nov, 09:14]` (the user's local time).
Valo wrote it, not the user. It means they are probably back after a night or a few days: your
sense of the date may be stale (Claude Code's "Today's date" is set once at session start), and a
short recap of where the work stood may help. Use it quietly; don't comment on the time. The clock
counts only the user's own messages, including ones sent mid-turn, so schedules, mini reports,
Cross-Chat, ValoLink and Memory Code cards in between don't reset it. Shorter breaks never get a
note, and neither does a chat the user has never written in. The bubble shows it as a small italic
caption, "Valo told the assistant: 9h 12m since you last wrote". Cross-Chat, ValoLink, scheduled
and Telegram messages don't carry it yet. There is no setting. Notes saved on 2026-11-20/21 read
"since the previous message" (the first version counted any message). (March–April 2026 Valo
tagged every message with elapsed time; models fixated on it, so it was removed.)

See [tools.md](tools.md) for visibility controls and [skill and agent authoring](skill-agent-authoring.md)
for creating capabilities. A hidden entry is not evidence that every provider removed it:
provider support and runtime verification matter.

Cloud composer messages containing a YouTube video URL also carry a short caption-workflow
reminder. The bubble displays **YouTube link · Captions can be retrieved**; retrieval itself
remains the assistant's choice. See [youtube-captions.md](youtube-captions.md). This hint applies
to normal and mid-turn sends, not Local chats, slash invocations, goal-command turns, or automated messages.

## Provider differences

Gemini filters its native skill advertisements on each API-key request, using current
project choices for skills hidden from context. Its bundled `antigravity-support` and `skill-creator`
default hidden from context; their panel arrows restore or remove advertisements on the next
recognized request. If policy resolution fails, the existing built-in filtering fallback remains.
The native `activate_skill` tool still accepts an exact skill name; this does not restore Valo tool
schemas. Folder names, skill files and panel rows stay intact. A skill whose identity cannot be
verified stays advertised while independently matched skills still filter. Unknown request shapes
or unavailable preparation continue unfiltered. Both failures are logged; the degraded toast is
developer-only. Previous conversation text is not rewritten. Cursor has no native per-skill hiding
from context: a Valo catalog choice does not suppress skills Cursor discovers itself. With Pro and an
armed Valo tool door, startup also omits proven skill-owned Valo schemas, including shown groups,
as well as saved hidden groups. Foundational tools stay direct. The canonical skill policy uses
the server's actual inventory; an inventory failure leaves that server's otherwise-shown schemas direct and
does not block chat. This surface is fixed for the process. Reading a skill gives instructions,
not restored schemas: call an omitted tool by exact name through `valo_use_tool`, which applies
the inner tool's existing Guard and tool approval checks. See [tools.md](tools.md).

For Local models that support skills, the arrows next to personal skills save a choice for the selected
project and exact model. The same choice feeds its next-message menu and System Context.
Existing hide settings remain starting defaults; showing a skill overrides that default for
this scope. Hidden skills stay in the panel drawer and can be requested by name. Bundled and
provider-specific Local skill workflows remain separately unconnected; hiding does not add tools.

Codex native skill hiding is proven and wired for supported Valo skill mirrors. Native Codex agent
role hiding still depends on provider support; do not infer full Claude parity from the shared UI.
Read [codex.md](codex.md) for the current supported boundary.

For development, the repository's `docs/ARCHITECTURE.md` section 6 maps the implemented proxy.
`docs/harnesses/codex-proxy.md` records the Codex implementation;
`docs/data-layout/slices/N1-instruction-ownership.md` owns shared instruction authority and migration.
For a new Codex chat, clearing **Codex** in [Starting context](starting-context.md)
replaces the standard instructions with a short Valo prompt. Codex supplies the
tool inventory separately.
