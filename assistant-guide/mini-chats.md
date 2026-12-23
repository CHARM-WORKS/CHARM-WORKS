# Mini chats and chat families

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/mini-chats?ref=gh)

## Chat families

A mini is a separate Valo conversation in its parent's right panel. The person can type
directly into the mini's own composer. The `/handoff` skill opens a fresh standalone chat
without automatic reporting to the chat that handed off. A [provider subagent](skills-and-agents.md)
runs work within the calling chat's session. Use `/orchestrator` to dispatch a reporting mini.

A mini chat can open its own mini chats, at any depth. Each mini starts with the chat that opened
it as its parent. Dragging an existing chat into a main chat's right panel makes that main chat
its new parent and orchestrator. Its own minis keep their parent links and come along.
The whole family shows side by side in the top-level tab's right panel, and that tab's
working ring also covers minis further down. In the Chats list, a mini chat is a smaller row;
hovering its name shows "from …" naming its immediate parent, not necessarily the top-level tab.

- **Author dot.** Each chat keeps one color in its header and on team board notes. Hover a mini header or focus one of its controls to see the dot. Touch-only layouts and board notes show it continuously.
- **Family outlines.** The active header shows a medium mint outline around its card. Its immediate parent has a thicker outline and its immediate children have thin outlines. Hovering or focusing a board note outlines its visible author alone. Dragging a mini highlights the cards that move with it.
- **Completion notifications** for a reporting mini go to its immediate parent when a turn ends.
  Check the result before treating the assignment as finished. Dragging a chat into a panel
  enables these notices. The mini's **Mute notifications to parent** bell pauses them. The same bell is available beside **Edit** in the mini’s expanded row in **Chats**.
  **Unmute notifications to parent** lets future turns report again. Muting preserves the family
  and leaves [Cross-Chat messages](cross-chat.md) available.
- **Dragging out** makes the mini a main chat again, keeps its own minis with it, and mutes
  completion notifications to its former parent. If that parent no longer exists, the
  notification link and its bell are removed.
- **Closing and archiving.** Closing a chat with its X opens the Archive confirmation. Confirming
  archives that chat and its minis at every depth. Use the mini's own X to archive just its branch.
  See [what happens to work in progress](data.md#open-archived-or-deleted).
  A top tab shows **Archiving…** while its archive request is pending and disables repeat
  interaction. This is working feedback, not confirmation that archiving or schedule
  cancellation has finished. Wait for the result; a failed request clears the feedback
  without treating the chat as archived. Large families can take time; the label is not a
  promise of faster storage work.
- **Restoring** a chat in **Chats** normally also restores the minis archived with it, at every
  depth. For example, **Restored 2 chats** can mean the chosen parent and its mini both reopened.
  Minis archived separately before that action stay archived. Restoring a mini also reopens any
  archived parents up to the main chat so the mini returns to its panel. Siblings and cousins
  stay archived. If an ancestor was deleted, Restore follows the surviving parent chain or
  opens the mini as a main chat if none remains. If an ancestor exists but cannot be read, the
  mini can open in a temporary tab and keep its parent link.
- **Restarting Valo** keeps open minis attached to their family and archived minis in **Chats**.
  See [Cross-Chat](cross-chat.md) for what happens to completion notices across restart.
- **When Valo cannot check the whole family.** After a successful archive, **Archive went ahead
  without the chat-family record** means Valo archived the chosen chat and any minis listed with
  it. An unlisted mini could still be open. Check **Chats** if the person needs to confirm who
  is still open. Restore can likewise reopen the selected chat and its parents while leaving
  descendants archived if Valo cannot check for them.
- A mini that runs out of context asks the chat that opened it to start its replacement; it does
  not open one itself (see `/handoff`).

## Mini controls on hover

Mini cards keep their name, model, thinking effort (where supported), context ring and
parent-notification bell visible. Hover anywhere over a mini to reveal its empty composer,
Expand/Restore button, System Context and Chat menu controls. Their layout space stays reserved,
so revealing them does not move the conversation. The close button keeps its existing hover and
pointer-aim protection.

Keyboard focus also reveals controls. Text drafts and attachments keep the composer visible;
an open System Context panel or Chat menu stays visible after the pointer leaves.
Schedule/work badges, save-password cards, leave banners and local setup notices remain visible.
On devices without hover, the new hover-controlled surfaces stay visible.

## Expanding mini chats

The grid places each family together, parents first and siblings in their existing order.
With three visible minis the third fills the last row. Folded and background cards do not
count toward the three. Hovering and focusing leave the order alone.

When several mini chats share the right panel, each header has **Expand mini chat**
(outward arrows). It fills the panel's chat area with that mini; the same button becomes
**Restore mini chats** (inward arrows) and brings back the grid at its previous scroll position.
The Progress strip, when open, remains beside the chat area.

This is a temporary layout change. Every mini stays mounted, including its composer;
expanding does not promote it to a regular tab or change its parent relationship.
Closing or dragging out the expanded mini returns the remaining minis to the grid.
A lone mini already fills the area. With top chat tabs hidden, expand a mini’s row in **Chats** and choose **Open as full chat** to promote it. To dock another open chat under the current full chat, choose **Open as mini** on that chat’s row.

## Mini chats on Gemini and Cursor

A chat on Gemini or Cursor dispatches its workers on that provider too, as Codex and GLM chats
do: `open_new_chat` without `provider` inherits the sender's provider. Naming
`provider: "gemini"` or `provider: "cursor"` is available in ordinary builds. A provider dispatch
cannot start is refused by name rather than run on another provider.

`acpModel` picks the worker's Gemini or Cursor model. Ids come from the person's own connection,
so there is no fixed list: an unknown id fails and names the valid ones. An explicit acpModel wins. Without one, Gemini uses the saved default, then the newest catalog Flash-Lite at first send. Cursor uses Auto. Explicit Gemini Auto, Flash, Pro and other listed ids remain allowed through this tool, as in the picker. Gemini 3.x Pro, Neon, Carbon and Argon need paid API access. The
mini's header has the same model selector as a regular chat, for every provider: named AIs, older
models behind **Older models**, and [switching mid-chat](chat.md) between turns. It is disabled while
the mini replies. Gemini and Cursor minis have no thinking pill. A Local mini lists only Local models.
A worker that fails mid-reply tells its parent and any `ask_chat` sender that it ended without a
result, so nobody waits forever.

The mini's context ring is also its **Compact this chat** control. While idle, click it or focus
it and press Enter or Space to compact that mini, including a sleeping Gemini or Cursor chat.
During a reply it is disabled and says **Compact after this turn**. Gemini uses reported context
occupancy when available. Cursor reports none, so its ring has a **?**, not a measured fill; its
tooltip reads **? / ? · Click to compact** while idle. Compact remains available without an
occupancy measurement. See [`/compact`](chat.md#slash-commands) for the saved-summary behavior.

For the mini countdown, folding and restore controls, see [Scheduled mini chats](schedule-minis.md).
