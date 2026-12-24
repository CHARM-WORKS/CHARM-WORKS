# Trim and Compact

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/trim-and-compact?ref=gh)

## Trim your own context

Use `/context-trim` when you are carrying finished work or tool output you have already used.
You can trim on your own without asking. Write a short summary from memory of what you finished,
the decisions that still matter, and what to do next. Trim permanently changes the assistant's live context.
The saved conversation stays readable in the same chat.

A `[Valo trim reminder]` message means the context passed the size the person chose. Trim finished
work at the next natural stopping point with `preserve_user_messages: true`. If nothing is finished,
carry on. Claude, GLM and Codex chats can receive it, while they are working.

### Sizes for one chat

Hovering the context gauge under the message box shows two sliders for the open Claude, GLM or
Codex chat: **Compaction** (its context size, from 100K to the model's limit) and **Trim reminder**
(off by default, up to just below the automatic summary; needs Valo Pro). Until the person moves one, they follow
**Context size** and **Trim reminder** in **Settings → Model → Defaults**; **Use default** returns to those. Claude and GLM
summarize about 33K below the chosen size, and the popup shows where. A new size applies from the
chat's next message; a new reminder applies at once. The choice is saved with the chat. A mini chat
has no sliders of its own: open it as a full chat to set them. Assistants have no tool for this.

Choose what to carry forward from the selected turns:

- Set `preserve_user_messages: true` to copy the person's words verbatim. Keep your summary
  to work notes and next steps. Check any partial result: if Valo can't reliably copy an input,
  such as a queued image in Claude or GLM, it keeps that turn intact.
- Set `preserve_user_messages: false` to keep only your summary of those turns. You can quote,
  rephrase or leave out any message.

In Claude, GLM and Codex, messages sent during a selected turn go with that turn.
With `true`, Valo copies them once. With `false`, only your summary carries them forward.
Trim can act on the whole shared turn.

Finish your current reply after the trim is accepted. A queued result means the edit is pending.
In Codex, new messages arriving in the retained running turn before it finishes stay in full
even when you chose summary only for earlier turns.
Once the shorter context is ready after a self-trim, Valo tries once to send a labeled continuation
message to the idle chat. If another message goes first, continue from that message. A turn started
by the continuation message can trim again without triggering another wake.
While a helper runs, the panel shows “Waiting for a helper to finish, then trimming.” With several it gives the current count, for example “Waiting for 2 helpers to finish, then trimming.” Other work can still delay the trim after the last helper finishes. While waiting for a result to arrive or a build to finish, the panel shows “Trimming once the current work finishes. The assistant picks up on its own after that.” A reply hides the note while it streams. If the trim is still waiting when the reply ends, the note returns.

Once the trim is applied and the wake is pending, the note changes to “Trimmed. The assistant picks up on its own in a moment.” This display-only note clears when the chat continues, if the trim fails, or if the wake takes too long.
The person can also start the skill from **Context** → **Trim**.
Local model chats currently offer **Compact** but do not support Context Trim.

Codex can trim past an interrupted tool call even if it has no result. A trim that has
started can still fail after the reply ends. If the switch to the shorter context fails,
the panel says **Context Trim failed. The original conversation is unchanged.** **Dismiss**
closes the warning. Valo also notifies you on the next turn, separately from the person's
message. Continue from the original context. Valo Watch flags the failure.

## Trimming after compaction

The latest loaded compaction card or Clear divider says “The assistant’s current memory starts here.”
A Local summary between tool calls says “The assistant kept this summary and recent messages.”
Local has no Trim. Codex can show the cue on a timeline notice. Earlier messages stay readable.
In Claude, GLM, DeepSeek, Kimi and Tinker,
Trim starts with the summary from the last compaction. Before another turn finishes, the preview
offers just that summary if it is available. A turn before the compaction stays visible but is
already outside the assistant’s memory.

In Codex, Context Trim preserves the sealed compaction.

## Trimming and compacting Gemini and Cursor chats

ACP Trim saves exclusions and a summary on the Valo chat card; it leaves readable history
unchanged and applies on the next prompt, which can be Valo's self-trim wake, through a fresh native session.
Trim protects the reply in progress and any later turns. For a selected turn with images,
`preserve_user_messages: true` copies the person’s text and lists the attachment names. Clear
resets those exclusions. Compact folds previous trims into its summary. Failure or Stop keeps
the old session, although the hidden summary exchange remains in that native session. After a trim,
the context ring keeps the previous reading dimmed until the replacement session reports a fresh
measurement. Seeding makes that reply slower. Seed fitting may omit oldest turns/summaries; do not promise the provider received every
saved message.
