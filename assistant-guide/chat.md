# Chat

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/chat?ref=gh)

[Failed reply](#provider-connection-guidance-after-a-failed-turn) · [Resume](#returning-to-a-chat) · [Delete a message](#message-delete) · [Slash commands](#slash-commands) · [Composer](#input-toolbar) · [Pause or stop](#pause-vs-stop) · [Steer a reply](#mid-stream-messaging) · [Activity](#activity-feed) · [Pop-ups](#pop-up-notices)

## Provider connection guidance after a failed turn

For an identified setup or sign-in problem, look for the ↻ notice in the conversation.
Its button opens **Settings → Model** on the failed provider's tab. It doesn't start
login or send anything. The manual steps depend on what failed:

- Claude: **Install Claude**, **Sign in to Claude**, **Reconnect Claude** for a lapsed
  sign-in, **Check Claude** for an authentication problem, or **Update Claude**.
  All six provider tabs are visible here, including after **Set up later in Settings**.
- Codex offers **Set up Codex** for installation, **Sign in** for confirmed sign-out,
  **Connect Codex** for uncertain sign-in status, or **Check Codex** for an API key.
  When Codex requires ChatGPT sign-in, **Open Codex settings** leads to the switch
  **Use the API key for Codex chats**. Turn it off to use sign-in.
- GLM: **Set up GLM** or **Check GLM** opens **GLM → Connection** for the Z.AI Coding Plan
  key. Passwords stores it. **Install Claude** opens Claude for the shared executable;
  GLM doesn't need a Claude account.
- **Set up DeepSeek**, **Set up Kimi** and **Set up Tinker** open [guided key setup](provider-connections.md#guided-key-setup). The last step restores the draft without sending.
- Gemini: **Set up Gemini** for installation or a missing key (it opens the guided setup, whose last step can put the failed message back), **Check Gemini** for a rejected key.
- Cursor: **Set up Cursor** leads to the cursor.com/cli link, not an installer.
  **Connect Cursor** or **Check Cursor** (API key) opens the sign-in controls.
- Local: **Set up Local** or **Check Local**. If Valo already knows Ollama or the model
  is missing, the composer explains the prerequisite before Send and keeps the draft.

For the latest failed plain-text message, **Use message again** fills this chat's empty
composer. Review it, then press **Send** once. It won't replace a draft or reattach files.
Only the latest failure or a live Codex sign-in notice offers actions. If Claude or Codex has since reconnected, the notice
changes to "Claude reconnected." or "Codex reconnected." and its buttons go away. To continue a failed chat on another cloud
provider, pick it in the **Model selector**, press **Use message again**, then **Send**; see
**Switching provider mid-chat** below. A Local chat can't switch: hover over the message, click
**Copy as Markdown**, start a new chat with the other provider, then paste and send. Changing the
default doesn't switch an existing conversation.

Codex can show **Sign in** while a turn is still live. Its app-server must confirm that
it requires sign-in and has no account. The notice disappears if the account connects or
the reply succeeds. A matching missing-bearer 401 asks Codex to stop that turn. Wait for
the turn to end before sending again. The original message stays in the chat.
If the turn fails with that 401 and Valo lacks account evidence, **Connect Codex** offers
a way to check. A network error, quota or 401 alone cannot establish sign-out.

## Returning to a chat

Chats can keep working while another project is visible. Returning to a retained SQLite
chat may refresh its page before autosave if its previous acknowledgement is unavailable.
Recovery replaces held rows only when exact-copy evidence permits it. Edited or unproved
rows keep the whole current transcript and its previous receipt. If a history check reaches
its limit, a brief notice says the chat is too long to check fully. Newer replies on disk
may stay out of view until a later successful load. Reopening can restore the same rows,
so do not promise that it will reveal a reply. The notice does not establish lost messages
or a missed assistant wake. Inspect the logs for the
exact owner and refusal; `history-copy-unproven` means the visible copy was retained, not
that it was newly saved. Do not bypass the refusal or promise unsaved edits survived restart.

## Message times

Messages with a recorded timestamp show a small local time. Hover or focus the time for
the full date, time and timezone. Unknown timestamps are omitted. Live interjections show
their arrival time; the live assistant shell gains its timestamp when the message completes.
After changing the OS timezone, reload the chat guest to refresh the displayed timezone.

## Message Delete

Messages have **Copy** but no trash button in any chat. To remove finished turns from the assistant's
memory while keeping them readable, use [Context Trim](trim-and-compact.md#trim-your-own-context).

## Slash Commands

Type `/` in the input to see the command menu.

Every command except `/restart` acts on **the chat it is typed in**. In a mini chat that is the mini, never its parent: `/compact` compacts the mini, `/model` changes the mini's model, `/cost` shows the mini's usage, `/clear` and `/stop` act on the mini, and `/new` is off: it shows "/new works in a main chat, not in a mini." and opens nothing. `/restart` restarts the whole app wherever it is typed.

| Command | What it does |
| - | - |
| `/cost` | **Claude chats only.** Token usage and cost breakdown (input, output, cache, USD) for this chat |
| `/compact` | Ask the active provider to summarize the conversation in place and free context space. Works in Claude, Codex, GLM, Kimi, Local, Gemini and Cursor chats; Kimi compacts like GLM. In Gemini and Cursor chats Valo asks the agent once, in a hidden request, for a summary, saves it on the chat, and the next message starts a fresh native session from that summary; the visible chat keeps every message and gains the compaction card. A tool call, Stop or missing summary leaves the chat as it was and says so. An idle Claude or Codex chat is woken automatically first. An idle Gemini or Cursor chat is started for the Compact with no message sent: if that takes more than half a second a "Starting the chat so it can compact…" toast shows, and a message typed meanwhile goes first (Compact then says to wait for the reply). The Stop button does not show during that start; Clear, Stop all, a Telegram `/stop`, archiving the chat or quitting Valo ends it. If the agent cannot start, Valo says "The assistant couldn’t start, so Compact didn’t run."; after a minute without starting, "The assistant took too long to start. Try again." A chat that has not answered a message yet, or whose next message already starts fresh after a trim, shows "Compact needs a message first. Send one, then compact." An idle GLM chat cannot be woken that way (only a Send starts it), so Valo shows "This chat is asleep. Send a message, then compact again." Any refusal shows a short toast; Compact never queues, so pressing it during a reply does nothing but say so |
| `/model` | **Claude chats only.** Switch the Claude model — takes a name (`/model opus-4-8`). Friendly spellings work (`opus5`, `4-8`, `Opus 4.8`, `latest`). **An unrecognised name leaves the model unchanged** and a short notice says so; `/model` with no name asks for one. In Codex, GLM, Gemini, Cursor, Kimi and Local chats, `/model` changes nothing and points to the chat's model menu instead |
| `/clear` | Start fresh in the chat it is typed in: the AI forgets the conversation, and every message stays on screen and on disk. In a mini chat that is the mini, never its parent. Clear adds one quiet centred line, "── Cleared · the AI doesn't remember anything above ──", unless the chat is empty or already ends with that line. The usage count and context bar start again from zero, and a reply stopped before the Clear is not quoted to the AI afterwards. Claude, Codex, GLM, Gemini, Cursor and Kimi chats start the next message with no memory of the cleared conversation. To delete a conversation, archive the chat, then delete it. If Clear cannot finish, nothing changes and a toast starting "Chat was not cleared:" says why — for example the chat's file was busy, the chat changed while Valo was clearing it, or Valo could not read or update its saved file — and suggests trying again in a moment. **Known gap:** a Local chat can still recall it, because Local rebuilds its memory from the saved chat, which keeps every message. |
| `/stop` | Stop the reply in the chat it is typed in, even mid-reply. In a mini chat that is the mini. |
| `clear_chat` tool | Queues the same context reset for its own chat: Valo waits for the actual turn to end, its final card save to commit, and a three-second settling pause. The tool result acknowledges queueing; the assistant should finish its response without claiming Clear has completed. Works in focused, mini, and background chats. A refusal leaves a saved system line in that exact chat, without starting another assistant turn. The chat and its schedules remain; a scheduled message due during the clear waits until it finishes. |
| `/new` | Start a new chat. Off in a mini chat |
| `/restart` | Restart the app |

If new-chat preparation or creation fails, Valo shows a 10-second notice: "Valo could not open the new chat. Please try again. If this continues, ask your assistant to check the Valo logs." Use `/valo-logs` to inspect the creation refusal; an empty project panel does not establish a provider login problem.

While the assistant is streaming, only `/stop` and your skills stay in the menu — the other six are hidden until the turn ends.

The **Context** button in the status bar offers **Trim**, **Handoff** and **Compact**. Local chats do not support Trim.
**Trim** opens the same skill you can use yourself when carrying finished work. See [Trim and Compact](trim-and-compact.md)
for what to summarize, what Valo keeps verbatim, and how the chat wakes. **Handoff** opens a fresh
chat with a briefing. **Compact** summarizes in place. Earlier messages stay readable.
The latest summary or Clear marks where the assistant's current memory begins. In Local
chats, an automatic summary also keeps recent messages.

The context ring restores its last measurement separately from the conversation. Opening a chat
never waits for that read. A missing or damaged measurement leaves the ring empty until the
provider measures again. Clear and ordinary provider replacement reset the saved measurement.
Trim keeps the old number dimmed until a measurement captured after the trim replaces it;
Codex and ACP trim successors carry that dimmed number under the new identity. Measurements
captured before the trim cannot make it current. Claude and GLM resume the same native session: their first post-trim measurement clears the dim. ACP records the superseded native identity in context.json even when no usage has been measured. Samples from that identity are refused, including after restart and after the successor's first measurement clears the dim. The fence remains until Clear or a provider change; a later ACP trim replaces it with the new predecessor.
Live updates remain immediate; saved context
measurements coalesce after a five-second quiet gap and flush at turn end.

## Input Toolbar

By default, no optional controls are pinned. Open **More** (⋯) beside the model picker. Check **Show in the input box** on the right of a row to pin that control, or clear it to unpin it. The control stays available in More either way. Valo saves the choices in the app's settings (`composerPins` in `Valo System/settings.json`) and uses them across chats and projects after restart. When space runs short, pinned tools fold first, then effort, then permissions. They return when space allows.

**Left side:**

- **More** includes **Attach file**, **ValoLink**, **Terminal**, **Schedule**, **Emoji**, **Effort** and **Permissions** where supported. Claude and Codex chats also let you pin [Starting context](starting-context.md). A dot indicates ValoLink activity.
- **Branch** appears in More for a Git folder. Its checkbox puts the current branch beside the context gauge below the composer. Hover over the label to read the full branch name.
- **Schedule** (clock icon) — see this chat's schedules, **Delete** one, use **Pause schedules for this chat** / **Resume schedules for this chat**, or create one with the quick form at the bottom: type what the assistant should do, choose **Once, in** / **Every** (a number plus min, hours or days) or **Daily at** a time, then press the round ▶ button (or Ctrl+Enter). The schedule belongs to this chat and its prompt arrives here as a scheduled message. The assistant can also create and change schedules. This control is separate from pausing the current reply.
- **Emoji picker** (smiley icon) — insert emoji

**Center:**

- **Permission control** — Claude chats offer Ask for everything, Auto-approve in this project, or Custom permissions. Codex chats offer Ask for everything or Custom permissions. Gemini and Cursor chats show a fixed **Custom** pill that opens Protection. Their enforcement differs; see [permissions.md](permissions.md) for coverage and provider limits
- **Model selector** — pick the engine for this chat: Claude, Codex, GLM, Tinker, DeepSeek, Kimi, Gemini, Cursor, or a Local model. The menu shows a column of named AI providers with their logos on the left and the selected provider's models on the right. Only the selected provider's logo is coloured. A provider whose last connection check said it isn't connected (GLM, Tinker, DeepSeek, Kimi, Gemini, Cursor) is left out of the column; Claude, Codex, Local and the chat's own provider always stay. Local groups models by what they can do. See [Local model changes](#local-model-changes). Claude lists the current models — Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 — and keeps the older Fable 5.1, Fable 5, Opus 5.5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Opus 4.5, Sonnet 5.5, Sonnet 5 and Haiku 4.5 behind one **Older models ›** row whose side menu opens on hover or click (Right arrow or Enter from the keyboard). When the chat uses an older model, that row shows a check and the model's name. A chat started on the older unversioned "Haiku" keeps it; that choice follows the installed Claude CLI and runs Haiku 5.5 from CLI 2.1.293. Codex lists 6.3 Astra, 6.2 Sol and 6.1 Terra first. 6.2 Astra, 6 Astra, 6.1 Sol, 6 Sol, 6 Luna, 5.6 Sol, 5.6 Terra, 5.6 Luna and 5.5 remain selectable in the Older models submenu. These are OpenAI's GPT models, named without the "GPT-" prefix the way Claude's show "Opus 5.6" rather than "Claude Opus 5.6". Cursor and Gemini lists use the provider's own names from the person's account. **Auto** stays first; Cursor marks it **Default**. An explicit Gemini model wins, followed by the saved new-chat default and then the newest Flash-Lite in the live catalog. The picker marks the configured default **Default**. Gemini lists Hydrogen, Neon, Carbon and Argon before **Flash Lite → Flash → Pro**, newest versions first within each tier; future versions join by family, and unrecognized families go last. Cursor groups its approximate capability ranking from lighter to stronger families, newest versions first within each family, with unknown models last. Both keep recognized older models behind **Older models ›** (`src/shared/acp-model-order.ts`); each section keeps the same ordering rule. Neither adds a quota footer or per-model info icon; free-key estimates live in [Gemini settings](gemini.md). Cursor's long list has a search field that also finds older models. **Older never means unavailable** by itself. Every Gemini row is selectable. Gemini 3.x Pro, Neon, Carbon and Argon carry a **Paid API only** label. Existing Gemini chats keep their saved model, including Auto; legacy chats with no saved model keep implicit Auto and can still send. New chats without a model choice or saved default resolve and save the newest Flash-Lite at first send from the catalog returned by their session startup. If that catalog has no Flash-Lite, Send still proceeds with the agent’s current model rather than inventing an id or blocking conversation. Codex offers its bundled models even before sign-in. Send offers installation or sign-in when needed. A chat whose own provider isn't connected shows a **Connect** button there that opens its Settings page; other unconnected providers are connected from Settings. **Thinking depth or reasoning effort is the separate control beside this one.** For Cursor it lists **Default** plus the chosen model's own effort values from Cursor's catalog; a model without any (Auto included) shows no control unless a saved value needs a way back to Default. Picking another model resets it to Default. A saved value the model stops offering leaves Cursor's current effort in use, with a notice once per process/value (`cursor-effort.ts`). Gemini shows no effort control: Gemini CLI 0.64 offers none over ACP. Once the chat has started, the model and effort can still be changed between turns; for the provider see the next item
- **Switching provider mid-chat** — a started chat can switch between any of the cloud providers (Claude, Codex, GLM, Tinker, DeepSeek, Kimi, Gemini and Cursor): pick the other logo in the **Model selector** between turns, then send. The new provider must be connected; if it isn't, Send offers to connect it as for any chat. No message is added for the switch. The next Send starts the new provider with the model its picker shows, and gives it the chat's history ahead of the typed message, opened by one short line, "Switched to Claude." (or whichever provider it now is). The history starts at the latest Clear. It holds the conversation text, compaction summaries, and earlier tool results written out as plain text; trimmed turns stay out, and very long histories leave out the oldest turns first. On a started chat only the Local logo fades, can't be clicked, and says **Open a new chat to switch provider.** on hover: Local stays Local, because switching would send its on-machine history to a cloud provider, and a cloud chat can't move to Local either. Gemini and Cursor size the history to the window they report and drop the oldest turns first when it doesn't fit. Switching away from Cursor or Gemini resets that chat's Cursor/Gemini model choice to Auto. All provider logos are disabled while a reply is running; once it finishes or **Stop** ends it, switching works. If the history can't be handed over, the AI doesn't get the message, the chat stays on the new provider, and it shows why: "This chat's history couldn't be read." or "This chat changed while Codex was catching up." (or whichever provider it now is). **Try again** sends the message again; it isn't offered for a message with attachments or while the composer holds text. **Report to the Valo team** opens a mini chat on the previous provider, which prepares a Valo Mail report for the person to review before it is sent. Switching back also works. Mini chats switch the same way, from the model name in the mini's header; that changes only the mini. Switching back means picking the original logo again. The earlier provider's own session is never reopened: each switch, including a switch back, starts that provider fresh from the chat's history, and the old session files stay on disk.

**Right side (a column, mic above send):**

- **Voice mic** — dictate via Valo Voice. Runs on your machine, writes as you speak, no cloud. In Claude chats on Windows, the small mark on it starts [Live mode](live-mode.md)
- **Send / Pause / Stop** — sends the message, pauses the assistant safely, or hard-stops the response

**Terminal** opens the terminal in the right panel.

### Local model changes

In a regular Local chat, each row shows the installed model’s name, memory and context size.
Thin lines separate the groups. Hover over a model or focus it with the arrow keys to see
its tools, what the memory figure measures and the exact Ollama tag. A dash means there’s
no estimate. **More information** opens Local settings.

Models that can work with files, run commands in Terminal and open Preview come first.
Gemma 4 12B also supports personal skills. Qwen 3 8B can find, read and edit project files.

Qwen 3.5 4B (`qwen3.5:4b-q4_K_M`) reads one named file per message. Start with
“Read” and the path from the project folder. Try “Read shop/hours.md. When do we close?”
For paths with spaces, use quotes, as in `Read "pickup list.txt". How many orders are there?`
If the answer is near the end, try “Read shop/hours.md to the end. When do we close?”
Check the chat for a successful read before relying on the answer. You can ask a follow-up
about what it read or name a different file in your next message.

**Chat only** works with text you provide. Qwen 3.5 2B
(`qwen3.5:2b-q4_K_M`) answers directly. Try pasting a short note and asking
a follow-up. Untested tags, including `qwen3.5:4b`, also stay in Chat only.
See [tools by model](tools.md) for the exact tags.

**Choose 4K+ for file edits** in a tooltip means the estimated window is small. A 2K model can save a change
and run out of room to check it. For editing, suggest a model with at least 4K of context.
Reopen the picker after a hardware scan to see the new estimates. With regular RAM, the
estimate can differ from the context used for a message.

Qwen and chat-only Local mini chats omit the automatic parent label. Small models can
mistake the parent's name for their own. Valo still tracks the parent and returns the result.
Gemma 4 12B with skills and cloud chats keep the label.

Regular Local chats and mini chats can change models between turns. The composer picker or
mini-chat header changes only that chat; **Settings → Model → Local** sets the default for new
chats. Selection is disabled during a reply or manual compaction.

On the next Send, before dispatch, Valo fits model-visible history to the selected model's context window,
summarizing older turns if needed while preserving the newest request verbatim. The visible
conversation stays intact; this preparation adds no compaction marker. If fitting fails, the
original history and input remain, the request is not dispatched, and Valo shows an error.
Shorten an oversized request or choose a model with more context, then send again.

When a Local model needs space between tool calls, Valo shows a summary of older work
beside the tool results. After restart, Valo restores recent requests and saved tool results
from the conversation. Unfinished calls stay unconfirmed. Valo never reruns them on reopen.

Local `/compact` also uses the currently selected model's window and refuses while a reply or
another compaction is running ("Local assistant is already working"). Tool availability follows
the selected model's verified profile on the next message; see [Local skill support](skill-agent-authoring.md).

Configure quota behavior for subscription chats under **Settings > Model > Defaults > Usage defaults**. See [Model defaults](settings-model.md).

For attachments, clickable paths, previews, diagrams and memes, see [Files, pictures and diagrams in chat](chat-media.md).

## Pause vs Stop

When the assistant is working, Stop appears for every provider. Pause also appears for
Claude, Codex, GLM, and Local:

| Button | Color | What it does |
| - | - | - |
| **Pause** | Amber | Asks the assistant to finish its current operation, acknowledge the pause, and wait for your next message. |
| **Stop** | Red | Ends the active turn immediately. Visible output stays frozen and readable; saving it is a bounded attempt, not a guarantee. |

Use **Pause** for a graceful stopping point; use **Stop** when the turn must end now. Pause relies
on the assistant responding to a message. Stop does not wait for its cooperation.
Gemini and Cursor show no Pause because they cannot take a message mid-reply.
For every provider, the next human Send (including skill/agent sends) carries the final
frozen assistant fragment followed by `[the user pressed stop]` as historical assistant
context; Gemini and Cursor, which drop the stopped exchange, also get the stopped request
quoted beside it. This uses the final visible fragment, not an exact click-time pixel capture.
An empty fragment carries only the marker. It does not replay tools or pending followups.
Another chat's `stop_chat` is the same Stop: it keeps the fragment the same way, and only the
parent's notice says an assistant stopped it. An `ask_chat` that arrives after the Stop was
saved carries the fragment too. Other automatic turns (scheduled, notifications, Telegram,
ValoLink) cannot prove they came after the Stop and leave it for a later qualifying send;
do not promise universal next-turn recovery or durability after an unsuccessful save and app exit.

If you start typing while the assistant is working, Send appears in place of Pause where available. Provider delivery timing
differs as below. Stop stays visible as a fallback.

## Mid-Stream Messaging

Messages can arrive while the assistant is still working. Their cards appear at the arrival
point in the live output, even if that splits an assistant sentence. Drawing the card does
not mean the provider has accepted it or that saving has finished.

When a typed or Telegram message joins Claude’s running reply, the proxy labels it
`[Mid-turn message]` and adds “No need for a full reply now. A quick
acknowledgement is enough; answer fully at the end of the turn.” Automatic deliveries identify Valo and their source.
Memory notes arrive as the note itself. This wording is added to Claude’s outgoing
model request. The chat card still shows the message as it arrived.

Provider handling can differ: Codex can steer an active turn; Claude can take buffered input
at the next turn boundary. Gemini and Cursor queue second Sends, busy Telegram,
Cross-Chat and schedule messages for the next ACP prompt: they cannot take input mid-prompt.
A typed message waits for the reply to end; its card is still drawn where it arrived.
Several waiting messages may be batched into one prompt; rows count as sent only on dispatch.
Stop discards waiting messages and marks their rows failed; a process exit between prompts
does too. A crash can leave a saved queued row looking sent, so its presence does not prove
delivery. A busy arrival whose admission finishes just after a normal reply
ends can still pass to the next turn, keeping its original card and position. Later arrivals
wait behind an admission still in progress. Stop, cancellation, or a changed chat owner can
prevent dispatch; this is not a promise to replay every visible card after interruption.

Every message uses the person's typed Send path for provider delivery and saving. That includes
Cross-Chat, completion notices, schedules, Telegram text/photos/voice, ValoLink, usage warnings,
Memory cards and Progress reminders (`src/main/sdk/deliver-message.ts`). A hidden notification
uses that path too; its display-only flag keeps its row off screen, including after reload.
Placement, provider acceptance and saving are separate outcomes; do not report one as proof of
another.

Evidence scope (2026-10-12): the reported built-app witness on `5fb4dbbfc` received 15/15
Cross-Chat busy-stress messages in a Claude parent, in order without duplicates. The separate
7/7 typed spam witness was on build `5b2aa811a`. These witnesses did not test Telegram,
ValoLink, busy schedules, a Codex parent, bare-ID routing, Stop, or archive that day, and do
not certify restart recovery.

## Read Aloud (💡 In plain terms)

A finished assistant paragraph that starts with **💡 In plain terms:** gets a small round
play button at its start. Pressing it speaks only the words after that label, so the user can
play the summary to a live stream or a room instead of reading it out. The button appears once
the reply finishes, never while it is still being written, and not in agent prompts.

- **Voice and speed:** a local Kokoro voice, set in **Settings → Voice → Read aloud**:
  **Choose a voice** (15 voices: four **Top picks**, then **More voices**; default Nicole) and **Speed** (1×, 1.1×, 1.25×, 1.5×, 2×). Neither the button
  nor the settings need Telegram. The same page has **Speak replies on Telegram**, which uses
  the same voice (see telegram.md). Speed applies only to Valo's own playback; Telegram voice
  messages stay at normal speed because the phone has its own speed control.
- **Ready before the press:** half a second after a summary appears at the bottom of any open
  chat, Valo starts making its voice in the background. Making a whole summary takes about 5–7
  seconds, so a press right after a reply lands can still wait briefly. Speaking starts on the
  first sentence while the rest are still being made: about 1–4 seconds for a summary that was
  not prepared, depending on how long its first sentence is. Only the newest summary in each
  chat is prepared, one at a time across chats. The last dozen voices are kept, so replaying is
  instant.
- **First use** downloads the voice model (about 305 MB). Fenrir, Onyx, Puck and Fable
  share a second model (about 335 MB), downloaded the first time any of them is used. Background preparation never starts
  that download — only pressing play or a voice sample does. The button spins while a voice is
  being made; everything runs on the computer.
- **One voice at a time.** Pressing another summary — or a voice sample in Settings — replaces
  whatever is speaking. Press a speaking button again to stop it.
- **Streamer Mode** redactions apply: the voice speaks the redacted text, never the hidden value.
- Emoji are skipped and very long summaries are cut at a sentence (about 1,500 characters).
- A failure shows a short orange message beside the button. Playback uses the computer's
  default audio output.

## Activity Feed

Every tool operation the assistant performs — reading files, running commands, editing code — appears inline in the chat as a collapsible activity block. Click any block to expand its full output in the right panel.

A finished edit, a newly created file, or a commit shows green **+N** and red **−M** for the lines added and removed. Commits use git's own summary. A collapsed group of edits shows their total. Missing edit counts stay blank when the old content or exact replacement count is unavailable.

File reads through `Read` and Valo's `read_file` show **read / total ln**, e.g. **20 / 200 ln**. Both numbers remain visible for a full read; an unchanged native Read receipt shows **0 / 200 ln**. A **?** means that count is unknown, including older saved reads. The first number counts file lines returned by this invocation, excluding the paged reader's header and continuation instructions. The second is the file's line count measured on disk. It is not a token count or a measure of context retained after compaction. Other tools show **N ln out** for returned text; arbitrary shell output does not establish a whole-file size. A known skill-file length is labeled **N ln file**, separately from the tool's launch reply.

Rows prioritize the action, short filename, and counts. A skill row names the skill it loaded (e.g. **Used Skill  valo-browser**). Valo's own tools read as the feature the person knows — **Used Valo Search**, **Used Nerve Map**, **Used Keyguard  use github token** — with the specific tool in grey when the feature has several (**Used Cross-Chat  list chats**). Other MCP servers read as their server name plus the tool. Hover for the full available path or command and readable tool label. File rows offer **Copy file path** on hover or keyboard focus; edits and writes also retain **Copy file contents**. Opening technical details still shows the operation's input and output.

Hidden-tool use steps name the actual tool, including in older saved chats. Consecutive calls to different tools do not merge merely because they used the same door. Lookup and loading steps remain visible as **Valo Tools · find** and **Valo Tools · load**. If the target is not yet available or cannot be identified, its label is **Tool**.

## Pop-up notices

Notices the person acts on or closes, such as Guard approval,
updates, downloads, reminders and the vault unlock, appear at the bottom, just right of the chat.
With the right panel open they sit in its bottom-left corner. With it closed they sit in the
space right of the chat's text, just above the message box; in a narrow window that space is
inside the chat. They stack when several are open. They stay in place until the person
answers or closes them, even when they switch chats, open a mini chat in the right panel, or
choose **Go to chat**. A short message without buttons, such as "File path copied", is
different: it appears briefly over the chat and goes away by itself.

## ValoLink

See [valolink.md](valolink.md) for pairing, automatic reconnection, Unlink, statuses, and `ask_link`.

Most keyboard shortcuts (send, stop, new chat, find, terminal…) are configurable in Settings → Shortcuts. A few are not — Shift+Enter for a new line and Ctrl+S in the editor are fixed. See [shortcuts.md](shortcuts.md).

## Continuing Gemini and Cursor chats

On restart, Valo tries the saved native session when the provider supports continuation. If it
is missing, or a move/copy requires a fresh session, Valo seeds a replacement from that exact
chat's retained conversation and useful tool history. The visible history remains intact;
historical tool calls are quoted, not run again. Clear and saved context trims still apply.
The seed is bounded to leave room for the provider's prompt and reply, so a long saved chat does
not imply that every old turn reaches the model. A copy gets a separate native session.

A Gemini or Cursor reply can remain silent while the model is working. As long as the exact
request and provider connection remain live, elapsed silence alone does not cancel or replay
it. **Stop** still ends the turn; actual process or connection failures follow normal recovery.
Queued messages wait for the current reply. Do not resend a message merely because no text has
appeared yet.

## Claude background helpers

When Claude launches a background helper, look above the typing box in the chat that launched it. The agent pill shows its description and elapsed time even while tool activity is quiet or unavailable. A failed launch clears the live indicator. See [Workspace](workspace.md) for chat and project status indicators.
