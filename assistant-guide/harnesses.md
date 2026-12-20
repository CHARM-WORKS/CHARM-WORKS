# Harnesses and Progress

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/harnesses?ref=gh)

[Start a harness](#what-a-harness-is) · [Show progress](#the-progress-checklist) · [Update a checklist](#using-the-tool) · [Reminders](#the-progress-reminder) · [Waiting for a person](#waiting-for-you-on-tabs)

## What a harness is

A harness is a persistent plan in the project's `docs/harnesses/`: a Markdown file holding
the goal, rules, steps, and a short log. Sessions read it, do work, update progress, and add a
log entry so another chat can continue.

People do not need to know this word in advance. When work is clearly too big for one session,
offer a harness in one plain sentence ("This will take several sessions; want me to keep a plan
that every chat can pick up?"). They learn what it is by seeing the Progress checklist appear.

**People call it the progress bar.** "Harness" is the assistant's word; the person sees a
progress bar and will ask for one by that name ("add a progress bar", "update the progress bar",
"close the progress bar"). They mean a harness and its Progress strip. Answer in their word.

**Asked about plan mode or a to-do list? That is the harness.** Claude chats in Valo have no plan
mode and no to-do tools: the proxy removes Claude's `EnterPlanMode`, `ExitPlanMode`, `TodoWrite`
and `Task*` checklist tools from every request. The harness does both jobs better. It plans first
and executes after, like plan mode, but the plan survives the chat, every later session picks it
up, and the person watches it tick off in the Progress strip. Short work needs neither: plan in
the reply, then do it.

**Writing the plan** (the useful part of plan mode, kept):

- Before choosing steps, check how the current workflow works and what you can reuse.
- If a later chat would otherwise repeat that search, put the key file or function in the step detail.
- Write down how the finished work will be checked and what success looks like.

## The Progress checklist

A chat linked to a harness shows a **Progress** strip on the far left of the right panel, beside
the map: the plain goal and one row per step (the column of ticks is the progress; there is no fill bar).

| Glyph | Status | Meaning |
| - | - | - |
| ○ | Not started | Nobody has begun this step |
| Working on it | Working on it | Explicit small label, slightly bolder title, and a quiet side rail; no dot or continuous pulse |
| ! | Waiting for you | The step needs the person; it is bold in the theme's accent, with its instruction in full |
| Waiting on *chat name* | Waiting on chat | Another chat owes this step an answer or a result |
| Ready for review | Ready for review | The builder has handed the work to the lead for review |
| ✓ | Done | Finished |
| ? | (anything else) | The line could not be read cleanly; the rest still shows |

**Every step stays visible, grouped by status** (owner, 2026-10-09): Done first, then Waiting
for you, Waiting on chat, Ready for review, Working on it, and Not started. Unreadable rows follow those groups. Each group keeps
harness (file) order. Finished steps join the green checks at the top with one brief glow;
nothing folds or collapses. Working rows say “Working on it” explicitly, with a slightly bolder
title and quiet side line, without a dot or continuous pulse. The file keeps plan order, so
assistants can follow changing priorities without rearranging the harness for display.
When every step is done, all checks remain visible until the harness is archived.
Refer to a step by its title when talking to the person.

Detail and notes show for every row only when the ⓘ is open. A row glows once when its status
changes; a newly added step drops in with a longer glow, and the list scrolls to a changed or new
row that is out of sight. The strip shows where
the map is visible, beside open mini chats, and throughout **Agents/Preview** or **Code/Preview**
switching. Both sides get narrower to make room, so the checklist stays beside the work.
An ordinary file or activity view outside preview mode keeps its full width.
**×** hides the strip for that chat until Valo restarts. The orange **Progress** button beside
the slider brings it back while minis or preview mode are open; the map also has a **Progress**
button beside **Map settings**. When the panel is narrow, the strip covers the content instead
of squeezing it; close it to use the content, then reopen it from the same button.

The strip belongs to the active parent chat and project. Focusing a mini or switching between
its work and the preview does not transfer checklist ownership.

The file is the only source of truth. Valo watches it, so hand edits show up too.

**When a harness finishes, the strip slides away by itself.** Moving the file to
`docs/archive/harnesses/` (the documented end of a harness) unlinks the chat and the strip slides
out the way it slid in. Nothing else to do; to link the chat to a new plan, `create`, `update` or `replace`
one. A file that is gone *without* an archived copy (deleted, or renamed) keeps the link and the
strip says it cannot find the plan: if the file comes back (a branch switch, an undo), the
checklist returns by itself. If it was renamed on purpose, run an `update` naming the new file to
relink. The strip also slides away when another chat takes the harness. × and switching chats
stay instant.

**One chat shows a harness at a time: the latest chat to `create`, `update` or `replace` it** (owner
decision, 2026-10-02). When a new chat takes a harness (for example after a handoff), the strip
moves to it, even if it is working in the background, and the previous chat's strip disappears.
`read` never takes a harness. **A mini chat never takes one either:** it works for its parent and
reports back, so its `create`, `update` or `replace` gives the harness to the parent, whose panel keeps the
checklist beside the minis. Only a handoff (no automatic way back) moves a harness. Team members can post to the shared board without taking ownership of the strip.

## Using the tool

`harness_progress` is the one way to record progress, for every provider.

- After a write, a reminder can flag uncommitted changes in that one Git file. It does not commit anything. Follow the project's commit rules and notify the assigned committer if another chat owns the file. A missing reminder does not prove the file is clean.
- A step update or post can return a short confirmation when the file still matches this chat’s last view. The reply keeps the saved step or post, warnings, waits and review steps. An intervening edit or a first call after restart brings back the full summary. Use `read` anytime for the checklist, pins and latest posts.
- To enable board posts, use a harness with a readable Progress checklist and exactly one `## Team board` heading. Put standing instructions in bullets under `### Pins` inside that section.
- `post` takes a one-line `message` and an optional
  Git hash in `commit`. The first post in the reply is the exact line saved, stamped in UTC with
  the posting project/chat ID pair and the chat’s name. Post shared changes here. Use `update` for the step itself.
- A reporting mini selects its own work file by passing `harness` on a successful call. Later calls from that mini can omit the path. If Valo asks for the path again, pass the assigned file. Its parent still owns the visible strip. A different mini can work on a different file at the same time.
- `read` returns pins and the five newest original posts, newest first. `clear_posts` removes posts stamped with the calling project/chat pair. Older chat-only stamps, handwritten posts and pins stay in place.
- In the Progress strip, **Team board** starts folded. Opening it shows the five latest notes oldest first. Each colored dot identifies the posting chat; select it to reveal the name. Hover anywhere on a note or tab to its author dot to outline the visible mini for that author in the same project. Archived or hidden minis stay closed. A helper rewrites eligible posts into brief notes for the person. The project caches successful notes. Open **Original board** for exact wording and pinned instructions, including while cleanup is running. Three dots accompany a pending notes request and stay still with reduced motion.
- If posts change while the board is open, **Refresh** loads them when the person is ready. Reopening a changed board also loads them. Rows that cannot be cleaned up show their original wording. **Retry** requests missing notes after a temporary failure.
- `create` adds a progress block to a new or existing harness (goal plus steps).
  If the chat has no linked harness, pass its file path in `harness`, for example `docs/harnesses/my-plan.md`.
- On `create`, an optional `note` goes on the first step. Use `read` with `section` for one step including its detail and note.
- To reorder or remove steps, first `read` without `section`. Then call `replace` with the complete ordered `sections` list.
  Omitted IDs lose their steps and notes. Resolve waits before removing those steps. Matching IDs retain status, notes and omitted detail.
  New IDs start fresh, so keep the ID when renaming a title. After any edit, including your own, read without `section` again and reconcile before retrying.
- `update` changes one step: status, title (renames it), detail, note, or waiting instruction.
  An `update` with a new section id and a `title` adds a step directly under the last one.
  `goal` on an `update` rewrites the checklist's goal line, with or without a `section`.
- When a call carries an argument its action does not use, the reply's first line names it
  ("Not used by update, so nothing changed for: …"). Nothing is dropped without saying so.
- `read` returns the checklist. **`read` does not link the chat.** Only `create`, `update` and `replace`
  link the chat, so the strip appears only after one of those. To show the strip in a chat that
  has only read the harness, run an `update` (for example, set the step it is working on).
- Titles and the goal are plain language a non-developer understands. Technical detail goes in
  `detail`, shown smaller.
- **Waiting on chat** requires `waitingOn`. Copy the peer’s exact chat ID from this project’s roster.
  Valo verifies it and shows the chat’s current name when reading the harness. Click the verified wait label to open that chat. If the peer
  becomes unavailable, the row keeps its last recorded name and explains that Valo could
  not verify it. A legacy name-only row stays readable. Update it with the peer’s ID to confirm it.
- **Ready for review** needs only the status. The builder records what was checked. The lead
  sets **Done** after fresh review. Both team states leave the person’s attention indicator quiet.
- Older versions read the same v1 file and show an unknown-status row for either new state.
- **Waiting for you** requires `waiting`: one plain sentence the person can act on without
  opening the chat. Bad: `owner must verify drag`. Good: `Open the app, drag a tab, and say if it feels smooth.`
- Every answer may end with one line asking you to tidy the harness. It appears only when three or
  more steps are Waiting for you (close only what the person has confirmed, merge or drop stale
  steps, keep real asks waiting) or when every step is Done (archive the harness unless it is still
  an active reference). Otherwise there is no such line. The person never sees it.

Harnesses without a progress block (older ones) show no strip until a session converts them with
`create`. There is no bulk migration.

## The Progress reminder

Assistants often say a step is done or starting and forget to record it. So Valo reads finished
assistant messages with a plain word matcher (no AI): a done word (done, finished, shipped,
complete, ✅ …) or a start word (next, now, starting, moving on, on to …) within three words of a
step's id or title, or of "step N" for the Nth step in plan (file) order, rather than the status-grouped order
the strip shows. Numbers count rows only when no id contains a digit, and never
in "E step 1", "step 1 of …", or "(step 1)". When the checklist disagrees, the assistant gets a short reminder before its
next tool call, quoting what it wrote:

> Progress check (docs/harnesses/plan.md):
>
> - You wrote "D done ✅." but the checklist has D as Working on it. Update it with harness\_progress. On a team, use Ready for review until the lead confirms Done.
>   If not, ignore this. Valo never ticks for you.

- **What to do with one:** if the quote meant what it says, run the `update`. If it did not (a
  different "step 3", a quoted sentence), ignore it. Valo never changes the checklist itself.
- **Who gets it:** the chat that owns the harness, a mini (judged against its parent's harness),
  and a chat that only *read* the harness. Reading still does not link the chat.
- “B has finished and is waiting for review” suggests **Ready for review** if B is still working
  or waiting on a peer. Once B is ready for review or done, that handoff stays quiet.
- A bare completion claim stays quiet on steps waiting on a chat or ready for review.
- **When it is silent:** questions, "if/once/should/I'd" sentences, quotes, code, Markdown table
  rows, negations ("not done"), and sentences naming three or more steps (summaries). The same reminder never repeats
  for the same state, and a pending one is dropped as soon as the checklist agrees.
- **What the person sees:** for now, a near-empty card in the chat: only the "from Valo
  Progress" line and, behind a chevron, the exact reminder the assistant received. No sentence
  on its face (owner's choice, 2026-10-02: it exists so they can see how often the nudge fires
  and tune it; it may be removed later). It reaches Claude only before a Read, Edit, or Write; Codex and
  GLM before any tool. A reminder nobody collected within two hours is dropped. Once collected,
  its message uses the same Send, display and save path as typed input.
- Every reminder and whether the step was ticked afterwards is logged to
  `harness-nudges.jsonl` in Valo's log folder.

## "Waiting for you" on tabs

A **hollow gold diamond** ◇ on a chat tab means an assistant left the person an instruction and
cannot go further without them. Hover the tab name to read it; in **Chats**, hover the diamond.
Visible project tabs show it too. When the top rows are hidden, the mark and its instruction remain in the left **Chats** panel.

- Raised two ways: the `waiting_for_you` tool from any chat, or a harness step set to Waiting for
  you (same mark, same instruction).
- Cleared only by the person replying in that chat (typing, or a Telegram message), by closing the
  chat, by `waiting_for_you` with `clear: true`, or by moving that harness step on. **Opening the
  chat does not clear it**: seeing a request is not answering it (owner decision, 2026-10-02).
- It survives a restart. It is visual only: no sound, pop-up, or phone message.
- It differs from the **solid** gold diamond, which means a card (permission, question, plan) is
  blocking the turn right now. Solid, the chat's own streaming, its background work and its
  working minis all outrank hollow; hollow outranks only blue.

Use it at the end of a turn, when you truly need the person: a decision, a test in the real app,
an approval, a login. Write the instruction, then end the turn. Do not raise it for news ("I
finished"); the blue dot already says that.

**A reply clears the diamond, not the harness step.** Even a clarification sent while the
assistant is working acknowledges the current mark. The Progress row can therefore still say
Waiting for you while the chat has no diamond. If the work still needs the person after handling
their reply, repeat `harness_progress update` for that waiting step with its current status and
short next-step instruction at the end of the turn. An identical update raises the mark again;
`read` does not. Do not reassert it if the reply resolved the need. Deferred work awaiting the
person's return or next action counts even when there is no question to answer.

When your change is committed and only testing in the next build remains, mark the chat
with `waiting_for_you` or set its test step to Waiting for you. Name the check, for example
"After the next shared restart, drag a chat tab and tell me whether it stays in place."
This works before the build is ready. Automated arrivals leave the mark in place.

The chat's own streaming indicator takes precedence over its hollow diamond. Check the diamond
after the turn finishes; another reply clears it again. A mini's harness update raises the
parent's mark, so coordinate with the parent instead of updating its harness just to test a mark.

Not available to subagents (their parent chat decides) or to local models.
