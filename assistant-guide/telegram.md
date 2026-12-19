# Telegram

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/telegram?ref=gh)

[Connect a phone](#setup) · [Delivery problems](#incoming-message-delivery) · [Answer a card](#cards-on-the-phone) · [Set up threads](#threads-threaded-mode)

Telegram is another doorway into the active Valo chat. A person can message from a phone and the
assistant answers through the same conversation, regardless of which supported provider runs it.

## Incoming message delivery

After Valo resolves the destination, Telegram text, photos, supported files and transcribed voice use the
person's typed Send path described in [Mid-Stream Messaging](chat.md#mid-stream-messaging),
including the saved conversation. The desktop card and provider acceptance are separate
outcomes. A busy chat can handle the
message on a following turn; seeing its card does not prove the assistant has read it.

A Telegram photo album becomes one message with all its photos attached and its caption as
text: one desktop card. Valo briefly collects the album
parts before sending. Separate photo messages remain separate. If a part arrives after
collection has closed, Valo explains that the late attachments were excluded; it does not silently
send a second partial message. `/stop` also cancels an album still being collected or prepared.
For a mixed album, supported attachments travel together; a separate unsupported-format
notice names omitted parts. An album with no supported attachments gets that explanation
without starting an empty assistant turn.

Queued delivery can report that it is waiting for the chat to be ready; `/stop` cancels that
wait. Local-model replies are not mirrored to Telegram yet: the message is refused before
desktop drawing and model dispatch.

Any shared file (a document of any type, video, audio, GIF or round video note) comes
through as an attachment, using the same path as the composer, whatever its type or length.
The phone gets **Downloading your file…** as soon as Valo sees it. Videos arrive as plain
files the assistant can upload, attach to a form, move or convert, but not watch (see
[Attached videos](chat-media.md#attached-videos)). Only two things are refused,
with a notice saying why: `.env` credential files, and anything over 20 MB, which is
Telegram's own bot download limit, not a Valo setting. For a bigger file, the person copies it
to the PC another way (cable, cloud drive) or sends a shorter clip. Stickers, locations,
contacts and polls carry no file and get a notice naming what was left out. Captions stay
message text, including beside voice transcripts, and a caption still goes through when its
attachment is refused. Files are saved beside their destination chat for later use.

Media preparation preserves arrival order per destination, including an album followed by
text. `/stop` and `/clear` can cancel waiting preparation. A quick follow-up text is a separate
message; Telegram's split long-text pieces also stay separate. Edited messages are not subscribed
to. Forwarded input is marked as forwarded, naming the original sender when Telegram supplies it.

Incoming voice notes use a separate local speech worker from desktop dictation. The person
does not need to stop the desktop microphone to send a note. Telegram starts its worker on
demand, reuses it for consecutive notes, and releases it after one idle minute. Notes remain
queued in order; this separation does not eliminate Telegram connection or download delays.

If Valo stops during incoming-message preparation or while waiting to send it, restarting
does not send that message again. Valo tells the original phone/topic that the message was
interrupted and asks the person to resend it, replying to the original Telegram message
when possible. Completed commands, question answers and button
taps are also protected against replay. A storage problem can stop Telegram ingress; its
connection status reports the problem. Recovery notices are attempted once.

> **For the assistant:** Deliver setup one step at a time, including that step's
> `valo-chatview://` screenshot inline. Keep messages short and wait for the user's
> response before continuing.

For the Settings connection request, briefly explain that you can help create a bot or
connect one they already have, then ask which they need. Follow their choice one step at
a time. Invite a screenshot only when a step is unclear, with any bot token covered or
cropped out; the token belongs in Valo's secure field, never in the conversation.

## What You Need

- Telegram installed on your phone (or desktop)
- 2 minutes to set up a bot

That's it. No servers, no coding, nothing to host. The bot runs inside Valo on your machine.

## Setup

### Step 1 — Find BotFather

Open Telegram and search for **BotFather** — it's the official bot for creating bots. Look for the verified one with millions of users:

*In-app screenshot · BotFather profile*

### Step 2 — Create your bot

Tap **Start**, then tap **/newbot** (circled below):

*In-app screenshot · Start and newbot*

BotFather will ask you two things:

1. **A name** for your bot — this is just a display name, call it whatever you want
2. **A username** — must end in `bot` (like `MyValoBot`)

### Step 3 — Copy your token

After you pick a name, BotFather gives you an API token. This is the key you paste into Valo:

*In-app screenshot · Token and bot name*

Two things to do here:

1. **Copy the token** — that's the long string of characters. You'll paste this into Valo
2. **Click on your bot's name** — see where it says "your bot name" in the screenshot? That's a link. Click it. It opens your bot's chat — that's where you'll talk to the assistant from Telegram. Don't search for the bot, just click that link

### Step 4 — Paste it in Valo

1. Open **Settings** (gear icon below the input)
2. Go to the **On the Go** tab
3. Click **I already have a bot token…**
4. Paste your token, then click **Save**
5. Click **Connect**

The tab offers **Copy to assistant** to copy a short request, or **Send to assistant** to send
it immediately to the current regular chat while Settings stays open. Both requests name this
guide. **I already have a bot token…** skips straight to the secure token field.

After saving, the card says **Telegram is ready**. **Connect** starts receiving messages.

That's it. Open your bot on Telegram and say hi.

## How It Works

Explain routing in three steps:

1. **Type to the bot and it reaches the chat open on your computer.** That chat answers you on
   Telegram, and the same conversation shows in Valo on the desktop.
2. **Want another project or a fresh chat? Just ask.** Your assistant hands off to that project
   or chat, and the assistant there messages you on Telegram in its own thread.
3. **Use the intended chat's thread or reply directly to its message.** A linked thread
   takes priority. Elsewhere Valo checks which chat sent the message you replied to.
   Without a known sender, messages normally reach the chat open on the computer.

There is nothing to set up per chat or keep in sync.

- Works from anywhere: phone, tablet, Telegram desktop, even Telegram Web

## Tips

- **No chat open on the computer?** The bot says so rather than guessing where to send the message
- **Back at the computer? Just type there.** The first time the person sends a message from the desktop after talking from Telegram, in any chat or project (typed or dictated, with or without attachments), each Telegram conversation they used gets one silent line, **Continued on the computer.**, so it does not look broken on the phone. There is no time limit. Later desktop messages add nothing until Telegram is used again. After Valo restarts there is nothing to say. (Owner-tested on the phone only for a reply taken over in the same chat, 2026-11-02; the rest is built and unit-tested but not yet phone-tested.)
- **If a reply started from Telegram is still running** when they send that desktop message, that reply moves to the desktop, where the person can read all of it.
  - **What stops on the phone:** text, 🔧 tool lines, the Valo summary voice, approval and question cards for that reply (they appear on the desktop instead), and any notice if the reply later fails. This deliberately overrides the Spoken replies rule that a stopped reply notifies: the person is at the computer.
  - **What does not count:** Pause, approving on the desktop, and messages arriving from other chats, schedules or Telegram itself. Only the person's own Send: the input box, or a button that sends their prompt (such as **Send to assistant**).
  - **Also moves:** a Telegram message still waiting to join that same reply is answered on the desktop too.
  - **Afterwards:** the next message sent from Telegram gets its reply, voice included, on the phone as usual. A reply that had already finished keeps everything it already sent; if its Valo summary voice had not arrived yet, it is not sent, because the person is at the computer.
- **Retry a voice note without recording again.** If transcription fails, tell the person to forward the original voice message back to the same bot chat. The owner verified this Telegram action on 2026-10-31. “Try again” alone can sound like a request to repeat the recording; explicitly say the existing note can be reused. A retry is a new incoming message, so normal routing applies: use the intended thread or have the intended Valo chat open.
- **The bot explains itself.** Its opening screen shows the one-router summary, and the **Menu** button lists `/help` (the same summary), `/stop` (stop the current response), and `/clear` (start fresh)
- **Spoken replies (optional, off by default).** Switch on **Settings → Voice → Read aloud → Speak replies on Telegram**.
  - **What arrives:** reply text and 🔧 tool lines always arrive silently, as they stream (no notification sound, switch on or off). When a reply finishes, one voice message captioned **Valo summary** follows, replying to the person's own Telegram message in the same thread. It is the message that makes the phone notify, so the person can wait for it and just listen. Telegram shows "recording voice…" while it is made. Measured on the owner's PC (2026-11-02): about 5 s after a Claude reply finished.
  - **What it says:** a cheap model's rewrite of the finished reply: shorter, plain, with anything the person must know or decide first, and no paths or code. It runs on the chat's own provider: Haiku for Claude chats, Codex's small auxiliary model for Codex chats, GLM's helper for GLM chats. Gemini, Kimi and Cursor chats are not connected to it yet: with the switch on, each finished reply there gets a short note that makes the phone notify, saying spoken summaries are not available for that kind of chat yet. That is expected, not an error. The voice itself is made locally (Kokoro).
  - **When something fails, the phone still notifies:** no summary → a short note that the Valo summary did not work; the voice fails or would arrive more than 30 s late → the summary is sent as text instead; the turn stops before finishing → the usual "stopped before its reply" notice, now with sound. If several replies finish in one thread at once, only the newest is voiced.
  - With spoken replies on, `message_human` sends silent text, then tries to send a notifying **Valo summary** voice reply. With the switch off or no calling chat identity the text itself notifies. A failed summary does not undo a successful text. Never resend the text to repair the summary.
  - **Unchanged:** approval cards, questions and reminders notify as always. With the switch off, ordinary replies arrive silently and no voice is sent.
  - **For the assistant:** write replies as usual. Never add 💡 lines or a "voice section" for Telegram; the summary model handles it.
- **The assistant knows the message came from Telegram** — the transport is marked in the incoming context
- **The first chat that messages the bot is auto-approved.** No `/start` needed. But only that one — a second device or chat gets "Not authorized", and there's currently no UI to add another. If a user hits that, they're on a different Telegram account or chat than the one they set up with
- **You can disable it anytime** — click **Disconnect** in Settings → On the Go. Your bot stays, it just stops listening
- **Disconnect versus Remove token** — Disconnect stops listening but keeps the saved token. Remove token forgets it completely, so connecting again requires pasting it again
- **Lost your token?** — go back to BotFather, tap `/mybots`, select your bot, then tap "API Token"

## Cards on the phone

A card is anything waiting for the person: a permission request, a tool approval request, a Guard's
ask-first card, a Guard override request, a question, a plan approval, or a Keyguard
use/replace/delete approval. Nothing is desk-only (owner, 2026-11-23: "That's the entire point
of having access to my computer from Telegram").

- **Work started from Telegram:** its cards go to the phone at once, in the thread the person
  wrote from.
- **Work started at the computer:** if a card waits unanswered for the time set in
  **Settings → On the Go → When you're away → Send waiting requests to my phone after**, Valo
  sends it to the person's Telegram chat, in the asking chat's own thread (the same thread
  `message_human` uses; the main chat when Threaded Mode is off). Choices run from 1 minute
  to 2 hours, or **Never**. Default 15 minutes. It is meant for autonomous work: the person
  walked away and the assistant is stuck waiting.
- **One answer settles both screens.** The phone copy answers the same pending request as the
  desktop card. Answer either one and the other closes; the phone message is edited to show
  the outcome. A card answered or withdrawn before the wait ends is never sent.
- **Disconnected or set to Never:** nothing is sent, including for cards already waiting.
- **Guard override on the phone.** The message explains why the assistant is asking and
  whether it suspects a false alarm or is unsure the Guard applies. Tap the collapsed quote
  for the blocked command preview. The plain-text fallback shows it inline. **Allow** pauses
  this Guard for all matching actions in the requesting chat for 60 seconds from approval.
  The Protection switch stays on.
- **Password deletion on the phone** says it cannot be undone. The **Ask before deleting** switch in **Passwords** still decides whether a card appears at all.
- **Only the owner can tap the buttons.** In a private chat, only the person the bot is set up
  with. In a group, only its creator or administrators; other members get "Only the person who
  set up this bot can answer." Typed group messages are not restricted the same way yet, so
  recommend a private chat with the bot.
- **Questions:** a question has no buttons; the person answers by typing a reply.
  A typed reply to the question reaches the asking chat, threads or not: Valo remembers which
  chat sent each of its recent Telegram messages (the newest 1000, kept across restarts).
  A message that is not a reply to a Valo message goes to the chat open on the computer.
- **Changing the wait** applies to cards already waiting: a longer choice pushes them back,
  and **Never** or **Disconnect** stops them.
- Forwarded cards notify with sound, like other approvals.

## Threads (Threaded Mode)

**The recommended setup is two switches, both in BotFather's app:**

| Switch | Set it to | Why |
| - | - | - |
| Threaded Mode (Telegram calls threads "topics") | **ON** | A handoff assistant opens its own thread to message the person. Off = handoff messages cannot get a thread. |
| Stop users from creating topics | **ON** | Removes the "New Thread — Type any message to create a new thread" screen. Without it, every message the person sends makes a new junk thread. |

These are two different switches. Turning on the second one does NOT turn threads off —
assistants can still open threads; only the person stops making them.

### How to get there — walk the person through it, one step at a time

1. Open the **BotFather** chat in Telegram.
2. Tap the **blue "Open" button in the bottom-left corner**, next to the paperclip (square icon,
   where a normal chat shows "Menu"). This opens BotFather's app.
   - Alternative: send the person `https://t.me/botfather?startapp` as a raw link; tapping it in
     Telegram opens the same app.
3. Pick their bot.
4. Find the topics/threads settings and set the two switches above.

**Do not send people to `/mybots` → Bot Settings.** That is BotFather's old text menu;
neither switch is there. Point them at the blue **Open** button instead.

**Verified vs not verified (2026-09-24):** Telegram's Bot API changelog (9.4) confirms the
"prevent users from creating topics" setting exists and lives in the BotFather Mini App. The
exact labels and screen layout inside the Mini App were NOT seen by a Valo assistant. Never
invent menu names for steps 3–4: ask the person for a screenshot and guide only from what is on
it. Guessing here cost the owner an evening of dead-end instructions.

**Why this matters:** on iPhone, tapping a Menu command such as `/help` on the "New Thread"
screen strands the reply in a hidden thread named "/help" — an open Telegram iOS bug, not Valo.
The second switch removes that screen, so it avoids the bug too.

The explanation of how Valo works is pinned at the top of the chat, and `/help` repeats it.
The bot's description only appears on a chat that has never had a message, so the pin is what
people actually see.

### What each thread does

| Thread | Where your message goes |
| - | - |
| A thread linked to a Valo chat | The linked chat |
| A direct reply elsewhere to a message Valo can still match to its sender | The sending chat |
| Other messages in the main chat or an unlinked thread | Usually the chat open on the computer |

Old or conflicting thread records can prevent delivery. If a message did not get through,
open the intended chat in Valo before trying again. Never assume a new chat was created.

### Sending from Valo

- Valo creates no threads at connect. Usually omit `topic`. Messages, files and Telegram
  reminders try the calling chat's thread, named after the chat. If Valo cannot use or
  create that thread, it can send in the main chat. Naming a topic in `message_human`
  requires Valo to verify ownership before sending from a chat.
- If Telegram explicitly reports a missing thread, Valo can send in the main chat even
  for a named topic. A voice summary follows the text there. Check the tool reply for
  the destination. A Telegram receipt confirms acceptance, never that the person read it.
- If delivery is **unconfirmed**, do not send another copy. Check the main Telegram
  chat and the linked thread. If the sender is unclear, answer in the intended Valo chat.
  A lost response can follow a successful send. An unconfirmed reminder stays pending
  for the scheduler's next check, so do not create another reminder.
- Keep `message_human` short. Valo preserves internal line breaks and refuses text over
  4093 UTF-16 code units after trimming. For `send_file`, use an absolute path.

### Archiving a linked chat

**Warn before archiving.** In a private chat with the bot, Valo asks Telegram to delete
the linked topic and [all its messages](https://core.telegram.org/bots/api#deleteforumtopic).
Restoring the Valo chat preserves its Valo history but cannot recover deleted Telegram
messages. A later send can create a new topic. In a forum supergroup, Valo requests
close on archive and reopen on restore. Avoid promising either request succeeded.

When Valo opens a new thread, Telegram may briefly show an unread marker. Valo does not control
Telegram's notification state.
