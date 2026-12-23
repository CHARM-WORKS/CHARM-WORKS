# Tools

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/tools?ref=gh)

[Connect an app](#connect-an-app) · [Find tools by provider](#provider-tool-lists) · [Set tool visibility](#in-context-loaded-when-needed-off)

An AI assistant starts with its provider's core tools for files, commands, search, and code work. Valo can also connect tools for the project map, browser, automation, logs, messaging, and more.

Tool visibility and permission are separate. Visibility decides whether a tool is kept out of the assistant's usual working set. Permission decides whether an available tool can run without asking. See [permissions.md](permissions.md) for the second part.

- For a missing tool or provider-specific lookup, see [Tool loading and discovery](tool-loading.md).
- For **Allow**, **No thanks**, or a missing project server, see [Project tools and approval](project-tools.md).
- For **Needs you to sign in** or an expired sign-in page, see [Connector sign-in](connector-sign-in.md).

For work in the person's browser on Windows, see [Screen Control](screen-control.md).

**Valo Settings Control** is available to everyone. See [Settings](settings-navigation.md#valo-settings-control) for page navigation, theme and project watermark controls.

**Show.** Use `show_preview` for a file beside the chat and `show_image` for a picture in the conversation. To show Valo itself, find `screenshot`, choose the smallest useful region and pass the returned path to `show_image`. The chat keeps its own picture after old captures expire. Working on your own? Capture freely. Talking with the person and something's unclear? Ask before you capture.

**App control.** Find `get_layout_info`, `set_layout` and `set_panel_view` for the workspace. Use `settings_control` for the Settings drawer. The old `/valo-automation` invocation forwards to these tools. Window frame recording is turned off.

## The Tools Panel

Open the left sidebar using the toggle below the input. **Tools → Tool Permissions** controls approvals.
**Tools → Tool Context** controls which tools the assistant sees. Changing visibility leaves
[permissions](permissions.md) in place. The panel follows the active parent chat even when a mini
has focus. Cloud chats can list **Valo Tools** alongside **Anthropic tools**, **OpenAI tools**,
**Gemini tools** or **Cursor tools**. Local shows one searchable list for the selected model.

### Connect an app

Open **Apps** in the right panel or choose **Connect an app** in Tool Context. The search covers connected apps, hidden claude.ai apps and setup requests in one list. The setup catalog is available across providers. **About Claude account apps** describes the separate Claude subscription feature.

If Shopify or another claude.ai connector works in Claude Code but is missing in Valo, check **Apps** in a regular Claude subscription chat in the affected project. Projects share the Claude login. Each project controls which apps Claude can use and when it must ask.

1. Turn on **Use Claude account apps in this project**. The switch is off by default. Changes apply on the next message in each Claude chat in this project and leave a running reply alone. If the operating system’s secure storage is unavailable, the switch stays on only until Valo closes.
2. If **Sign in** appears by the switch, sign in to the same Claude account to grant app access. The person pastes the code into Valo’s sign-in screen. Never ask them to put it in chat.
3. Send a message and check the **claude.ai** rows. **Connected** means the current chat’s Claude process reported a connection. **Sign in on claude.ai** on a row opens the connector page. **Manage on claude.ai** opens the same page to add or reconnect an app. Choose **Refresh** after making changes there. An empty list or failed check does not prove the account has no apps.
4. **Hide** excludes one app from the project’s Claude chats. **Show** restores it. Both leave its account connection intact. **Ask before use** requires approval even with **Custom permissions**. Turning it off leaves the chat’s usual permissions in force. Hide and Ask choices move with the project. On a new machine, turn on account access there to apply them.

If the app is still missing, search for it in **Apps**. Choose **Show** on a **Hidden** row. If the panel says **Still waiting for Claude**, choose **Refresh**. A **Copy** row offers a setup request. Check the **claude.ai** row for connection status.

Account apps require a current Claude Code and a claude.ai subscription. An API key or a different provider cannot supply them. To keep unapproved project commands from starting, Claude skips automatic project startup settings in this mode. Valo supplies its tool rules, approved project servers, and Project Skills and Project Agents under the `project:` prefix. When a project restriction cannot carry over safely, the chat keeps its normal settings and account apps stay off. Leave those protections in place.

For other reported connections, expand the row to check its source. Valo shows approved remote project connections whose definitions match the chat’s report, plus servers named like catalogue entries. A name match alone cannot verify the provider. **Disable for new chats in this project** returns a matching approved remote entry to pending. Existing chats may retain access. Reopen Apps to check after an error.

Choose **Copy** on a setup row and paste the request into chat. It includes the vendor’s official setup page. Open that page and report back before installing or changing anything. Browsing and copying leave connections unchanged.

For Codex, Valo currently loads approved project MCP servers that run as local commands. The native Codex client also supports remote MCP, but Valo’s project integration currently filters out remote servers. Check the vendor guide against the current chat’s supported setup and keep access project-scoped.

### Provider tool lists

- **Valo Tools** includes Valo tools and custom MCP connections that work on their own. Skill-owned tools normally appear under their skill in the **Skills** panel instead. Foundational tools appear in both places so the user can inspect the assistant's basic workspace.
- **Anthropic tools** are the ones Claude ships with — files, shell, and web tools. Their context arrows affect Claude chats only.
- **OpenAI tools** lists 25 observed built-ins from Codex 0.166.0. The count says **25 listed** or shows search matches rather than claiming live availability. Model, mode and version can change the set. Once saved choices arrive, 14 tools nested inside `functions.exec` have arrows. The 11 direct controls, including `functions.exec`, `functions.wait` and agent controls, stay read-only. Connected MCP tools appear separately under **Valo Tools**.
- **Gemini tools** lists the 26 main-registry names from CLI 0.64.0. Hiding a native tool saves an independent `gemini:<name>` choice, then the next process's Valo-owned admin policy excludes its schema. Showing it removes that exclusion. This uses Gemini's unconditional-deny catalog filtering, not the request proxy; Valo never rewrites `~/.gemini` settings. Existing native settings, extensions, and machine policies still apply. Without Pro, saved hides are dormant. If Valo's admin policy cannot load or machine policies replace it, the existing notice reports degraded checks and native hides cannot be guaranteed.
- **Cursor tools** lists eight [publicly documented tool names](https://cursor.com/docs/sdk/typescript#restrict-the-toolset): `read`, `grep`, `glob`, `ls`, `edit`, `task`, `webSearch`, and `shell`. This is a partial catalog, with inspect-only rows. Cursor's normal CLI exclusion flags are not consumed by its ACP path. The installed 2026.10.01-e373342 bundle has 69 protocol variants, but those are not model-tool declarations and do not become rows. Its `pi_read`, `pi_bash`, `pi_edit`, `pi_write`, `pi_grep`, `pi_find`, and `pi_ls` variants remain a limit: ACP has no Pi presentation/input/output cases, and Pi tools skip Cursor hooks.

Gemini and Cursor counts describe known catalogs, not a measurement of every enabled schema in a particular model/session. Gemini's plan/tracker tools are conditional, and Cursor's backend selects its native toolbox. With Valo's policy loaded, Gemini native `ask_user` stays under **Off** without a restore action because ACP cannot carry its answers; use Valo's question tool. Other shown native rows sit under **In context**, and applied Gemini hides sit under **Off**. Groups and counts follow the running process's exclusion snapshot; arrow controls save the next chat's choice. If this process could not load that policy, saved hides stay **In context** with the existing **kept loaded** badge, and the chat notice states that native hiding failed. Before a process reports its state, saved hides use the existing drawer. Provider built-ins never load through a skill or `valo_use_tool`.

Switching providers keeps both section slots in place. Only the provider-owned slot changes; switching back to Claude restores its cached rows, open and closed groups, search matches, and disclosure state. Shared rows can move between context sections. Switching providers replaces the provider-native rows; switching back restores them.

In Codex, the arrows save which nested tools appear **In context** in the next chat with **Codex** checked in [Starting context](starting-context.md). With Pro, the three goal tools, three MCP resource tools and UTC clock start under **Loaded when needed**. **Fresh** already leaves all nested signatures out. Supported requests omit hidden signatures and their headings while retaining usage and safety rules. Unrecognized formats or a direct connection without Valo's request processing can keep the original list.

To use a hidden tool once, search `ALL_TOOLS` inside `functions.exec`, read the current description and call `await tools[name](args)` with the exact returned name. For example, `get_goal` may appear as `goals__get_goal`. Hiding changes neither registration nor permissions. If Codex does not offer the tool, showing its row cannot install it.

In **Full Claude**, nine built-in groups start **In context** when the CLI offers them: Bash,
Read, Write, Edit, Agent, Skill, Background Tasks, PowerShell, and ToolSearch. Other built-ins
start **Loaded when needed** and remain searchable. Existing choices are kept. The up arrow can
keep an optional tool in context when Claude supplies its definition. When Claude supplies only
its name, the row explains that it still works through search and has no loading switch.
Claude manages ToolSearch's reserved placeholder and StructuredOutput itself. Fresh has its
own four-tool starting set: Bash, ToolSearch, Skill, and Agent.

The Anthropic section remembers this project's advertised CLI inventory, rather than showing an
exact tool list for the current request. Its row counts and badges describe that inventory.
Subagents, different CLI versions and permission rules can expose different subsets. A remembered
WaitForMcpServers or lowercase `web_search` row does not prove that tool reached the current
chat. **Background Tasks** groups `TaskOutput` and `TaskStop`; a request may carry only TaskStop.
The section's info dot explains this distinction. Compare an exact chat's proxy capture when
diagnosing context cost; retain recovery rows rather than deleting them after a partial request.

`tool_search_tool_regex` is proxy-injected search infrastructure, not a Claude built-in CLI tool.
It has no independent hide row: deferred tools need it to be discoverable. Valo injects it only
when the request contains deferred tools, and does not count it as a CLI catalog row.

Hiding is about attention: a shorter everyday toolbox keeps the assistant focused on what the user actually reaches for. Most section explanations are behind the standard info dot; the OpenAI reference-list limit and unavailable-inventory notes stay visible. The Valo Tools info dot describes the three groups for the active parent chat's provider. Tool Context is the way back for every row here.

### Discord

Valo starts no Discord server and has no Discord tools. In the Valo project, release posts go through `/release-valo-win`, which sends one `curl` request through Keyguard with the bot token injected. The old `/discord` skill is archived.

### In context, Loaded when needed, Off

Every optional Claude built-in stays searchable when hidden and moves to **Loaded when needed**.
This includes file and shell tools, web tools and agent utilities. The CLI question and plan-mode
tools have no row: the proxy removes them from every Claude request (see permissions.md). A skill
listing a built-in does not hide it. Adding a named row does not change the default switches.
Glob appears as **Find Files**, Grep as **Search Text**, and the agent utilities as **List Agents**,
**Send Message**, and **Report Findings**. `WaitForMcpServers` is **Wait for Tool Servers**;
PowerShell has its own row. **Web Search** (`WebSearch`) and **Web Search (server)**
(`web_search`) are distinct callable tools with separate choices.

Standalone Valo file tools appear as **Read File**, **Read Lines**, and **Arrange Lines**.
**Clear Chat** clears the transcript after the response while preserving the chat card and schedules.
`cancel_reminder` belongs to **Reminders (for you)**. In Skills, `set_contact_tags` belongs to
**Valo Mail** and `stop_chat` belongs to **Cross-Chat**, with `/orchestrator` as its declared
workflow. The Codex question-card tool has an **Ask Human** row.

In Claude, Codex, GLM, Gemini and Cursor chats, Valo Tools group their rows by
the saved choice and that provider's loading policy. On Codex, the panel updates immediately;
the naming list changes in the next chat. The labels mean:

- **In context** — the tool is selected for routine context. On Codex this shows the saved choice to include its name and purpose; changes reach the next chat, and schemas remain deferred.
- **Loaded when needed** — the definition stays out until the assistant looks the tool up, or
  until the skill that owns it is opened. On Gemini and Cursor, opening a skill loads nothing;
  the assistant reaches the tool through `valo_use_tool`.
- **Off** — the tool is removed; only the up arrow in this panel brings it back.

An arrow move lands a row the way it does in Skills: its new group opens, and the row and the group
header glow. A hidden row goes first in the group it drops into; a shown row, or a hidden one
that stays **In context** (GLM without search, Gemini and Cursor until the next chat), keeps its
usual place in the list (see [skill visibility](skill-agent-visibility.md)).

| Row | Claude | GLM | Codex | Gemini / Cursor |
| - | - | - | - | - |
| Shown, ordinary | In context | In context | In context for Valo tools; third-party schemas stay Loaded when needed | In context |
| A large third-party server (badge "large") | Loaded when needed | In context | Loaded when needed | In context |
| A server the user connected, or a built-in Claude keeps by name (badge "name only", Claude chats only) | Loaded when needed | In context | as the rows above | In context |
| Shown tool owned by a skill (badge `/skill-name`, Pro) | Loaded when needed | Loaded when needed | Loaded when needed | Loaded when needed when the running process omitted it; otherwise In context |
| Hidden, no skill door (Message Human, Reminders, Cron, Notebook…) | Loaded when needed | In context, badge "hidden" | Loaded when needed | Valo tools: Loaded when needed, or In context with badge "kept loaded" if this chat cannot look tools up. Gemini native tools: Off. Cursor native tools: inspect-only |
| Hidden custom server | Off | Off | Loaded when needed | Off |
| Hidden project-owned server | Off | Off | Off | Off |

On Gemini and Cursor, **Loaded when needed** means the hidden Valo tool is out of the chat's
startup toolbox and reachable through `valo_use_tool`; this covers proven skill-owned schemas
from shown groups and hidden groups such as Keyguard and Browser too. The running process's
omission receipt decides placement, not current skill files or saved choices. A failed
inventory leaves that server's shown schemas **In context**. **Kept loaded** means this chat's process runs without
lookup, so Valo left the tool in its toolbox to keep it reachable. Before the chat's process
is running, the panel cannot know which applies: it shows the saved choices, with hidden rows
under **Loaded when needed** and project servers you turned off under **Off**, and its info dot says availability is checked when the
chat starts. The section reflects the running process, whose hidden set was fixed at start;
a hide made since then reaches the next chat.

**Loaded when needed** is one label for three mechanisms. In Claude, the tool is in context by
name only and the assistant looks it up with Tool Search, or the owning skill loads it. Claude's
own CLI already keeps most connected tools that way; Valo asks it to send the foundational tools
and the user's shown Valo tools in full, and defers the rest itself. A server the user connected
themselves, and a few Claude built-ins such as web fetch, therefore sit under **Loaded when
needed** with the badge "name only" even though the user never hid them. Nothing is wrong with
such a row and it still works; the badge only says what is in context. Valo does not force those
servers to load in full (owner decision, 2026-11-23: it keeps context lean). In Codex, Codex itself defers every connected
tool's definition and leaves Valo tools available through native discovery and real-name calls. In GLM, which cannot defer, the tool is
removed until its skill is invoked.

GLM cannot search for tools, so hiding a tool with no skill there would delete it. It stays in
context with a "hidden" badge instead. Codex loads connected schemas on demand, while shown
Valo tools can be named routinely; hidden project servers remain Off, while hidden Valo groups stay discoverable. Without Valo Pro, saved hides are paused: rows stay where an unhidden row
would sit and carry a "hide paused" badge. The header count shows how many rows are in context
out of the total.

Use the down arrow on a tool row to hide it, and the up arrow to show it in context again. The
down arrow's tooltip explains the provider's effect and timing. On Codex it stops routine naming
in the next chat; the row moves immediately to reflect the saved choice. The shared tooltip says "Changes reach your next chat." These use the same arrow controls as Skills; tools have no archive. For
connected and standalone rows that Valo manages, the saved context choice applies across chats.
It does not cancel a tool call that is already running.

Foundational Valo tools are Valo Search, Read Chat, Index, Valo Terminal, Nerve Map, Wiring, Pressure Points, Show Preview and Delete Files. They sit inside **In context**, after the rows the user can move, as greyed rows with a locked arrow: the user can see them but not put them away, so the panel shows everything the assistant sees. Local shows only the foundations available to that model, after the movable rows. On Claude their full definitions ride every request. For Codex, available means callable through its catalog; the provider may still defer the full schema from routine prompt tokens, while the tool's exact name and purpose are included in the same per-turn list as shown tools.

**Guard Override is an ordinary row, not a foundational tool.** It starts under **Loaded when needed** on new installs and once on upgrade, so asking to override a Guard takes a deliberate lookup of `request_guard_override`, the name every Guard block message gives. The user may move it to **In context**; that choice is kept. Without Pro the default hide is paused and the tool stays loaded.

Local shows the tools tested for the exact model. Qwen 3.5 4B (`qwen3.5:4b-q4_K_M`)
can read one named project file per message, including more pages of the same file.
The shorter `qwen3.5:4b` tag stays chat only.
Qwen 3 8B (`qwen3:8b`) can find, read and edit files.
Qwen 3.5 9B (`qwen3.5:9b`) can also run [short checks](terminal.md#short-checks-with-local-qwen-35-9b)
and show a saved project file in Preview when asked. Valo can leave either tool
out if it can’t connect or if its instructions would crowd out the conversation.
The chat says why and checks again on the next message. For a space limit, try
a shorter request or a fresh chat. Gemma 4 12B (`gemma4:12b-it-qat`) also has
Valo Search, line tools and skills. Chat-only models show an explanation in place of tools.
Search includes locked tools and opens **Loaded when needed** for hidden matches.
The info button explains when changes apply. Other chats using the same model in the same project
share these choices. Chats outside projects have their own set per model. See
[Local tool permissions](permissions.md#local-tool-permissions) for the separate approval switches.
Hiding requires Pro. Restoring stays available. A visibility change takes effect on the next
message. It leaves a running tool loop alone. Asking for a hidden tool by its name or display alias adds a bounded
owner-send hint and restores its eligible definition for that message only. This cannot grant an
untested model tools or bypass permissions, Guards, or file boundaries. Personal workflows stay
in Skills; bundled workflows still await dependency support and verification.

Behind the panel groups, hiding has two forms, and they are not interchangeable. `/hidden-tools`
uses these names:

- **Hidden — searchable** — standalone tools stay out of routine context but remain discoverable by name. This is also the honest Codex behavior for a standalone custom group, which has no skill door. On GLM, DeepSeek, Kimi and Tinker, which have no tool search at all, these rows stay loaded instead: search is their only door, so hiding them there would delete them rather than tuck them away. Tool Context is still the way to remove one.
- **In the drawer** — a managed skill-backed group uses its skill door in Claude and GLM. Codex keeps these tools in native discovery; read the skill for workflow guidance. Claude can also fully drawer a standalone custom group until it is shown again in Tool Context, while Codex leaves that standalone group searchable so it never loses its only door.

The generated `/hidden-tools` skill identifies which door applies to every hidden entry.

Codex defers MCP schemas natively. For shown Valo tools, Valo adds a compact list of exact callable names, product labels and purposes to supported outgoing requests. **In context** shows the saved choice to include the tool's name and purpose. The running process keeps its existing list; changes reach the next chat. Full schemas still load on demand. The panel shows the saved choice immediately, including in an unstarted chat: shown ordinary Valo rows are **In context**, while hidden and skill-owned rows are **Loaded when needed**. Delivery logs are diagnostics, not a condition for moving rows. The arrow uses the same saved choice as Claude; its effect on model context starts in the next chat. Hidden tools remain callable through native discovery, with unchanged permissions. Third-party tools and skill-owned tools are excluded, except that available foundation tools are always included regardless of skill ownership or saved hides.

Hiding a Valo-managed tool group applies to Claude, Codex, and GLM chats, and to Gemini and
Cursor chats as described above. In new Codex threads, hidden Valo groups and skill-declared tools remain in native discovery. Read the relevant skill for its workflow, find the registered name in `ALL_TOOLS`, and call it on `tools`. Older Codex versions may expose native Tool Search instead. Codex already defers the schemas, so hiding a group adds no further schema saving.

Codex native tool access does not depend on the old namespace capability probe. Project servers the user hid remain Off while Context Management is active, and safety omissions remain denied.

**Open New Chat** has its own hideable Tools row and starts visible even when a skill lists it. For the skills themselves, see [Skills and agents](skills-and-agents.md).
