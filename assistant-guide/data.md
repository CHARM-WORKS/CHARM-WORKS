# Data & Storage

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/data?ref=gh)

[What travels](#one-folder-holds-everything) · [Chat storage](#your-chats-are-yours) · [Save status](#reply-save-status) · [Choose a folder](#custom-storage-location) · [Find a chat](#open-archived-or-deleted) · [Back up](#backups)

## One folder holds everything

**The user's data lives in one portable folder**, with the exceptions below.

The user picks where it goes and what it is called — **Settings → Workspace → Data
folder**. Inside it: every project and every chat, app settings and window state, drafts,
scheduled prompts, the encrypted vault, the Valo Mail identity and mailbox, reminders, custom
skills, agents, hooks and guards, global instructions, memes, recordings, and backups. Copy that
folder to another computer, point Valo at it, and the person resumes where they stopped — same
projects, same conversations, same preferences.

At the root, `Valo Mail/` holds the mailbox (`.mail/` before 2026-09-24), and
`Global Skills/` and `Global Agents/` hold personal workflows. `Valo System/`
holds app state, including `generated-skills/`, migration cursors in `migrations/`,
and layout v4's former root files such as `.machine-id`, `.setup-step`,
`vault-remember.enc`, and trial evidence. Provider folders such as `.claude/`
and `.agents/` may contain delivery copies; author Valo workflows in the global
rooms above or in a project's `Project Skills/` and `Project Agents/` (inside
`.valo/` before 2026-09-28; Valo moves them on launch).

Two layers, nested:

- **Project layer** — whatever belongs to one project lives inside that project's folder: its
  chats, its `.valo/codebase-index.json` and `.valo/nerve-map.json`, its own skills and agents,
  its `VALO.md`. Its open chat tabs, their order, the last active chat, the custom project tab
  label, and explicit Map settings also belong to this layer. Move the project folder alone
  and its working context goes with it. A disconnected drive needs to return before Valo
  can transfer choices from an older installation's settings into that folder.
- **User layer** — the data folder holds those projects plus everything that spans them.

**Say what does not travel rather than promising a perfect clone.** The list is short:

- **License and machine identity** (`license.json`, `Valo System/.machine-id`) are bound to the
  install. The user activates on the new machine.
- **Provider sign-in** regenerates by logging in to Claude, Codex or Cursor again. Gemini uses
  its API key from the portable vault instead; the vault still needs its password.
- **Caches, logs, WAL, and the search database** are machine-local and rebuild themselves. Nothing
  of the user's is in them.
- **Codex native transcripts** normally remain in `~/.codex/sessions`, outside the folder.
  Valo also keeps project-owned mirrors at `.valo/codex-transcripts/<threadId>.jsonl` and
  readable chat cards. Those project copies travel; the native login home is not relocated.
  Unfiled chats use `projects/_unfiled/codex-transcripts` beside their cards. Ordinary
  lookup uses the proven project or unfiled copy, then the native Codex store. The old
  `projects/_codex-transcripts` room is unused; retained files there require explicit recovery.
  When Codex explicitly reports the requested native thread unavailable, Valo can
  continue from the matching saved chat card in a fresh native thread. Historical
  actions remain context; previously withdrawn messages are not automatically resent.
- **Cursor native chats** still live under `%USERPROFILE%\.cursor` on Windows, outside the
  Valo data folder and outside its encrypted workspace. Valo's readable project chat card
  travels separately. This remaining storage gap must not be described as full encryption
  or full portability of Cursor's native files.
- **The vault needs its password** — it is locked by that password, not by the machine, so it opens
  anywhere the person can type it.

For the mechanics of changing the location in place, read [data-migration.md](data-migration.md).

## Your Chats Are Yours

Valo stores saved conversations locally on your machine. They survive restarts, reboots and reinstalls when you keep the same data folder.

Ninety-day retention preserves user/assistant prose, message identity, Clear/Stop rows
and words sent mid-turn. It removes thinking, tool activity/results and image payloads
from turns older than ninety days. Newer turns keep their full payloads.

