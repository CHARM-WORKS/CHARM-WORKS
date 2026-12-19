# Schedule panel

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/schedule-panel?ref=gh)

In the right panel, open **Schedule**, then **For AI** for chat timers or **For you** for personal reminders. Schedule opens on the current Valo project and follows project switches, including switches to an empty project. The search text carries over when you switch projects. Select **All** to see every project. Project tabs shrink to fit the panel. Hover a project filter for its full name. When the row has keyboard focus, Left and Right select adjacent filters. Home and End select the first and last. On **For you**, All lists pending reminders by time. Older reminders with no recorded project stay here with **Unknown project**. The **Outside a project** tab appears only when the selected side contains an item explicitly stored outside a project.

Choose a project tab to see its groups. Named groups start collapsed. Click a name to expand it. A group containing both kinds of item appears on both sides, with a separate count for each. **Ungrouped** starts expanded beside named groups. When every item on this side is ungrouped, the items appear as a flat list. **Unknown group** preserves items whose group name cannot be read. **Search schedules…** searches within the selected tab and project, including group names and item text. It reveals matching items inside collapsed groups. Clearing the field restores the browsing view.

On **For AI**, **All** lists every project's scheduled chats, grouped by chat, with
deliberately folded chats above open ones. Each row names the chat with its project underneath
(**Outside a project** for a global chat). A small **mini** tag beside the name marks a mini chat:
its Go to chat opens it in its parent's mini panel and switches the right panel to Workspace,
since the Schedule view would otherwise cover it. Each compact row shows the chat's activity separately
from its next-wake countdown.
Its player pauses or resumes future schedules for that chat. Click the chat name to edit and
save a timer's prompt or control individual timers. If every timer is individually disabled,
the row opens those controls instead of promising a bulk resume. Create schedules from the
composer's clock popup; **Delete** cancels a timer in this panel.

Inside a project group on **For AI**, each row shows the chat name first, with the timer label underneath. Its player controls that timer. If the whole chat is paused, the player offers to resume all schedules in that chat. **Go to chat** and **Restore chat** still use the timer’s own chat.

When a project's schedule list is first prepared or rebuilt, the panel may say
**Getting schedules ready in . They’ll appear here shortly.** This also applies
after upgrading to indexed schedule discovery. It is normal background preparation, not an
unreadable project. A small project can finish while a large one is still being prepared;
each appears as it becomes ready. The composer clock shows the same preparation
state for its project. **Can’t be read right now** is reserved for real failures. Do not
interpret either pending state as proof that no schedules exist. A timer that becomes due
after the project opens, while startup prepares it, runs late once preparation finishes.
Deadlines already missed before reopening follow the [missed schedule rules](schedule-delivery.md).

The row's chat button reflects the chat's own state, the same from whichever project is on
screen:

| Button | Meaning | What it does |
| - | - | - |
| **Go to chat ↗** | The chat is open: it has a tab, or it is a mini whose parent has one | Switches to the chat's project if needed and selects the chat; a mini opens in its parent's panel |
| **Restore and go to chat** | The chat is archived, or it lost its tab without being archived | Switches to the chat's project, restores it there, then selects it |
| **Restore chat** | The chat was deliberately folded to schedules | Quietly returns its tab without switching (below) |

Other projects are judged from their saved tabs, so a tab opened there by an assistant while
you were elsewhere can briefly read as not open; the button still takes you to the chat.
The chat's clock popup also pauses or resumes its schedules. These controls do not pause
the assistant's current reply, and resuming leaves individually disabled timers disabled.
Schedules created while the chat's schedules are paused remain paused by that chat setting. While a chat's schedules are paused, the composer shows gray pause bars (❚❚) beside the clock and its rows read **Paused for this chat · held for** the saved wake time, and the Schedule panel row says **Paused**.

For a scheduled project chat, the tab's close menu offers **Fold to schedules** alongside Archive.
Fold removes the top tab and opens Schedule; the same chat and its schedules keep working.
Valo can release its conversation display while retaining its controller, drafts, terminals
and running work. This is deliberate folding; ordinary tab switching retains its existing screen.
Folding a parent also tucks away its mini-chat displays while their work and terminals stay alive.
**Restore chat** returns a folded chat's tab and starts loading immediately without selecting it.
Selecting its tab before loading finishes may show loading. The chat stays in Schedule while it
has timers; a folded chat with no timers remains there until restored. Archive is separate and
still cancels schedules. Restoring an archived chat does not recreate its cancelled timers.
