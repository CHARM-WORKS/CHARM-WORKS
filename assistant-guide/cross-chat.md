# Cross-Chat

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/cross-chat?ref=gh)

Assistants can delegate, ask questions, and coordinate across chats and projects. A direct
request can wake a sleeping destination, subject to its provider being ready. Unsent text in
the destination composer does not block or delay delivery, and the message leaves it untouched.
Load `/cross-chat` for the send → notification → read workflow.
By default, `ask_chat` notifies the sender when the reply is ready. Set
`notify_on_reply: false` for send-only delivery. Mini chats also skip reply notifications.

If the destination is waiting for a permission decision, the result says **Queued, not delivered
yet**. Keep the reference and don't resend. Even send-only and mini chats get a delivery alert
with that reference if the handoff fails or can't be confirmed. Resend only on a confirmed
failure. For an unconfirmed delivery, check the destination with `read_chat` first.
If Valo exits or the sending chat is deleted, the alert may never arrive. Silence is not
proof of delivery. Alerts cover the initial handoff only. If a reply starts before the provider
confirms receipt and the process then stops, no later alert is sent. A visible message card
alone doesn't prove receipt. Check for an answer before relying on the message or resending.

`list_chats` defaults to the caller (marked `(you)`) and all descendants, including minis opened by
minis. Each descendant names its parent. Lines show current activity and any background work by
kind, count and elapsed time, without command text. `model:` gives the chat's current model as
the model picker names it (`6.2 Astra`, `Opus 5.6`), without the provider; people often name chats
this way. It is absent when the chat never recorded its provider. `sleeping` describes the provider process;
the chat may still have a Terminal command running. Filters narrow that list.

Use `scope: "all"` with an exact `projectId` from `list_projects` to list one project's chats.
A chat-title miss that recognizes a project supplies the same follow-up call. The project ID
narrows the selected scope along with any other filters. Use `null` for global chats and omit
`projectId` for Lost chats. If the inventory may be incomplete, an empty listing only means
Valo found no matches in the available inventory.
Before a build or restart, use `list_chats({ scope: "all", status: "working" })`.
`working` uses the same live-work inventory as restart warnings: replies, background shells,
Terminal commands, monitors, agents and voice messages in progress. Voice includes the
caller's own capture and lasts through transcription/cleanup. It includes the caller's own turn; restart warnings
exclude only that turn, never the caller's background work. Live owners remain visible even
if their chat card is archived or unavailable. The other status values still filter CLI state.
Use `scope: "current_project"` to find other chats in the caller's project or
`scope: "all"` to find chats across projects. `names` filters chat titles, ignoring case, whitespace
and punctuation. An empty result suggests a project if a term uniquely matches its name, folder
name or registered path. Use the returned project ID in Search's `projects` filter with a query,
or omit `names` to list chats in the selected scope. Other empty results can suggest up to three
chat titles with IDs within the scope and other filters.
`ask_chat` still refuses self-messaging; `get_current_chat_id` remains available.

`archive_chat` normally archives the target and its minis at every depth, and names every chat
archived. See [Chat families](mini-chats.md#chat-families) for the family-check fallback.
Before archiving a chat with a private Telegram topic, explain that the topic and its
messages can be permanently deleted. [Restoring the Valo chat](telegram.md#archiving-a-linked-chat)
cannot recover those messages.
A quiet family archives on the first call. If any target or descendant is mid-turn or has
background work, the reply names who is working and what kind of work; nothing in the call is
archived. Wait for the work to finish, read the last message from each working chat, then archive. Archiving can stop this work.
Only if you need to stop the work, repeat `archive_chat` with the same targets within 2 minutes to confirm the whole group. Confirmation belongs to the exact caller and project/chat targets. New work or a
changed family gets a fresh warning. A mini cannot archive a chat above it.

If the archive reply is lost, **do not repeat the call**. The missing reply could have
been the warning, so a second call can stop work. Use `list_chats` with `scope: "all"`
to check for an open chat. Absence alone never proves it was archived. For
`unarchive_chat`, use the chat and project IDs you already know. If they are unknown,
the person can find and restore the chat in **Chats**.

For `ask_chat`, an explicit `projectId` identifies the destination. A bare `chatId` also works
when it identifies exactly one live chat across registered projects and global chats; an
archived copy does not shadow a live one. If several live copies exist, Valo refuses and
lists the project IDs so the caller can choose the exact destination.

Completion notices waiting from an earlier app process stay quiet after restart: they do
not deliver, add a new card, or wake the recipient. Already saved conversation cards remain.
Parent links and exact `ask_chat` return waits can survive restart, so a new completion can
still report back. This does not replay an old completion notice or change schedule policy.

A queued message waits for the permission decision before it appears in the destination.
An incoming visible card appears at its arrival point when sent, independently of provider acceptance
or saving. The ordinary conversation save keeps its order with the reply. Recovery never guesses
an old position or resends input to the provider. Older retained rows can still have an unresolved
saved position. For unsaved replies or a saved reply awaiting a safe view update, read
[Reply save status](data.md#reply-save-status).

### Lost chats

`list_chats({ scope: "lost" })` lists recorded unplaced chats with `chatId`, name, old `projectId`
and reason. `chatIds` and normalized `names` narrow this list; it does not suggest nearby names.
Omit `status`: Lost chats have no activity status. This scope does not measure whether it is safe
to build or restart. It excludes leftover copies already placed in a project.

Use `list_projects` to get the destination ID, then
`move_lost_chat({ chatId, projectId })`, where `projectId` is the **destination**, not the old
ID from the lost row. It calls the same Move owner as the Chats panel, includes the mini family,
and refuses chats outside the lost record. Its plain-word result says whether it moved, stayed,
or left a mini behind. List again after a move or an unanswered call before deciding what remains.
To read before moving, direct the person to **Read** in the [Chats panel](data.md#open-archived-or-deleted).

### The parent-notification bell

A chat that reports back to another chat — a mini dispatched with `notifyParent`, or a mini
dragged out to a tab — shows a small bell on its mini header or tab. Only chats with a parent
link show it. In the left panel, open **Chats** and expand the reporting chat’s row. Its bell sits beside **Edit**. Clicking it mutes or resumes the completion reports that chat sends its parent;
the link itself stays, and so does every other Cross-Chat path. A mini dragged out to a tab
starts muted.

`set_notify_parent` flips the same bell from a tool, by exact `projectId` and `chatId`, with
`notifyParent: false` to mute and `true` to resume. Only two chats may use it: the reporting
chat on itself, and the parent it reports to. Any other chat is refused, and so is a chat with
no parent link. The bell on screen changes as soon as the call succeeds. Typical uses: a
coordinator quiets a worker whose reports it no longer needs, or a mini the person is talking
to directly stops pinging its parent when they ask.