- **SQLite chats** (almost every chat): any chat qualifies, whether open, archived or
  scheduled, unless it has a draft or a pending delivery, or is a Favorite. A turn (a
  question plus everything up to the next question) is slimmed only when all of it is older
  than ninety days; a turn with any undated part is kept whole. The pass needs ten minutes
  without input. Other chats running, schedules, shells and terminals don't block it. A chat
  that is streaming, sending or saving at that moment is skipped and retried a minute later.
  Switching retention off stops a running pass before its next slice. An open chat reloads its history
  afterwards. Provider files of these chats are kept.
- **Old-format (inline) cards**: these need an archived chat whose every recorded time is
  older than ninety days, with no draft, pending delivery, schedule or unfinished
  interjection, and not a Favorite. That pass also retires proven provider copies, so it
  waits for the whole machine to be quiet. Unknown dates, unknown history and live chat families are kept.

### Favorite chats

The **Chat ▾** menu offers **Favorite** when the card can hold a star. **Copy conversation** copies messages from the current context, including the latest summary when available. Clear starts that context without a summary. In a fresh chat, **More copies → With thoughts and actions** copies the whole conversation with recorded thinking and tool activity.

After compaction or Clear, the top line shows the recorded history. Under **More copies**, **All messages** copies messages from the start. **With thoughts and actions** opens a choice between the latest context and **From the start**. The recent option says **Since compaction** or **Since Clear** when the latest boundary is known. Older pages are read as needed without scrolling.

When Local summarizes between tool calls, **Recent work** includes the latest summary, the
request Valo was answering and the messages that follow. Choose **With thoughts and actions**
to include the tool results from that exchange.

Favorite is a star the user sets by hand on a chat they cherish. A starred chat shows a filled
star on its Chat button and a small star after its name in the Chats list. Clicking Favorite again
removes it. It is stored on the chat's own card (`favorite: true`), so it travels with the project.
Assistants see it too: `list_chats` marks such chats `FAVORITE (user-starred)`. A pass that looks
for past decisions should start there.

Valo keeps a favorite whole: ninety-day retention never slims its thinking, tools or images,
on either path. Starring a chat while a pass is running stops it before the next slice.

Each SQLite pass logs one `[NinetyDay] sqlite-run` line with chats and rows slimmed, bytes
freed, busy and failed counts, and why it stopped.

**Settings → Workspace → Trim older chats after 90 days** controls both passes.
Fresh installs start on. An upgrade with no saved choice shows a one-time notice and
waits seven days from its first display. **Choose in Settings** opens the switch.
Explicit choices survive updates. A malformed control stays inactive. The single
portable record is `Valo System/ninety-day-retention.json`. Trimmed details cannot be restored.
The switch is checked each minute. Both passes require ten minutes of system idle.
The archived JSON pass also requires no active chat/provider/background work. An admitted failed or refused
or interrupted attempt backs off for an hour. A clean fifty-card cap allows another
bounded pass after roughly one to two minutes, with a fresh census and the same
idle checks; a clean completed census backs off for a day. Each pass remains limited
to fifty candidates and five minutes. Restart or
observing the disabled switch resets these in-memory delays. An already admitted
asynchronous deletion can finish after disabling or renewed activity. Legacy WAL
evidence is kept and excludes owning chats and native-session aliases; unresolved
native ownership can conservatively skip all candidates.
As of 2026-11-03, the faster capped-pass continuation is source-verified in
`d8d0542ce` but still awaits a build and owner testing. The built version observed
at 18:26Z still reserves an hour after capped passes; its completed-census delay is
already a day. Do not infer installed cadence from source verification.
Read `[NinetyDay]` logs for deferrals, skipped reasons and actual counts/bytes.

Cleanup yields to ordinary chat activity and verifies the retained card before retiring
its single recovery original. Provider-file cleanup only targets owned Claude transcript/tool-result files
and project Codex mirrors; native Codex storage, credentials, external/shared image
files and unclassified stores stay untouched. Never delete provider folders manually.

### Reply save status

Visible incoming messages appear when sent; seeing words is not itself confirmation that they have
been saved. During an unfinished reply, Valo can save the incoming message and its surrounding
reply together in their exact order through the same conversation path as typed Send. Saved
conversation survives interruption without resending anything to the provider.

