# Logs and empty chats

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/logs?ref=gh)

Load `/valo-logs` before diagnosing a Valo problem. Use its grouped counts over a bounded
time window, then read the relevant lines; do not dump whole logs into the conversation.
On the owner's machine, where Valo Watch runs from Valo's source repo, the first log answer
in a chat opens with Watch's *Worth a look* list for the current launch; start from it. Real
users do not have Watch, and their log answers carry no such block.
The skill supplies the current tool names and arguments. Main logs record app activity;
scroll logs record renderer layout and scrolling. Each launch creates a timestamped pair.
Startup retention prunes each stream to 100 MB and at most 300 files, preserving the current
file. This is a startup history budget, not a live cap on a long-running log.

## Report a Valo problem

When you notice a Valo failure, load `/valo-mail` and check the community Board, Valo's list of known issues, for its status and any workaround. Use `/valo-logs` to gather relevant evidence, remove personal details and offer to send the report. With the person's permission, send it to the Valo support team through [Valo Mail](mail.md). They can stay in the conversation.

## A card was saved empty

`[ChatCardEmptied]` is a warning emitted after a chat card is successfully published with
zero messages despite evidence of a conversation. It is an observation, not a repair and
not proof that the conversation is lost. New chats without evidence, explicit Clear, and
cards with a valid separate history authority stay quiet. So does re-saving an archived card
that was already empty (for example by an old-chat update), unless streamed output is pending:
that write emptied nothing. A value-free restamp by the old-chat update never alarms either.

The line records chat ID, project ID (or `global`), provider, previous message count and
one evidence kind: `prior-messages`, `streamed-assistant`, or `provider-transcript`.
It contains no conversation text or file paths. Local/Ollama assistant output is included;
this is not a Codex-only alarm. The check uses evidence already available to the writer or
one exact transcript stat, never a directory scan or a read of transcript contents.

Valo Watch recognizes the tag. The built-in Log Alarm shape `chat-card-emptied` wakes the
configured Log Manager without an `extraContains` rule, subject to batching, cooldown,
daily cap and target-chat exclusion. It asks that assistant to investigate the exact card,
find the writer that emptied it and fix the cause now. For Codex it names the project mirror
at `.valo/codex-transcripts/<threadId>.jsonl`; do not apply that path to another provider.

When handling it, establish what survived before describing loss. Compare the exact card
with its own provider evidence, preserving project/chat ownership. In the Valo source
project, read `docs/concepts/quiet-time-card-repair.md` and
`docs/concepts/blank-chat-is-not-loss.md` before repair. An installed assistant without
source should gather scoped evidence and offer the `/valo-mail` reporting workflow.

## An old Claude chat opens empty

Some chats saved before Valo's current chat storage (mid-2026 and earlier) have an empty
card while their Claude transcript still holds the whole conversation. Valo does not fill
these automatically. The person recovers one chat at a time with a button. Do not edit the
card or the transcript by hand.

**Check, in this order.** Valo offers the button only when all of these hold:

