# Can I hide a tool and still make my AI ask before using it?

Yes. In Valo you can leave an occasional tool’s instructions out of everyday chats and still get the final say when it runs. Look for a tool with both on-demand loading and an approval switch.

Imagine you publish a newsletter every Friday. You want your assistant to spend Monday through Thursday thinking about the writing. You also want to see the final email before anything goes out.

## Start in the left sidebar

| What you want | Where to look | What changes |
| --- | --- | --- |
| Keep an occasional tool out of the starting context | **Tools → Tool Context** | A tool under **Loaded when needed** stays available by lookup. A tool marked **Off** is unavailable. |
| Review an action before it runs | **Tools → Tool Permissions** | Turn on **Ask before AI uses this** for the relevant action or group where offered. Check which calls the switch covers. |
| Keep a skill installed for later | **Skills** | Hide it from routine context. In Claude or Codex, mention the skill by name to bring its instructions back for that turn. |
| Shorten the list of specialists | **Agents** | Hide a custom agent from the everyday list on supported providers. |

For the newsletter, look for the permission that covers sending mail. Put the tool on demand if available, and keep approval for sending switched on. Ask for a draft first. When a request to send arrives, check the recipient and message before you allow it.

Changing what loads leaves approval choices in place. An assistant that knows how to send mail can still have to ask. A hidden tool can still be called.

## What about protections?

[Guards](https://getvalo.dev/guide/guards?ref=gh) can stop a risky command even when the provider would allow it. [Off Limits](https://getvalo.dev/guide/off-limits?ref=gh) is where you protect private folders. Hiding a tool alone won't make a folder private.

The controls vary across providers. Some built-in tools are listed for inspection only. Some changes take effect the next time the provider starts. Per-tool permissions are free. Choosing which tools, skills and agents load requires Pro.

## Three different ways to make room

- **Before the first message**, choose [Starting context](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md) for the chat.
- **For a particular capability**, change [what loads](https://getvalo.dev/guide/tools?ref=gh) or [which skills and agents appear](https://getvalo.dev/guide/skill-agent-visibility?ref=gh).
- **After a long stretch of work**, use [Context Trim](context-trim.md) to shorten finished exchanges.

[Read reports about permission fatigue](https://getvalo.dev/proof?ref=gh#permissions) · [Compare workspaces](https://getvalo.dev/compare?ref=gh) · [Check provider-specific permission controls](https://getvalo.dev/guide/permissions?ref=gh)

Adapted from [What Your AI Actually Sees in Valo](https://getvalo.dev/blog/tools-on-demand?ref=gh) and [Too Many MCP Tools?](https://getvalo.dev/blog/too-many-mcp-tools?ref=gh).

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