A status saying a reply is **not yet confirmed saved** or **hasn't been saved** means its words
are still being kept in this window. Keep it open; do not suggest a restart as recovery for
those unsaved words. A **saved, but this view has not safely updated yet** status is different:
the disk copy exists while Valo preserves the current view until it can safely replace the
matching portion. Older-history loading can report the same pending view update. These notices
do not block ordinary sending and do not authorize a resend. An older retained row with no exact
saved position stays unresolved rather than being placed by guesswork.

**A reply couldn't be restored** or **A chat change couldn't be restored** means Valo
kept a copy but couldn't put it back into the named chat automatically after closing.
**Open folder** shows the copy in the chat folder's `.save-recovery/` directory. Keep
the file intact. Opening the folder doesn't restore the change or resend a message.

## Custom Storage Location

Workspace shows the running process's resolved data root, including the full default
path. If a saved folder change awaits restart, **Selected for restart** separately shows
the committed destination; an unfinished or failed save does not become that label.
Some storage paths switch during a successful move while others retain the old root
until restart, so the current-root display does not prove every writer still uses it.
On a fresh Windows profile the default root is `%APPDATA%\Valo`; Scratch is its `scratch`
child. Use the displayed path rather than assuming the person's Windows profile location.

**Settings → Workspace → Data folder** accepts an encrypted drive, external volume, or NAS.
It refuses Valo's own program folder and anything inside it, because updates empty that folder; so does
choosing where a new encrypted workspace file goes. Data already in there still opens.
The same tab's **Encrypted Workspace** (still marked In development) can instead hold the
whole folder inside one encrypted file; see [Encrypted Workspace](encrypted-workspace.md).

Cursor's native chats under `%USERPROFILE%\.cursor` remain outside that encrypted folder.
Film videos saved to a custom folder outside the data folder are also outside workspace
encryption. Settings > Video > Film > **Save videos to** controls future Film output;
it does not move earlier videos. Scratch stays at `<data folder>/scratch`; Workspace shows
its size and offers Clear, which permanently deletes its contents after one confirmation.

### Gemini project data and temporary files

Valo starts Gemini with a project home at `<project>/.valo/providers/gemini`; Gemini adds
`.gemini` beneath it for its native data. If that home cannot be prepared, Valo tries a
project-specific fallback under `<data folder>/Valo System/providers/gemini`. It never
silently falls back to the OS user home. A preparation failure is logged without making
ordinary chat depend on maintenance succeeding.

Each Gemini process receives its own temporary folder through `TEMP`, `TMP` and `TMPDIR`.
Cleanup waits for that child to exit, removes only its owned temporary files, and preserves
live or uncertain ownership, locked files and link targets. A background startup sweep
reclaims proven abandoned allocations older than 24 hours. It does not delete transcripts.
Catalog probes use disposable homes and clean them after use with the same ownership checks.

Older `%USERPROFILE%\.gemini` data and historical OS-temp error reports are not moved or
deleted by this change. Standalone Gemini settings and credentials are not copied into the
new home. If a saved native session is absent there, Valo starts a fresh session with the
retained chat history, without executing historical tools again.

### One-time chat move at startup

After an update, Valo may show a small startup window before the main window: **"Migrating your
chats to a newer, faster engine."**, "Your chats are safe. Please leave this window open.", and a
progress line such as "Project 3 of 12". It is moving older chats' history from their card files
into each project's own SQLite store, and finishing a few related one-time upgrades, for every
project in the list, including ones that are not open. The main window opens when it finishes;
there is no time limit, so a large archive can take a while the first time. Each project is done
once and is not read again at later launches. Tell the person to leave the window open. Nothing is
deleted, and an empty chat or a Local-model chat simply stays on its card.

The window can appear again briefly at a later launch for a single chat: one restored from a backup
(or made by another copy of Valo) is noticed when it is first opened, and moved at the launch after
that. Until then it opens from its card as before. A restored chat that is never opened stays on
its card.

If something could not finish, Valo opens anyway, every chat still opens as before, and a
notice beside the chat says so; the move is tried again at the next launch:

