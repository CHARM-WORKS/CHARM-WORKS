# Connector sign-in

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/connector-sign-in?ref=gh)

For a claude.ai account app, start in [Apps](tools.md#connect-an-app). The steps below apply to a project server.

Under **Tools → Tool Context → This project's tools**, some network servers (for example an ads or analytics service) need the person to sign in to
their own account on that service. The row then says **Needs you to sign in** and shows a
**Sign in** button. It appears only in a Claude chat that is awake and reported that state.

1. **Sign in** sits under the row's line, beside the status it answers. It asks the active chat's
   own Claude process to start the service's sign-in. The row says **Starting sign-in...** (after
   10 seconds, **Still waiting for Claude**), then Valo opens the service's page in the person's
   default browser. No terminal opens.
2. The row says **Finish signing in on the page in your browser by** a clock time, **It will say
   Connected here when you're done**, with **Open page again** and **Copy link** for someone who
   signs in with a different browser. If the browser would not open, it says **Valo couldn't open
   your browser** and puts **Copy link** first, with **Try opening again** beside it. If copying
   fails, the button says **Couldn't copy** and the link appears on the row as text to select by
   hand.
3. The person approves on the service's page. The browser then returns to Claude, which saves the
   login and connects the server in that same chat. Its tools appear without a new chat. The row
   then says **Connected. Its tools are ready in this chat.**
4. Other open chats in the project that were waiting on the same server are asked to reconnect,
   so they pick up the login too. A chat that was asleep picks it up when it wakes.

The waiting state lives in Valo, not in the panel, so closing and reopening the Tools panel
mid-sign-in shows the same waiting line and the same button order. At the page's deadline the row
says **Checking whether you finished...** for about 15 seconds, with no Sign in, in case the
person came back in the last moment. Each way a sign-in can end has its own line:

| The row says | What happened | Next move |
| - | - | - |
| **Sign-in didn't finish. If you pressed Deny or Cancel on the page, that's why.** | The browser came back to Claude without a login. Valo keeps checking quietly until the deadline, and the row turns Connected if a slow login lands after all. | Sign in |
| **The sign-in page stopped waiting.** | Nobody came back within Claude's window (5 minutes, measured). The old page no longer works. Closing the page without answering ends this way too. | Sign in makes a fresh page |
| **Connecting took too long.** | The service needed no page, but the reconnect never finished. | Sign in |
| **Sign-in stopped because this chat's Claude restarted.** | The chat's Claude process was replaced, and its waiting return address went with it. | Sign in |
| **Sign-in stopped because this chat's Claude stopped. Send the chat any message, then press Sign in again.** | The chat's Claude process stopped (for example, it napped) and has not come back yet. | Wake the chat, then Sign in |
| **You're signed in, but the tool didn't start.** | The login is saved, but the server failed in this chat. There is no Sign in on this row. | Open a new chat in the project; no new sign-in needed |

Errors from pressing Sign in lead with the next move, for example **Press Sign in to try again.
Claude did not answer in time.**, **This tool changed since you allowed it. Check it and press
Allow again, then sign in.**, or **Switch to a chat in this project, then press Sign in.** A
reason Claude itself gave is quoted at the end in brackets.
Facts that help when explaining it:

- **The chat stays awake while it waits.** The return address lives inside the chat's Claude
  process, so Valo keeps that chat from napping until the sign-in ends.
- **"This chat is resting."** If the chat was napped before Sign in, sending it any message wakes
  it, and then Sign in works.
- **Pressing Sign in again while a page is waiting** is not offered; **Open page again** shows the
  same page. Two pages from separate starts both work (measured), so an older page left open in a
  tab is harmless.
- **Already signed in.** If the service needs no page, the row says **Already signed in.
  Connecting...** and then turns Connected.
- **Credentials.** Claude stores the login in Valo's Claude configuration home. Valo never reads,
  copies, or logs it, and never logs the sign-in link.
- **Codex** chats cannot reach network servers, so there is no Sign in there.

**What the assistant sees.** While a server needs sign-in, Claude gives the assistant an
`authenticate` tool for it, which returns a sign-in link to share. In Valo, the Sign in button in
**Tools → Tool Context → This project's tools** does the same flow with clearer feedback, so point the person
there first.

**`claude mcp list` says "Pending approval" under Valo. Ignore it.** That command reads Claude's
own approval list. Valo keeps its approvals separately and passes approved servers to each chat
directly, so the CLI command shows a server Valo approved as pending. The row in Tools and the
chat's own runtime status are the truth.
