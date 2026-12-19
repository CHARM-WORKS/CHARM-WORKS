# Tool loading and discovery

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/tool-loading?ref=gh)

Look for **Valo Screenshot** and **Valo Panels** in Tools → Tool Context. Their loading choices are separate. Existing chats that mention `/valo-automation` can use the same names. A tour can use the controls without owning their visibility. Show Preview and inline images stay pinned.

**Gemini and Cursor** receive their direct Valo tool definitions at ACP startup. With Pro and
an armed Valo tool door, the canonical skill policy omits proven skill-owned schemas, including
shown groups, as well as saved hidden groups. Foundational tools stay direct. If a server's
inventory cannot be proven, its otherwise-shown schemas stay direct; chat still starts. The resulting set is
fixed when the process starts. Valo supplies two lookup tools for omitted schemas:

- `valo_find_tool(query)` looks up a hidden Valo tool by name or purpose ("send email"). An
  exact name or a clear leader returns its input format; an empty query lists every reachable
  hidden name. When two hidden tools share a short name, compare their full names and input formats in the same reply. Use the full name of the intended tool.
- `valo_use_tool(tool, arguments)` runs a hidden Valo tool by exact name, with that tool's
  own fields inside `arguments`. Wrong fields run nothing and return the input format; an
  unknown name returns lookup results. On Gemini a wrong-field call is refused before any
  approval card; on Cursor an approval may come first, because Cursor's hook checks the call
  before Valo validates it.

Example: a skill says to run `keyguard_run_command`, and it is not in your list. Call
`valo_use_tool` with `{"tool": "keyguard_run_command", "arguments": {...that tool's fields...}}`;
`arguments` is an object, not a JSON string.

What you can do with them:

- **Reach:** hidden tools on Valo's own servers: the main Valo tools (Mail, Cross-Chat,
  Screen Control…), Keyguard, Dev Browser and Valo Index. A skill-owned tool's result names
  its skill as an optional guide. Reading that skill gives you instructions; it does not add
  the tool to your list, so you still call it through `valo_use_tool`. If a skill or your
  instructions name a Valo tool you cannot see, pass that exact name; use `valo_find_tool`
  only when you don't know the name or need its format. Full `mcp__server__tool` names and
  short names both work; Browser's screenshot needs `mcp__claudes-browser__screenshot`, since
  plain `screenshot` is Valo's own.
- **Not reach:** tools already in your list (call them directly), a project server the
  person turned off (only they can enable it in Tools → Tool Context → This project's tools; tell them, and
  do not route around it), custom or non-Valo servers, and the two lookup tools themselves.
- **Permission:** a `valo_use_tool` call is judged once, as the inner tool with its exact
  arguments. Deny and allow rules, Guards, Screen Control and tool approval cards name the real tool,
  never `valo_use_tool`, and the person is never asked twice. Pro limits apply to the inner
  tool as well. A denial by the person, a rule or a Guard ends that attempt: do not retry it
  or reach the tool another way.
- **Limits:** a call has 9.5 minutes for approval plus execution. A technical refusal that says
  the call *did not run* (wrong fields, timeout before it started) is safe to retry once fixed.
  A refusal that says it *started and may still be running* means check its status first (for
  Keyguard, `keyguard_list_running_commands`).
  "Could not reach these Valo servers" lists the server; retry once after 30 seconds, then
  tell the person.

**When they exist:** only in a chat whose own Valo tool check is armed: a trusted Gemini
folder with Valo's admin policy loaded and unrestricted Gemini MCP settings, or Cursor with
Valo's hooks installed and a valid Guard connection. With nothing hidden (or without Valo Pro,
which leaves saved hides dormant) the two tools are left out. Without an armed check, Valo does
not hide its own tools in that chat: hidden Valo groups stay loaded, so nothing becomes
unreachable. Project servers the person turned off stay off either way. Foundational tools are never hidden, so they never need the door.

In the chat, a lookup row reads **Valo Tools · find**, and a use row is named by the tool it
ran (for example **Valo Mail · send mail**); an unknown target reads **Valo Tools · use**.
New Codex threads use native discovery and real-name calls. Old threads can retain `valo_hidden`
schemas and history; these two lookup tools are Gemini/Cursor only.
Provider built-ins remain provider-owned and are not reachable through the door.

Claude keeps larger tool groups deferred so their full definitions do not fill the conversation context. The Claude CLI defers most of them itself and announces their names; its `ToolSearch` loads them by short name (`select:keyguard_use`) or keywords (`+keyguard run command`). Never guess a server prefix: Keyguard's registered names start `mcp__valo-keyguard__`, Screen Control's `mcp__valo__ghost_`. Valo shortens that announcement, and every tool it leaves out is counted in a closing note by skill, count and name prefix, so a name absent from the list is not missing. Valo's proxy may defer a few more tools itself (hidden built-ins such as ScheduleWakeup and Workflow). When ToolSearch is present, a closing note names them, and `select:<name>` loads them, though keyword search skips them. Where that single door is not available, for example in a chat that already used the regex search, the proxy adds Anthropic's `tool_search_tool_regex`, which sees only those few; a regex miss proves nothing about the rest. Invoking a skill gives its workflow; on Claude its tools still load through `ToolSearch`.

GLM, DeepSeek, Kimi and Tinker chats pass through the same proxy, but those providers ignore deferral and have no `ToolSearch`. There, a skill-owned tool is removed until its skill is invoked, and a hidden tool with no skill stays loaded, because search would have been its only way back. For example, `list_chats` and `ask_chat` are absent until the chat invokes `cross-chat` (or `orchestrator`, `handoff`, `chat-cleanup` or `assistant-trail`); invoking the skill brings them into the next request. Telling one of these chats to "use ToolSearch" sends it looking for a tool it does not have.

Codex builds its list of shown Valo tools from the selected thread's registered inventory, not the panel cache. Missing inventory or an unsupported request shape leaves chat working without the list. A configured server alone does not prove a callable tool. Skills provide workflow instructions, not proof that a schema is loaded.

**Valo Search is the exception to the skill door.** Search, Read Chat, Nerve Map, Wiring, and
Pressure Points need no skill invocation. Claude and GLM receive their full definitions;
Codex exposes them through its callable catalog with native schema deferral. They appear under
the skill and in Tools → Tool Context → **In context** as greyed, locked rows. This is Valo's
visibility policy, not proof that the MCP server started.

Tool names are provider-normalized. A Claude guide or skill may show `mcp__valo-keyguard__keyguard_prompt_add_secret`, while Codex can expose a differently normalized identifier. In Codex, search the callable catalog (including `ALL_TOOLS` inside `functions.exec` when available) by a descriptive capability such as “Keyguard securely add an existing secret” or “Valo Mail read inbox,” then call the exact registered name on its advertised surface. Do not search only for, or blindly invoke, the Claude spelling.
Use the generated `/hidden-tools` skill for a current inventory of hidden tools, skills and agents. A known skill can be invoked directly. New Codex processes receive custom agent roles, but Valo cannot guarantee that hidden roles remain available only by explicit invocation.

A resumed Codex thread can retain a legacy activation schema without authority to run it. Check native discovery and report the actual rejection if the tool remains unavailable. Skills cannot restore a safety omission or a disabled project server.

Cursor uses an after-MCP hook to recover result text and failure status missing from ACP, including `chat-image:` anchors. Text is limited to 64 KiB and raw image bytes are discarded. Live acceptance of the image path is pending.