- **"One project still has chats to move"** (or "N projects…"): a step failed. Restarting retries.
- **"An unfinished message is holding up a chat move"**: one chat has an unsent message. Open that
  chat and send or clear it; the notice appears only after three launches in a row.
- **"Another copy of Valo is holding up a chat move"**: another copy (the built app or Valo Stable)
  was running when this one started. While one runs, Valo moves no chat, because that copy may have
  the chat open. Close the other copy before starting this one. A Dev Window does not count.
- **"Valo closed unexpectedly during the chat move"** / **"The chat move was interrupted again"**:
  the previous launch ended mid-move, so this launch skipped it; the next one continues.

The Dev Window never runs this move. For diagnosis read the `[LaunchMigration]` lines
([logs.md](logs.md)); `work=0` on the summary line means nothing was left to do.

### Background fill of blank archived Codex chats

Valo can fill an empty historical Codex card from its complete, matching project mirror,
backing up the original first. The owner rule is **archived only, idle only, and stop the
moment the mouse moves**. This targets the July-August 2026 blank-card bug, not normal
conversation. Both archived main chats and archived minis can qualify.

The current gate requires at least ten minutes archived and five seconds of input idleness,
with no provider processes, active turns, agents, background shells or open terminals.
Other Valo instances or an unproven process census defer the work. Restoring or changing a
card prevents publication; missing, incomplete or ambiguously owned mirrors stay untouched.
Large histories can be deferred rather than truncated. Continuous activity can postpone the
fill indefinitely, so do not promise that a restart has repaired every blank chat.

New empty publications are caught by `[ChatCardEmptied]`, not a repeated repair scan.
See [logs.md](logs.md). A blank card alone is never proof that its conversation is lost.

## Open, Archived, or Deleted

A real chat has only three states:

- **Open** — visible in a workspace tab or mini-chat panel.
- **Archived** — available under **Chats** in the left sidebar, ready to Restore.
- **Deleted** — permanently removed through an explicit delete action.

**What Delete removes, and what it leaves.** Delete removes the chat from Valo: every copy of
its card in its project, its stored history, its search entries and its small per-chat state.
The chat cannot be restored afterwards. It does not remove every file that holds the
conversation's text. These stay on disk: the provider's own transcript of the conversation
(and its sub-agent transcripts), Valo's safety copies under `Valo System/jsonl-backups/`, and,
for a Codex chat, the transcript copy in the project's `.valo/codex-transcripts/` folder. Never
tell a person that a deleted chat's text is gone from the disk. If they need it gone, say what
remains, help them find those files, and remove them only at their explicit request through
`delete_files`.

