# Starting context

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/starting-context?ref=gh)

Before the first message in a Claude or Codex chat, open **⋯** and tick **Starting context** to show the switch in the input box. Hiding the switch leaves the choice unchanged.

The switch shows the setup it turns on. Off always uses **Default** with all four sources. Turning it on again restores the previous setup, remembered locally per project and provider. The first alternate is **Fresh**. Open the arrow to choose and activate a setup.

- **Fresh** starts with minimal context and skips all four optional sources.
- **Valo only** includes just the Valo prompt.
- **My rules** includes Global VALO.md and Project VALO.md.
- **Customize** lets you choose each source. Press **Use** to apply the combination. Going back or closing the menu discards edits.

In Claude chats, the four checkboxes select what Claude receives. **Claude Code** includes Anthropic's instructions and built-in tool manuals, the Valo tools loaded up front, the codebase index and the model prompt. The other three boxes independently include the **Valo prompt**, **Global VALO.md** and **Project VALO.md**. Clearing Claude Code starts with a short Valo description, Bash, ToolSearch, Skill and Agent, so a Fresh chat can still send a background subagent to research. Every other tool a full chat has stays available by name. The agent list counts toward the Agents row.

In Codex chats, the first row is **Codex**. Clearing it replaces OpenAI's standard instructions with a short Valo prompt. Codex supplies its tool inventory separately. On a recognized native request Valo shortens the manuals; Fresh leaves nested signatures in the searchable live catalog instead of repeating them. Direct tools stay registered. See [Codex direct tool manuals](codex-direct-tools.md). Unknown formats keep their original manuals. The other three rows select the Valo prompt and the global and project VALO.md inputs. The global and project VALO.md rows show estimated token counts when available. The Valo prompt size stays blank because its content depends on the model. The Codex row size stays blank. A setup's starting total appears once a chat in this project has started with that same setup and Codex model.

All four start ticked in a project without a saved choice. Changing a chat's choice also sets the default for future chats using that provider in its project. Claude and Codex keep separate defaults, so a Codex default can be Fresh while Claude chats start with Default.

**Live keeps the chat's choice.** Starting [Live](live-mode.md) doesn't change the starting context. For a lighter start, the person can pick Fresh in a new chat before pressing Live.

**Chats an assistant opens ignore the saved default.** A mini chat or handoff opened with `open_new_chat` starts with Default: the Valo prompt and both VALO.md files. The opener can pass `startingContext: "fresh"` for work that needs no project rules. Leave it out for anything that edits code, commits, or must follow the person's rules. (2026-12-16: a Codex default left on Fresh made a day of assistant-opened minis start without the owner's rules.) Before the first message, the context dial shows the chosen setup's expected size with `~`, for Claude and Codex, or `?` when it has not been measured here. For Claude, the menu shows a total when the base and every selected row have a measured size. Customize previews the new total. An empty or missing file reads **none**. An unavailable Claude Code size is blank.

Why it exists: Microsoft's Freehand study found frontier models did as well or better with one shell
tool and \~200 descriptive words than with heavy agent harnesses, at about half the cost. Fresh is
also simply better for long conversations and thinking out loud, where tools are rarely needed.

## What still works in a Fresh Claude chat

With **Claude Code** cleared, the automatic reminder during long work tells Claude to keep going until the task is done, without asking it to narrate. It can still volunteer updates.

- **Claude Code's own tools** (Read, Edit, Write, Grep, WebFetch, WebSearch and the rest) are listed by
  name and load through ToolSearch (`select:WebFetch`). Only their names count toward the start.
- **Connected third-party tools** use the native Claude Code ToolSearch, including large servers.
- **Every Valo tool, by name.** They are not loaded up front; ToolSearch loads one when needed
  (`select:search`, `select:open_new_chat`, `select:read_chat`, `select:keyguard_run_command`). So a Fresh chat can
  still search the project index, open full mini chats, read past chats, preview files and use Keyguard.
- **Skills** the person keeps visible in the Skills panel.
- **Guards, Off Limits and Tool Permissions**, unchanged. Fresh removes instructions, not protection.
- **Billing** follows the Claude route the person configured (normally their subscription).
  Fresh never requires an API key.

## Rules

- **Chosen before the first message, then locked.** A model cannot un-read what it was given.
  To change it, open a new chat. The picker is disabled while a choice is saving. First Send gives the save up to 1.5 seconds to finish, then proceeds.
- If Valo cannot read a chat's choice, the chat gets a normal start and a warning goes to the logs
  (`[FreshStart]`). A Starting context problem never stops a chat.
- Known limit: changing the choice of an unused chat in a second Valo window may be missed by the
  first window's first message.
- The row is hidden for providers other than Claude and Codex.

Implementation and invariants: `docs/archive/harnesses/valo-fresh.md`.
