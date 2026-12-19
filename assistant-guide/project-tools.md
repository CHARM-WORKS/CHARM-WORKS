# Project tools and approval

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/project-tools?ref=gh)

Projects can declare MCP servers in `.mcp.json`. Valo lists them under **This project's tools**,
between connected tools and the provider's own. Projects without that file have no section.

**Valo does not start them until the user allows them.** Starting a server runs the repository's
chosen command when a chat opens, before a tool-use permission card could catch it.

So each row shows the exact command it would run, labelled **Runs:**, with two buttons beside
it — **Allow** and **No thanks**. One click, remembered for that project. Then open a new chat
in the project: opening a chat is what loads tools, so allowing on its own does not add them to
a conversation already in progress. Your existing conversations are kept either way.

**No thanks** is a real answer, not a delay. Saying no to a project you did not write is often
the right call, and once you have said it Valo stops offering that tool and stops mentioning it
in new chats. It will ask again only if the project changes what the tool runs.

Approval and scope:

- If the project later **changes** the server definition — a `git pull` that updates the file — the server
  goes back to waiting for you, whichever way you answered before. What you decided about is a
  specific command, not a name.
- Valo remembers execution decisions in the owner's Valo data folder. Moving a project while
  using that same data folder preserves the decision. A fresh data folder asks for approval.
- Once an allowed server appears in the main Tools list, its context arrow controls only this project's
  context. Its Show/Hide choice travels with the project folder, including to a fresh installation.
  The row moves under **Off** so it can always be shown again. This scope is the
  same in Claude, GLM, and Codex even though each provider applies it differently.

Servers that speak over the network (`http` or `sse`) work in Claude chats. Codex runs local
commands only, so a network server says so on its row rather than quietly missing from Codex
chats. You still make the decision once, for both.

Gemini and Cursor also receive approved project servers. Local-command (`stdio`) servers are
passed through; network (`http`/`sse`) servers are offered only when the agent advertises that
transport. Unknown support omits them with an explanation to the person and model. Approval is
not proof of runtime connection: ACP rows distinguish it from unavailable runtime status and
do not offer Claude's **Sign in** action.

### If nothing appears

If expected tools are missing, check `.mcp.json` for invalid JSON or unsupported entry shapes.
Valo may show a read error; it never offers a tool it cannot describe.

A row separates the user's Valo approval from what Claude actually reported at runtime:

| The row says | What it means |
| - | - |
| **Allowed** | Valo may offer this project server to new Claude chats. This is approval, not proof that the server started. |
| **Connected. Its tools are ready in this chat.** | Claude reported this server connected in the active chat. |
| **Needs you to sign in** | Claude reached the server, but the person's account on that service is not connected yet. |
| **Failed to start in a Claude chat for this project** | Claude reported a startup or connection failure. |
| **Allowed, but not started in a current Claude chat for this project** | Valo has no current Claude runtime receipt for it. A cached tool-catalog row is not treated as proof that it is running. |
| **Not used** | A tool you set up yourself already uses that name, so yours is the one that runs. |
| **Not allowed** | You said No thanks. The Allow button beside it changes your mind. |

For **Needs you to sign in**, see [Connector sign-in](connector-sign-in.md). If the person connected the app through their claude.ai account, use [Apps](tools.md#connect-an-app) instead. It has its own project switch, visibility controls and sign-in.