Closing a tab archives the Valo chat. Restoring it opens its saved conversation again.
**Private Telegram topics are different.** Archiving a linked chat can permanently
delete [the private topic and its messages](telegram.md#archiving-a-linked-chat).
The Archive confirmation warns if a private topic may be affected for this chat or its
minis. It also warns when the check is unavailable, so the warning alone cannot confirm
a link. While the chat is running, a short **Chat still running** line appears and the button
says **Archive anyway**. With docked minis it says **Archive all N** instead.
Tell the person before archiving for them. Restoring the Valo chat cannot bring those messages back.

See [Chat families](mini-chats.md#chat-families) for which minis come back on Restore and what
the chat-family archive notice means.

The same Archive confirmation serves top tabs and mini-chat close buttons. When any chat in the
branch is still replying or running background agents, shells, commands, or monitors, it shows one
short line: **Chat still running** (or **N chats still running**), without names or work details.
Archiving stops that work, including the chat's persistent Terminal commands. This applies to both the person's
Archive action and the assistant's `archive_chat`. Terminals belonging to another chat or project,
and terminals the person opened without a chat owner, are unaffected. A parent
or middle mini archives its descendants too, and their work appears in that one confirmation.
Quiet chats keep the ordinary Archive action; there is no second confirmation for live work.
The work list refreshes while the confirmation is open. If it cannot be checked, the popover says
the status is unavailable rather than claiming the branch is quiet.

The left-sidebar **Chats** list is the place to find all chats; “archive” is not a separate destination from it. Nothing is permanently deleted unless you explicitly choose to delete it.

When browsing Chats, open workspace tabs come first, followed by open mini chats, then the remaining history. The open chats rest together on one softly raised shelf at the top of the list; closed chats sit on the plain background below it. Mini chats are smaller rows with the same left edge as every other row, and resting the pointer on a mini's row shows "from …" naming the chat that opened it. A chat nobody has written in shows as a gray **New chat** (its tab says the same) and gets its name from the first message. Search still finds it by its stored name, such as “Chat 10:23:45 AM”. The sort label under the filters (**Recently closed / Recently created / Recently active**) applies within each group, and the time on each row is the date it sorts by. **Recently active** puts the chat with the latest message first and updates as chats work. Recently closed is the default; Valo remembers the choice. Searching does not pin open chats, so an open row found by a search carries its own small shelf wherever it lands. A content search lists **every** chat whose searched text holds the typed words; scrolling or **Load more results...** reaches all of them. A search of one or two characters, or one with symbols such as `#` or `_`, looks for exactly those characters and lists at most 200 chats, without saying so on screen. Chats whose name contains every typed word come first; chats that match only inside their text follow. When fewer than five chats hold every word, the search also lists chats holding some of them, below the ones holding all. The selected date sort orders each group across all the matches, not only the rows loaded so far, so a chat named what you typed always sits above newer chats that only mention it. **Related** below the list holds up to ten chats that resemble the search by meaning and contain none of the searched words, each tagged **related N%**. It reads **· 0 results** when meaning search found none, and **· not available right now** when meaning search could not run (for example, still loading after launch). A search with no word of two or more letters or digits, such as `C#`, says **Nothing to search for: a word needs two or more letters or digits.** instead of listing chats. Common words such as "the" are skipped when other words were typed. A long chat is searched by its beginning and its end (about 50,000 characters each), so a word from only its middle is not found.

**Filtering the list.** Four buttons sit under **New chat**, and one click changes the whole list:

- **All** lists every chat in the shown scope, folded ones included.
- **Folded** lists folded chats and counts them.
- **Needs you** lists chats showing a gold diamond (solid: waiting for an answer or approval; hollow: an assistant left an instruction), folded ones included, with a gold count. A chat leaves it once answered. A blue dot only means a turn finished, so it does not count.
- **Favorites** lists starred chats, closed chats and minis included.

The filters follow the project tab or **All projects**. A search works inside All and Favorites; typing one in Folded or Needs you goes to All, and picking either of those clears the search. The choice stays while Valo runs and starts on All after a restart.

**Starting a chat from Chats.** **New chat** sits below the search box and opens a chat in the current project with the same defaults as the **+** (New chat) at the end of the chat tab bar. This also applies while viewing **All projects** or searching another project.

**Using the Chats panel.** Two tabs at the top choose what is listed and searched: the project tab (its name, with a ▾ to pick a different project) or **All projects**, where every row carries a small tag naming its project. The orange **Search options** button (sliders) inside the search box holds **Title only** (skip what was said inside chats), **Exact phrase** (these words, in this order; hidden while Title only is on). A small number on that button counts how many are on, and each shows a removable chip under the box. While a search is still producing results, the magnifier in the box turns into a spinner.

Ordinary search matches words that **start with** what was typed, so "tx" also finds "TXT". **Exact phrase** matches the literal text instead.

**Clicking a chat never acts on it.** It opens the row in place, showing its full name, the excerpt where the search words appear (while searching), and its actions underneath. The pencil marked **Edit** renames any chat in place without opening it. Enter saves, Escape cancels, and a blank name keeps the existing title. Other open chats offer **Go to chat**. An open tab in the project on screen also offers **Archive** at the far side. Archived chats offer **Restore** and **Delete**. The tab’s **Archive** confirmation button is yellow. **Archive** in the list opens the same confirmation as the tab's X, just under the button (with the same warnings for a chat that is still working, mini chats inside, or a ValoLink), so a chat whose tab is clipped off the end of the tab strip can be put away from here. It is offered only for a chat with its own tab in the project on screen; a mini chat docked in a panel archives from that panel, and an open chat in another project offers Go to chat and Edit. **Delete confirms in place, like archiving:** clicking it puts **Cancel** where Delete was and a red **Delete forever** right beside it; clicking **Delete forever** deletes the chat for good. No dialog opens and nothing needs typing. A second click on the same spot lands on Cancel, so a double-click never deletes. Clicking anywhere else, scrolling the list, pressing Escape, or tabbing away puts it back to **Delete**. If the delete does not go through, the row stays and says why: "Couldn't delete this chat. It's still here." when it failed (also when it failed before removing anything and the chat is unchanged), "This chat changed, so it wasn't deleted." when the chat was restored or edited first (another try works), or "Valo didn't hear back in time. This chat may still be deleted." when the delete is still unanswered after 30 seconds; if that delete finishes later, Valo notices within about two minutes while Chats stays open (or the next time it opens) and the row goes away on its own. "Valo started deleting this chat and will finish on its own." when the delete removed some or all of the chat's copies and then stopped (a file held by another program, such as its history; a folder or drive that went away or unreadable): Valo checks again within about two minutes while Chats stays open, and finishes it by itself then or at a later list load, start, or click; the row then goes away. A chat whose last copy is already gone no longer shows in the chat list meanwhile. Two refusals have their own words, and in both nothing was removed: "This chat wasn't deleted because its folder can't be read right now. Nothing was removed." when a folder of the project Valo must look in (its chats folder itself included) cannot be read, or the project's drive or folder is not there; and "This chat wasn't deleted because Valo couldn't check its sub-chats right now. Nothing was removed." when Valo could not check the chat's parent and mini chats (a card in the project's chats folder that cannot be read or proved, for example malformed). A card there that names another project, or no project, does not refuse: it is left where it lies and named in the log. After either refusal, the row is back to **Delete** and the next try asks again; nothing is left waiting to retry by itself. The log line names the code (`code=own-folder-unreadable`, `code=family-authority-failed` or `code=delete-in-progress`); the row never shows it. Deleting, archiving, or restoring one chat leaves the rest of the loaded list in place. Restore and Delete refresh the list even when browsing another project or All projects. There is no undo once it is deleted. Only one row is open at a time. The row touched last keeps an orange ▾ so the eye can find its place again. A chat grouped with mini chats inside ("N inside") has a **Show N inside** action instead of unfolding on click. Grouping only appears when the whole list has loaded, so in large projects mini chats usually show as their own smaller rows; rest the pointer on the row to see which chat opened one.

### Folded chats

**Fold** is in a top-tab chat's close menu, under Archive. A folded chat leaves the tab bar but stays open and keeps running: history, drafts, terminals, questions, schedules and cross-chat messages. Valo may release its conversation display to save memory. Archive, by contrast, stops the chat and cancels its schedules. Mini chats fold with their parent; a scheduled mini can also fold from its own close menu.

Folded chats are listed under the **Folded** filter in the Chats panel. **All** lists them too, after the open chats, with a **Folded** tag when you point at the row, and search finds them. Click a row to open its drawer: **Unfold**, **Edit**, **Archive**. **Unfold** returns the tab and starts loading without switching to it. If Fold or Unfold can't be saved, a short notice says so and the chat stays as it was; clicking again is safe. A small counter chip at the left start of the chat-tab strip, before the first tab (hidden at zero, and where the left panel can't open), opens Chats on Folded, glows that button, and clears a Chats search. Its dot shows the most urgent mark among them. Clicking the chip again while Folded is showing goes back to All. Folding glows the Folded button, chip and Chats label. The stored flag is still named `scheduleFolded`. Chats folded under the old "Fold to schedules" appear in Folded.

### Lost chats

The Lost chats panel shows chats Valo has on disk but cannot place in a project, such as an
unknown project or a refused re-key. **Archive** removes a project from Valo’s list and leaves its
folder untouched. Its chats stay out of Lost chats. Choosing **Restore** in **Projects**
brings the project and its chats back. Start-up no longer
records them as lost; `list_chats({ scope: "lost" })` may still show older rows with
`reason: "removed-project"`. To find where a removed project's chats belong, use
`removed-projects.json` (step 3). These chats are safe; nothing about being lost deletes them.

**What the person sees.** At the bottom of Chats, below **Load more results...** when that button
is present, **Show lost chats · N** appears only when Valo has recorded unplaceable chats. It appears in
both the project tab and **All projects**, including an otherwise empty list. Expanded, it shows
one button, **Copy for your assistant to fix** (briefly **Copied, paste it into any chat** after a click),
then the rows. The copied text asks the assistant to read this section and follow it.
Rows show a name and date when available, but do not name the old project. Click a row for
**Read** or **Move to project…**. Read shows plain text from the saved card, with no message box
or provider start: up to the last 200 visible user/assistant messages, 4,000 characters per
message. Cards over 16 MiB ask the person to Move instead. There is no provider-transcript
fallback; “no saved words to show here” does not prove the conversation is gone. Move opens a
project picker (current project first), then **Move to \[project]** and **Cancel**. A successful
Move places the chat and its minis in that project; a refusal stays in the row. The list
refreshes when the Chats panel opens and on `lost-chats-changed` notifications after Move or
project registration, so its count updates while open. In Dev, moving real-project chats is turned off.

**When the person asks you to sort their lost chats** (usually by pasting that copied request):

1. **List them** with `list_chats({ scope: "lost" })` ([tool details](cross-chat.md#lost-chats)).
   Each row has `chatId`, name, old `projectId` and `reason`. Group the rows by old `projectId`.
2. **Describe each group in plain words:** how many chats, and what they seem to be about,
   judged from their names. Do not quote whole chat lists back; a few example names are enough.
   `reason: "removed-project"` means a project the person removed from Valo. Any other reason
   means a project id this Valo does not have (for example chats from another computer) or a
   chat Valo could not finish reconnecting; for those groups, start at step 4.
3. **For a removed project, first offer to add its folder back.** Find the folder in
   `removed-projects.json` in the Valo data folder (beside `projects.json`; the path is shown in
   Settings → Workspace → **Data folder**). Each key is a folder path and its value is the project id.
   Find the id among the values and compare paths case-insensitively: current Valo writes keys
   lower-case on Windows, but older entries can keep their original case. Describe the group by
   its folder name first; the `__displayLabels` entry (id → old tab name) helps only when the
   label is meaningful. Check that the folder still exists. If the folder has a
   `.valo-project.json` whose `projectId` names a *different* id, adding it back opens that other project and will
   not bring this group back; offer Move instead. Otherwise the person adds it with **Open
   project…** in the project menu at the top and picks that folder (in the installed app; the Dev
   Window refuses real folders). Valo then gives the project its original id, so every chat
   naming that id belongs to it again, minis included, wherever its file is kept. Those rows leave
   Lost chats; run the list again to confirm. No removed-folder entry, a folder that is gone, or a
   person who does not want that project back: go to step 4.
4. **Otherwise ask which project each group should go into,** get the destination id from
   `list_projects`, then call `move_lost_chat({ chatId, projectId })` once per chat, with the
   **destination** id. Mini chats move with their parent; do not move them separately. Read each
   result, and list again before saying what is left.
5. **Never move or re-add anything without the person's yes for that group.** Leaving a group as
   it is is a valid answer: old test projects can simply stay lost. Nothing needs to be cleaned up.

## What belongs to Valo and what belongs to Z.AI

GLM has two boundaries:

- **Valo-owned:** the encrypted vault holds the Z.AI credential, and the GLM chat card plus its
  readable messages belong to the project. The GLM runtime state used for that project lives
  under the project as well, so moving the project carries the conversation context with it.
- **Provider-owned:** your Z.AI account, Coding Plan, credit limits, and reset windows remain on
  Z.AI's side. Valo cannot restore a revoked key or create more quota. The provider session is
  supporting continuation and recovery data; it is not the only readable copy of your chat.

This is why reconnecting happens through **Passwords**, while finding or restoring the conversation
happens through the project's Chats list.

## Backups

Several backup systems run silently in the background — project-list backups before each save, plus chat transcript backups taken at safe points like session warmup and before a compaction. **They're always on and there's no toggle**, so don't send anyone to Settings looking for one.
