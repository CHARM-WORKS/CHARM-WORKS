# Permissions

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/permissions?ref=gh)

[Find controls](#where-the-controls-live) · [Private folders](#keeping-the-assistant-out-of-private-folders) · [Claude and GLM](#claude-and-glm-chats) · [Codex](#codex-chats--current-behavior) · [Question and plan cards](#no-question-or-plan-cards-in-claude-chats)

Open **Tools → Tool Permissions** for project Ask switches. **Tools → Tool Context** shows which tools the active provider loads or can discover. The counts measure different things. One switch can cover several calls or just one action in a group, such as sending mail.

In the cloud panel, Valo Screenshot and Valo Panels share a permission group with no default Ask switch. Show Preview (including inline images), Valo Search (including Read Chat), and Nerve Map also have no default switch. **Settings → Protection → Automation** manages hooks. Valo Settings Control has its own switch for `settings_control`.

Schedule, Reminders, Message Human, Leave Chat, Custom Look, Own Effort, Progress, Provider Usage and Waiting for You have no default group switch. Guard Override requests approval through the Guard workflow. An existing exact Ask or Deny rule can still make an otherwise hidden group appear. Permission modes and Guards apply independently.

Valo separates three controls that can look similar:

- **Tool visibility** — whether a tool definition is in the assistant's context. See [tools.md](tools.md).
- **Provider permission** — whether a visible tool can run without asking.
- **Valo Guards** — safety checks that can block a command even when provider permission allows it.

The provider permission flow differs by provider; the fixed Custom pill does not imply identical coverage.

## Local tool permissions

Local has no permission mode selector. Open **Tools → Tool Permissions** in the parent chat.
The switches follow the selected model. File tools appear as **Find text in the project**,
**Read files** and **Edit files**. Qwen 3.5 9B and Gemma 4 12B also have switches for
**Terminal** and **Show Preview**. A chat-only model has none.
The switches apply to every chat using that model in that project. Chats outside projects
share a separate set per model. Changing a Local switch leaves cloud choices alone.

The first tool use or saved choice starts with the project's matching Ask switches.
When Qwen gains Terminal and Show Preview, only those two start from the project switches.
Your existing file choices stay the same.
Turn on a switch under **Ask before AI uses this.** to get a card before that tool acts.
**Allow** covers one request. **Deny** stops the remaining calls in that turn. A missing
approval or an unreadable permission file also stops the action. Turning on Ask while a
protection check runs stops that action. If a switch is still saving when a message needs to
go out, the chat can answer that message without tools. An incomplete argument can be corrected.

Turning a switch off leaves saved blocks, narrower rules, Guards, Off Limits and password
approvals in force. **Passwords** controls saved entries separately. Neither panel grants
a model access to Keyguard. See [Tool Context](tools.md#the-tools-panel) to change visibility.

## Where the controls live

- **Left panel → Tools** opens on **Tool Permissions**: one switch per configurable group under **Ask before AI uses this.** The info dot beside the title explains the switches; clicking a tool's name shows its description. **Tool Context** (the other Tools sub-tab) is about what is in context, not permission — see [tools.md](tools.md).
- **Chat toolbar** shows the current permission mode (Claude, GLM, Tinker, DeepSeek, Kimi and Codex can change it; Gemini and Cursor show a fixed **Custom** pill that opens Tool Permissions).
- **Settings → Model → Defaults → New chats** holds the shared **Permission mode** default for new chats, beside the default provider and model.
- **Settings → Protection** opens **Off Limits**. The inner tabs are **Off Limits**, **Privacy**, **Protection** and **Automation**, with **Sandbox** last when available. The **Protection** inner tab holds Guards, **Folder access** (Allowed Folders, with a count of Off Limits folders and a link to that tab), and **What's protected**. The row shows how many guards are on. A lapsed Pro guard counts as off. Expand the row for blocked and allowed folder counts and tools set to Ask.
- **Passwords** holds the approval switches for saved entries under **Ask before AI uses this.**

For "what can you do right now?", read the toolbar pill, Tool Permissions, and the Protection summary. Report any mismatch between that summary and actual protection as a bug.

Settings control follows the person's tool permissions. Allow approves that request. Protection, permission mode, Guards, Off Limits, Secret Files, tool permissions and password switches remain the person's to manage. Show the relevant Settings page when available. The settings tool can change the built-in theme and project-name watermark.

## Keeping the Assistant Out of Private Folders

Explain the two everyday setups using the names the person sees in Valo.

- **Ask for everything + Allowed Folders.** In a Claude, GLM or Codex chat, choose **Ask for everything** in the chat toolbar. Under **Settings → Protection → Protection → Folder access → Allowed Folders**, add the folders where ordinary file work can go ahead without asking. Opening a file elsewhere asks first. Shell commands always ask because a command started in one folder can work in another.
- **Custom permissions + Off Limits.** Use **Custom permissions** in the chat toolbar. Under **Settings → Protection → Off Limits**, add the folders to keep private. The assistant works normally elsewhere, including asking for tools whose switches the person turned on. When Off Limits detects access to a listed folder, it blocks the request in every mode.

When Off Limits is on, a folder on both lists stays blocked, including in Ask for everything.

State the difference honestly; it matters to the person choosing:

- **Off Limits blocks. Allowed Folders skips a prompt.** In Ask for everything, opening other files requires the person to read the card before clicking **Allow**. Off Limits does not depend on anyone's attention.
- **Off Limits cannot carve exceptions.** Blocking a whole drive and then allowing one folder
  inside it does not work: the block wins, and the Allowed Folders entry has no effect there.
- **Gemini and Cursor** have a fixed Custom mode. Cursor ignores Allowed Folders. Gemini adds those folders to its workspace.
- **Auto-approve and Custom permissions do not confine the assistant.** Allowed Folders
  can reduce prompts in Claude's Auto-approve mode. In Custom permissions the list changes nothing. Shell commands can reach any path that
  Off Limits does not block.
- **Off Limits inspects tool requests; it is not an operating-system sandbox.** See
  [guards.md](guards.md#fixed-built-in-boundaries) for the limits, including the Cursor and
  Gemini upstream gaps described below. For material that must never reach a model provider,
  the honest answer is a separate machine, VM or user account.

On Windows, the Excluded Paths guard treats forward slashes and backslashes as equivalent,
including repeated separators. The Protected Folders guard does the same for direct file and
search paths. Excluded Paths checks the search root supplied to Grep and does not inspect the
folders that Grep may recurse into. It also does not track shell directory changes when
checking relative paths. The Gemini and Cursor shell hooks also lack reliable shell-family
information on Windows, so Protected Folders can misread PowerShell path operands.

An Off Limits drive such as `P:\` is matched only where a path can start, so a web address
(`http://...`) or an ordinary remote target (`host:/srv`) is not read as that drive. This is
a text match, not a parse of the command: text spelled exactly like a path on that drive
still blocks (`sed s:/old:/new:` when `S:\` is listed). If Off Limits refuses a call that
names no listed location, report it as a bug; `request_guard_override` cannot lift Off Limits.

> **Known gap, 2026-11-25 (Windows):** Excluded Paths does not recognize the Git Bash
> spelling of a listed drive (`/p/...` for `P:\`) or the WSL one (`/mnt/p/...`). This is a
> bug, not intended behavior. Never use it to reach a blocked path, and do not promise
> watertight blocking of a listed drive from shell commands until it is fixed.

## Claude and GLM Chats

The permission selector in the chat toolbar controls the current Claude or GLM chat. Both run through the Claude CLI permission profiles. New installs use Custom permissions by default; existing installs keep their saved default. Each chat can override it from the toolbar.

**GLM server web limitation:** Normal CLI tool calls retain Valo's Guards and tool
approval checks. Z.ai can also execute web tools on its servers without a client approval
round trip. A canary observed the client name `WebFetch` triggering server `webReader`.
Valo aliases its client web-tool names to avoid that observed trigger, but this is not a
guaranteed vendor disable. Detected server calls raise a degraded-protection log alarm without
interrupting chat; detection cannot undo an action already taken.

No server-web off control has been verified for Z.ai's Anthropic-compatible endpoint, so there
is no separate server-web switch in Tool Permissions. Do not describe the ordinary Web Fetch
or Web Search approval settings as controlling Z.ai's server execution. These canary observations
were checked on 2026-11-04; they do not establish behavior for every prompt or future bridge version.

| Mode | Claude mechanism | What you see |
| - | - | - |
| **Ask for everything** | `acceptEdits` plus Valo's wildcard **ask** hook | Every CLI tool action asks before it runs — except a file opened inside one of the user's Allowed Folders. |
| **Auto-approve in this project** | `acceptEdits` plus Valo's `--allowedTools` list | Common project, shell, web, and Valo tools run without asking. An unfamiliar or explicitly gated tool can still ask. |
| **Custom permissions** | `acceptEdits` plus a Valo-owned **allow** hook | Routine tool prompts are skipped. What still asks is what the user chose: the three layers below. |

**Allowed Folders (Settings → Protection → Protection → Folder access) work in two of the three modes.** A folder the user trusts is handed to Claude as `--add-dir`, and the "Ask for everything" hook reads the same list, so a file operation inside one of those folders runs without a card in either Auto-approve or Ask for everything. Under Custom permissions the list changes nothing, because that mode already allows it. With Off Limits on, a folder on both lists stays blocked in every mode.

Every mode starts Claude with `--permission-mode acceptEdits`, with one safety exception: if "Ask for everything" cannot arm its own ask hook, Valo drops to the CLI's stricter `default` rather than let the looser baseline decide for the user. Valo expresses the visible mode through its own per-process hooks and saved permission rules, so changing modes never disables the control-request channel used by permission cards.

**The mode controls routine prompting.** The user's explicit protections still apply in every mode.

> **Retired mode:** older chats saved under the former **Custom** mode still read and run as Auto-approve. That duplicate row was removed; today's **Custom permissions** replaces Full trust. The approval switches are independent of all modes.

### Protections that apply in every mode

Custom permissions turns off Claude's routine prompting. It does **not** turn off anything the user set by hand, tool by tool:

| Layer | Where the user sets it | Enforced by |
| - | - | - |
| **Valo Guards** | Settings → Protection → Protection | Valo, before the client tool runs |
| **Ask before AI uses this.** | **Passwords** — Each password's switch applies in every permission mode. Off by default, cards included | Valo's own process (`keyguard-approvals.ts`) — never reaches the CLI |
| **Ask before deleting** | **Passwords** — one switch for the whole vault, on by default | Same place, same way. Deleting a credential is permanent, so it is gated for every secret rather than one at a time |
| **Ask before AI uses this.** | **Tools → Tool Permissions** — one switch per configurable group | Claude: the CLI itself, via an `ask` rule in `.claude/settings.json`. Codex: Valo's own `valo-tool-permission` PreToolUse bridge, reading the same rule — see the Codex section |

Turning on a tool group's switch under **Ask before AI uses this.** in **Tools → Tool Permissions** prompts in every mode, including **Custom permissions**, while its approval bridge is active. Native explicit `ask` rules are evaluated even after a Valo hook returns allow.

The person can click **Pause** under **Pause safety checks** in [Protection settings](settings-protection.md) or choose **Continue without checks** in the **Broken safety checks are blocking** pop-up. Until Valo restarts, this pauses the hook-driven **Ask for everything** profile, the **Custom permissions** allow hook, Screen Control's hook-driven approval, and both Codex approval bridges. Valo retains its normal pre-approvals and adds no replacement prompts. Saved native Allow, Ask and Deny rules and Claude's native `acceptEdits` remain in force where the provider uses them. See [when each provider picks up the session pause](guard-providers.md#session-pause-across-providers).

For a claude.ai connector, **Ask before use** is beside the app in [Apps](tools.md#connect-an-app). It applies from the next message in each Claude chat in this project, including chats using **Custom permissions**. Turning it off restores the usual approval rules.

Tool groups start with their switches off, including Valo Index, Screen Control, Web Search, and Generate Video. The user can turn individual switches on in Tool Permissions. Existing saved
Ask/Allow rules are preserved when defaults change; a project already seeded with an Ask rule
can still ask until the user turns that switch off. This default does not change the per-password switches under **Ask before AI uses this.** in **Passwords**, the vault-wide **Ask before deleting** switch, Guards, or Off Limits.

So the Tool Permissions list is **visible and editable in all three modes** — the user never has to change mode to choose what still asks. If a user believes those switches require a particular mode, they have met the retired Custom row described above, or an older build whose panel hid the list; correct them.

Most normal reads, edits, searches, and commands therefore do not produce a card in Auto-approve mode. When the Claude CLI does request approval, Valo shows an inline **Permission Required** card in the chat with the tool, path when available, and optional details.

### Permission Card Buttons

| Button | What it does |
| - | - |
| **Deny** | Blocks this request. |
| **Allow** | Approves only this request. The same tool can ask again. |

Permission cards intentionally do not offer a remembered approval. Durable policy lives in two places instead: the permission mode (for routine prompting) and the per-group approval switches in Tools → Tool Permissions (for the specific tools that must always ask). The two are independent — a user can run Custom permissions *and* keep Send Mail on.

## Codex Chats — Current Behavior

Valo's own tool hook raises the same permission card people see in Claude. Codex's native approval requests follow a separate path. Valo starts the Codex app server with `approvalPolicy: "never"` and `sandbox: "danger-full-access"`; if Codex still sends a command or file approval request, Valo's fallback responder accepts it for the session so the turn cannot hang.

The Codex chat toolbar offers **Ask for everything** and **Custom permissions**. The Auto-approve default for new chats maps to **Custom permissions** in Codex. The toolbar shows the confirmed choice. After switching modes, wait for the toolbar to show the new name before sending a request that depends on it. Valo enforces Ask through its own permission bridge before supported local tool calls. In Ask for everything, every shell command asks, including a command that reads a file in an Allowed Folder. Direct Valo file reads and direct patch edits can skip that question when every named file is inside an Allowed Folder. In Custom permissions, shell commands run normally unless an existing rule intervenes. Off Limits checks tool requests in both modes. A hosted web search does not pass through the local tool hook. Input sent to an already-approved running terminal shares that command's approval.

If the hook cannot reach Valo or read the saved mode before an approval request is established, its fallback is the mode recorded when the Codex process started. After a live switch from Custom to Ask, that fallback can be older than the toolbar choice. Once a card is requested, losing the connection leaves the action unapproved. Chat can also continue with degraded protection if Codex cannot arm its hooks.

Gemini and Cursor both show a fixed **Custom** pill that opens Tool Permissions; neither offers Claude's mode selector.
Local shows no permission pill. See [Local tool permissions](#local-tool-permissions). Tinker, DeepSeek and Kimi chats use GLM's selector and behavior.

Supported routine calls run without an approval card unless the person's configured rules require
one. If Valo cannot interpret a call's exact inputs, it refuses with a supported alternative;
it does not invent an approval card to compensate for missing information.

- **Gemini:** mapped ACP permission requests pass through Valo's rules, Guards and Tool Permissions
  approval switches. Exact `read_file` calls outside
  the chat folders use the ordinary Read rules and approval switch, without an extra risk-based card.
  Native grep is refused because Valo cannot prove which search engine Gemini will use; use Valo
  Search or a guarded shell search. Native `read_many_files`, `invoke_agent` and `save_memory` are
  also refused with an alternative. **Upstream write limit:** Gemini's project-temp, global-memory,
  expanded-workspace and native `.gemini` exceptions can write without Valo admission when
  Gemini's own confirmation step errors. Valo detects missing admission after the fact and Stops
  the turn; it cannot undo a completed action. This is not a sandbox guarantee.
- **Cursor:** Valo checks hooked commands, reads, searches, writes/deletes, web fetches and MCP
  calls through Cursor hooks, including MCP calls in Cursor's allowlist. Failed hook installation
  produces a notice. **Upstream limit (Cursor 2026.10.01):** `pi_read`, `pi_write`, `pi_edit`,
  `pi_bash`, `pi_grep`, `pi_find` and `pi_ls` bypass those hooks. Pi writes/edits skip Guards and
  tool approval rules; Pi reads/searches/listings use Cursor's own ignore list. Pi bash still asks ACP permission
  and fails closed without a hook receipt. An unhooked completed edit exposed with an ACP diff
  triggers a notice and Stop after the fact; the change has already happened. Pi reads/searches/
  listings have no ACP conversion, so Valo cannot see, gate or stop them. Do not promise complete
  protection or detection.

Keyguard's secret gates remain Valo-owned. Coverage above is implemented, not built-app acceptance:
the parity receipts still require live Gemini/Cursor testing. A policy/Guard refusal on the native ACP
permission path is explained to the model on the next prompt, not in the current turn. Errors
returned by Valo's own MCP servers reach the model in the current tool result. Stop and
a permission card the person declined do not queue that note. Cursor hook refusals also carry
`agent_message`, whose delivery to the model is unproven.

### Gemini and Cursor questions and plans

Both use Valo's shared question and plan cards. Gemini's native `ask_user` is excluded;
instructions direct it to Valo's `request_user_input`. Gemini's native exit-plan and Cursor's
native questions/plans use the shared helpers. These are implemented but await live acceptance.
Cursor native questions preserve option IDs but disable **Other** because its ACP handler drops
freeform answers; unsupported question shapes return a reason rather than being truncated.
This limit does not change Valo's MCP question tool.
If an answer cannot reach the provider, the card closes as unavailable and a toast asks the
person to send it as a message; a closed card alone does not prove delivery.

**The Tools → Tool Permissions approval switches apply to Codex through Valo's hooks.** Claude reads the saved `ask` rule out of `.claude/settings.json` itself and raises its own card. Valo registers a PreToolUse bridge (`valo-tool-permission`) for every Codex session while Guards and hooks are active. Hook trust covers the bridge. If an approval request cannot reach the person, the tool does not run. The card the person answers is the ordinary permission card in both assistants.

Before this bridge existed, every approval switch except Screen Control was silently unenforced in Codex — the panel promised it applied in every mode, and in Codex nothing asked. Treat any report of "the switch did nothing in a Codex chat" as a live bug in this path, not as expected behavior.

**Screen Control keeps its own older bridge.** Its action tools consult Valo's main-process copy of the saved Screen Control approval setting before the MCP call reaches Ghost. Changing a project file alone cannot authorize live access. Claude keeps its native permission card when an exact ask rule is present and uses the boundary as a fail-closed fallback for missing or partial rules. Codex uses that boundary for every action because its provider approval policy is fixed to never. The Screen Control switch covers finding Windows and Mac apps, reading their controls, capturing a window and using controls or points. Browser reads, including window lists and screenshots, can still run immediately in Custom permissions. In Codex Ask for everything, the general bridge handles browser reads and the Screen Control bridge handles browser actions and all four desktop tools. Each operation gets one card.

Compatible enabled **PreToolUse** security guards run for both Claude and Codex; Claude-only workflow and PostToolUse helpers do not automatically gain Codex parity. If a Guard blocks an operation and the assistant requests an override, Valo shows a separate Guard Allow/Deny card. **Allow** gives that chat a 60-second exception for that guard; the guard stays enabled, and it does not create a provider permission for the tool. Secret Files stays on. The Off Limits switch controls Excluded Paths and Protected Folders together. All three refuse chat overrides.

## No Question or Plan Cards in Claude Chats

Valo's proxy removes Claude's CLI question tool (`AskUserQuestion`) and plan-mode tools (`EnterPlanMode`, `ExitPlanMode`) from every request. Together they cost about 2,700 tokens per message. A Claude assistant asks its questions in plain text and plans in an ordinary reply; work spanning sessions uses a harness (see harnesses.md, which also covers the removed to-do tools). No Claude chat can enter plan mode, so there is no plan-approval card. Question and plan cards in older chats still display as history.