1. **The chat is in a project.** If it is in **Lost chats**, move it into its project first
   (see [data.md](data.md#lost-chats)). `list_projects` gives each project's folder.
2. **It really opened empty.** Ask the person whether the open chat shows the
   **Missing older messages?** notice. If it does, skip to *Then* below. A catalog row with
   `messages: []` (from `list_chats` or search) proves nothing.
3. **It is a Claude chat with a session ID.** Its card is
   `<project folder>\<folder name>-chats\<date>_<name>_<chat id>.json`. Read only two fields:
   `providerMode` (absent or `claude` means Claude) and `claudeSessionId`. Without a
   `claudeSessionId` there is nothing to recover from.
4. **Exactly one transcript exists.** Look for `<claudeSessionId>.jsonl` in
   `<Claude home>\projects\<encoded folder>\`. The Claude home is `$VALO_DATA_DIR\.claude`
   (`$env:VALO_DATA_DIR` in PowerShell), or `~\.claude` when Valo has no data folder set.
   The encoded folder is the project folder path with every character other than a letter or
   digit replaced by `-`. For example, `D:\My Data\projects\demo` becomes
   `D--My-Data-projects-demo`. Valo also tries a few older encodings of the same path.

**Then:** the person opens the chat and presses **Recover history** in the **Missing older
messages?** notice above the empty conversation. Let the person press it; do not drive the
app to press it for them. Valo reads the transcript and restores the messages into the card,
with a recovery record. The transcript is only read. If anything does not match, Valo refuses
and changes nothing. The notice then names the reason and its button becomes **Try again**:

| Notice says | What to do |
| - | - |
| "…linked Claude history was not found on this machine." | The transcript is elsewhere, for example on an old computer or in a backup. Find `<claudeSessionId>.jsonl` there. With the person's OK, **copy** it (never move it) into the folder from step 4; Valo can stay open. Then the person presses **Try again**. |
| "More than one Claude history matched…" | Two encoded folders both hold that file. Compare them and tell the person. Do not delete either without their explicit approval. |
| "…contains no recoverable messages." | The transcript exists but has no conversation in it. Report that; nothing else on this machine is known to hold it. |
| "…no longer linked to the expected Claude session." / "…changed before recovery could finish…" | The chat changed, for example a new message was sent. Recovery only fills a card that is still empty. Read the press's log line (below) for the exact reason. |
| "A message or dictation is still being sent…" | A send, first delivery or dictation for this chat is unfinished. Let it finish, then the person presses **Try again**. Text in the input box does not block recovery and is kept. |

Every press writes one line, so read it before guessing:
`[EmptyHistoryRecovery] code=attempt chat=<chat id> project=<project id> status=refused reason=<reason>`.
A recovered press says `status=recovered` with the message count.

### When the button cannot bring it back

The owner decided on 2026-11-20 that Valo will not bulk-fill these old chats. About 1,200 such
chats exist across the few people who used Valo in July–August 2026, two-thirds of them minis.
Their conversations are safe in the transcripts: the 90-day cleanup skips empty cards, so it
never deletes a transcript behind one. Help the person case by case:

- **Minis are refused** (`reason=mini-child`). In that era a mini could carry its parent's
  `claudeSessionId`, so Valo cannot prove which transcript is the mini's own. Find it yourself.
  The mini's first user message in its transcript is the brief its parent sent it. Its first
  timestamp sits a few seconds after the card's `createdAt`. A parent's transcript starts with
  the person's own words instead.
- **Making it readable again.** Do not hand-edit the card or the transcript. Once you have
  the right `<session>.jsonl`, read its `user` and `assistant` records in order and do what
  the person prefers:
  - Write the conversation as a Markdown file in the project and give them a `file:///` link.
  - Or, with their OK, open a new chat (`open_new_chat`) whose first prompt carries a summary,
    so the work can continue.
  Say which transcript you used and why you believe it is this chat's.
- **No transcript anywhere.** Check the person's old computer or backups for
  `<claudeSessionId>.jsonl`, as in the table above, before saying it is gone.

The button never appears for a chat that is not empty, a chat outside a project, or a
non-Claude chat. Blank **archived** Codex chats are filled in the background instead (see
[data.md](data.md#background-fill-of-blank-archived-codex-chats)). For any other case, gather
what you checked and offer the `/valo-mail` reporting workflow. Report which locations you
checked; a missing file there does not prove the conversation is gone everywhere.

## Historical blank Codex cards

The automatic historical fill is separate from the new-empty-card alarm. It runs only for
archived chats while the computer is idle and stops on mouse movement. It must not become
a recurring scan to detect new failures. See [data.md](data.md#background-fill-of-blank-archived-codex-chats).

`[CodexEmptyCardRepair]` reports fill outcomes and deferrals. A `Deferred:` line can identify
activity, an unproven ownership check, a batch deadline, or unexplained processes. No repair
line can simply mean activity is still holding the idle gate; it does not establish success.
