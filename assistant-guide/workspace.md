# Workspace

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/workspace?ref=gh)

[Tabs](#chat-tabs) · [Switch projects](#projects) · [Project details](#project-info) · [Files](#file-tree) · [Below the composer](#status-bar) · [Right panel](#right-panel)

For panel changes, read `get_layout_info` before resizing with `set_layout`. Use the returned bounds and report the actual result. Use `rightPanel: "hidden"` to hide the panel. The minimum width leaves a visible strip. Selecting `map` or `code` with `set_panel_view` leaves an open preview and can reveal the panel, so restore its visibility last.

## Chat Tabs

By default, chat tabs run across the top. To hide them, open **Settings → Appearance → Layout** and turn off **Show chat tabs at the top**. Drag a visible tab to reorder it. On a full-width chat tab, hover or move keyboard focus inside it to reveal the rename pencil and the floating close button. The name fades under the pencil. Chat tab tooltips open below the tab. For a saved chat, × opens the close choices. **Archive** puts it away under **Chats**, where **Restore** reopens it. **Fold** (above Archive, for any top-tab chat) hides the tab; it is then listed under **Folded** in the left Chats panel; the chat keeps running, schedules included. See [Folded chats](data.md#folded-chats). Hover tips on the close menu: Fold says "Keeps running"; Archive says "Cancels schedules" only when the chat has schedules.

**Tab indicators:**

- Orange pulsing dot — the assistant has a live turn or background work in that chat
- Orange hollow ring — mini chats are working in that tab
- Gold diamond — the assistant is waiting for your answer or approval
- Hollow gold diamond — an assistant left you an instruction; hover the tab to read it ([harnesses.md](harnesses.md))
- Blue dot — the assistant finished while you were on another tab

An enabled schedule can show as a small green dot on a chat tab. In **Chats**, look for a green clock beside an open chat in the current project, even when the top tabs are hidden. Hover the clock for **Schedule enabled**. Work and waiting indicators take priority in the list. The clock can appear alongside the blue completion dot. Archived chats and paused schedules have no clock.

On crowded rows, select the tab to reveal its close button. At the narrowest widths the selected tab shows only the ×. If the pencil is hidden, rename the chat from **Chats**.

Anything happening *now* beats the blue dot. A tab only turns blue once every kind of work in it has stopped — its own turn, background work it owns, and its mini chats. This includes background agents, Terminal commands, background shells, monitors, and commands still running after the turn ends. A mini doing any of that keeps its parent's hollow ring lit. A future schedule alone does not count as work. The gold diamond beats everything, including on the project tab when the waiting chat is in another project. The hollow diamond yields to a solid diamond and every kind of work: the chat's own live turn, background work, and working minis. Project tabs follow the same order, so a project with any work running is orange even if one of its chats holds a hollow diamond. It returns when they stop, and unlike blue it stays when you open the chat, until you reply or close it.

Blue means one thing: **a turn finished here.** It is not a "you haven't read this" badge, and it does not track messages arriving — reading your chats is your business, and the dot stays out of it. Blue survives a restart and stays on a chat until you open that chat (or close it). Switching to its project does not clear it. A mini chat counts as opened when its parent is open and the mini shows in the side panel, and the chat Valo reopens on after a restart counts as opened.

There is no fixed limit on open tabs. They share the available width evenly, then clip at their minimum width instead of adding arrows, scrolling, or an overflow cell. The **Chats** list keeps every full name. Hover a tab for its full name and the latest thing the assistant wrote while it is working, or how its most recent reply ends while it is resting: the closing paragraph, plus the sentences before it when that is very short. If a working chat has written nothing yet this turn, the peek shows its latest thinking in a quieter color, or else its last message. When that reply ends with an **In plain terms:** section, the peek shows the full section. Resting the pointer on a row in the left **Chats** list opens the same peek beside the panel, for open and closed chats.

The **Chats** list includes open chats, resting together on a raised, outlined shelf at the top of the list in bright text, while closed (archived) chats below sit in dimmer gray until pointed at. It shows the same marks as the tab strip: working, completed, orchestrating or background work, and waiting for you. It also covers chats in your other projects, which the tab strip cannot show you. This is chat status, not a feed of individual tool activity. Hover a mark to read what it means. Hover the hollow waiting diamond to read the assistant’s instruction. Archived chats never carry one: nothing is running in them. A chat that is orchestrating keeps its hollow ring while the mini chat doing the work carries its own working dot — the ring tells you who dispatched, the dot tells you who is busy. The two rows are not necessarily next to each other: how the list is sorted or filtered decides where each one sits.

## Projects

Open **Projects** from the left panel, the **+** beside project tabs, or the empty workspace. The window opens near the control you clicked, with **Search projects** focused. **Open** sits above **Archived**. Expand **Open** and choose **Switch** to visit an open project. Searching reveals matching open projects automatically. Hover or focus an open row for **Switch**, **Rename label**, and **Archive**. The current project also offers **Rename project folder…**.

**Archived** lists the newest archived projects first. Choose **Restore** to reopen one with its chats, minis, tabs and settings. **Still checking…** leaves Restore available.

- **Folder not found** offers **Locate folder** to reconnect the original project, or **Remove from Valo** to hide the archived entry. Removal leaves files on disk.
- **Cannot read folder** and **Folder belongs to another project** also offer **Locate folder**. Valo checks the selected folder’s project identity.
- For a disconnected drive, reconnect it and choose **Check again**.

Hover a project row for its folder path. Streamer mode masks folder paths and secondary folder names. Display names follow the normal redaction rules; to mask an ordinary project name, add it in **Settings → Protection → Privacy → Custom words**.

**New project** opens the name field and shows its destination under the active data folder’s `projects` directory. **Open a folder…** uses an existing folder where it already lives. A refused name stays editable. Cancelling **Open a folder…** returns to Projects. Escape returns from the name field to the list, clears a search, or closes the window when the list is unfiltered.

Each project has its own folders, chat tabs, and settings. Think of projects as separate workspaces — different codebases, different contexts, different conversations.

The project tab name follows the real project folder name — unless you rename the tab yourself. Project tabs shrink to fit the row. When space is tight, select a tab to reveal ×. At the smallest widths the selected tab shows only ×. If the pencil is hidden, use **Projects → Rename label**. Otherwise hover a project tab and click the pencil to give it any name you like, which helps when several projects sit in folders whose names all start the same way. The current tab name opens selected, ready to copy or replace. That name is just the tab: your folder keeps its own name and nothing on your computer moves. To follow the folder name again, clear the box or enter the folder name and press Enter.

The × on a project tab or **Archive** on its open row in **Projects** opens a confirmation showing the project’s tab name and “Reopens just as you left it.” Choose the yellow **Archive** button to remove the project from Valo’s list. Its folder stays untouched. Choose **Projects** and then **Restore** to bring it back. Escape or a click outside dismisses the confirmation. While editing a tab label, × cancels the rename. Escape also cancels and Enter saves. Finish editing before using × to archive. When chats in that project are working, the popup shows how many. **Archive** stops their work first. **Archive and keep chats working** lets them finish in the background. Dictation alone does not trigger this choice. When archiving takes the person to another chat, stopping dictation places the transcript in the focused composer.

To change the real folder on disk, choose **Rename project folder…** on the current project's open row in **Projects**, or right-click its visible project tab and choose the same action. Valo shows the exact current folder name and accepts one new name, not a path. This operation stays under the same parent folder and is currently enabled only where Windows can guarantee a direct collision-safe directory rename. It refuses links, aliases, network roots, an existing destination, changed identity evidence, and any project with active Claude or Codex work; it never stops that work. The project tab label is left exactly as you set it.

If Valo closes after the folder changes but before the saved project catches up, the permanent marker moves with the folder. The ordinary unavailable-project **Locate folder** action reconnects it, and repeating **Rename project folder…** with the same requested name safely resumes the recorded operation. Valo never renames the folder back over something you changed.

When Add/Open recognizes an unmarked folder as one of your saved projects, its existing chats normally verify that identity automatically. If the saved project has no chats, Valo asks once: **“Valo recognizes this folder from your saved project list, but it has no chats to verify its identity. Use this folder as \<name>?”** Choose **Use this folder** to let Valo check everything again and give the folder its permanent identity, or **Cancel** to leave both the folder and the current project unchanged. Closing the question does the same as Cancel. If the saved project, folder, or evidence changes before the second check, Valo refuses and asks you to open it again instead of guessing or creating a duplicate.

A confirmed missing folder dims its project tab. Hover to see **Folder not found**. A background check leaves the current conversation alone. Opening the missing project shows its saved location and **If the folder moved, you can locate it again.** The card offers **Archive project** and **Keep, it’s on a removable drive**. At launch the same choice appears for the only or last-active project. Valo never removes a project automatically.

Choosing **Keep, it’s on a removable drive** remembers the choice for that project across launches. While the folder is away, opening it shows **Drive not connected** and **Reconnect the drive, then open this project.** The X on a dimmed tab offers both choices until Keep is remembered, then offers only **Archive**.

Click the tab or **Check again** to retry immediately. Valo also checks known missing folders when its window regains focus and about every ten minutes. **Locate folder** reconnects a moved or renamed folder only if its permanent marker identifies this exact project. An unreadable folder or failed check shows a recovery message without offering removal.

By default every project gets its own tab across the top of the window, so you can see at a glance which ones have work running or a finished answer waiting, and jump between them in one click. Project tabs follow the same rule as chats: a project with anything still working shows orange, and only turns blue once it has all stopped. This includes a chat mid-reply, working mini chats, background agents, Terminal commands, background shells, monitors, and commands still running after their chat's turn ends. Pending schedules alone do not keep a project orange. In Settings → Appearance → Layout, turn off **Show project tabs at the top** to hide all project tabs and switch projects through **Projects** in the left panel. In single-chat layout, visible chat tabs move up beside the window menus. Turn the chat setting off to hide chat names from the top and use **Chats** in the left panel.

## Project Info

**Project info** above the Map keeps the commit status card and Commit button. When there is uncommitted work, a folded
**Which chat made these** row sits beneath it; it starts closed and opens to list chat names as
**possible chats, based on recorded file edits**. These are clues, not proof of who owns the
remaining changes: the assistant trail records whole-file edits, not individual changes, and does
not capture every write path. **Chat unknown** means there is work the available records cannot
connect to a named chat. An unavailable read is shown separately; it never means the project is clean.

The view checks currently changed files in the requested project folder against recent edit records
newer than each file's latest commit. Names come from the available project-qualified catalog,
including archived chats; missing catalog evidence remains unknown. It excludes old edits that have
since been committed. Reads are bounded to the latest 2 MiB of the trail and 40 file histories;
work beyond those limits stays unknown. Relative-path trail records and IDs shared across available
project catalogs are also unknown. Names refresh while the fold is open; a closed fold or panel
does no attribution reads.

**Developer details** holds the branch, recent commits, and commit diffs. File counts, project shape, and project memory stay in their existing positions. Committing still stages all changes and uses the person's
message. Committed history uses neutral dots. Automatic Valo Index commits read `Project map updated automatically`. Orange status dots indicate uncommitted work. Inside that fold, up to 40 changed paths are shown in a scrolling list with an explicit remaining count even when the chat is unknown; Memory Code recovery filenames are labeled as document recovery copies.

## File Tree

Left sidebar shows the project's file structure. Click a file to view it in the right panel. Drag files between directories to move them.

Right-click a file for: Copy Path, Copy, Cut, Paste, Rename, Move to Recycle Bin (Windows) / Move to Trash (macOS), Delete Permanently, Show in File Explorer (Windows) / Reveal in Finder (macOS), and Show on Map. Right-clicking a root folder gives only Copy Path, reveal, and Show on Map.

**Simple view** — the circle button next to "Folders" hides code files (`.ts`, `.js`, `.css`, `.json`, etc.) and code directories (`src`, `node_modules`, `dist`, etc.). Useful for non-developers who want to see docs, media, and config without the noise. The filter applies at every level, including inside expanded directories.

Git status shows as a coloured letter beside the file: **M** yellow (modified), **A** green (added), **D** red (deleted), **R** purple (renamed), **U** red (unmerged), **U** grey (untracked). You can see at a glance what's changed.

## Built-in Editor

Click a file in the tree to open and edit it in the right panel. Cmd+S (Ctrl+S on Windows/Linux) to save. It's not VS Code — it's intentionally simple. For serious editing, the assistant does the work.

## Live Preview

For rendered documents, website pages, direct text edits and video playback in the right panel, see [Live Preview](live-preview.md).

## Integrated Terminal

Full terminal at the bottom of the app. Toggle with Cmd+J (Ctrl+J on Windows/Linux) or the terminal icon in the bar below the input.

The assistant has its own terminal access — it runs commands through its tools. The user terminal is there for the few things that need direct input: typing a password, running an interactive installer, or using a REPL.

## Status Bar

The status bar runs along the bottom of the chat. Left to right:

| Element | What it does |
| - | - |
| **Creature** | Valo — animates based on the assistant's activity and mood. Starts on top of the input box; clicking him moves him (see [map.md → Valo](map.md#valo)) |
| **Context gauge** | A small rev-counter dial showing how full the current chat is, with the token count printed under the needle. The dial's full sweep is the chat's context window, so a needle pointing straight up means half the window is used. The needle turns red when it enters the red zone near the end — that's when to consider trimming — and pulses once the chat reaches the point where it will be compacted. Hover for exact tokens, context sources, and provider allowances |
| **Context** | Opens **Trim**, **Handoff**, and **Compact**. You can also use [Context Trim on your own](trim-and-compact.md#trim-your-own-context) to fold finished work into a summary and continue in this chat. Handoff starts a fresh chat with a briefing. Compact asks the active provider to summarize this conversation in place |
| **Left-panel toggle** | Shows or hides the left panel in single-chat layout and in a grid with either top tab row hidden. When the window gets narrower than about 1000 points (sooner at a bigger App size), the panel tucks itself away so the chat and right panel get its room, and this button turns accent-colored; clicking it brings the panel back. Widening the window shows it again. The person's open/closed choice is unchanged |
| **Right-panel toggle** | Shows or hides the right panel in the single-chat layout |

**First start.** A fresh install opens with both panels closed. Until each toggle is first pressed,
it carries the words **Show left panel** / **Show right panel**. Any closed
panel's toggle, found or not, has an orange icon and a steady faint orange highlight; an open
panel's toggle is plain. Pressing it opens the panel and leaves just the icon for good;
each toggle is remembered separately. The words drop out while the bar is too narrow, keeping the
tooltip. People updating Valo keep their panels as they were and see icons only. Opening a panel
with `set_layout` does not count as pressing its toggle.

The assistant can work both toggles when asked: `set_layout` takes `leftPanel` and `rightPanel`
(`"shown"` / `"hidden"`) and a right-panel width, and answers with what the window now shows. The
narrowest right panel (150 points) is a strip, not a hidden panel. In a grid, the right panel stays closed. Hiding either top tab row makes the left panel available there too. With chat tabs hidden, drag an open chat from the current project in **Chats** onto a grid slot. A left panel tucked away by a narrow
window counts as hidden.
\| **Layout picker** | Chooses one chat or a side-by-side grid. Multi-chat layouts are Pro |
\| **Settings gear** | Opens settings |

Live work has persistent pills on the top-right edge of the typing box, in main chats and mini chats. The **agent pill** shows an agent's name, current work, and elapsed time; it says **finishing** while result delivery is pending and briefly **done** after delivery. A helper can run a long command without showing new activity. Valo keeps it running through quiet stretches. If tracking expires after prolonged silence, the pill disappears without confirming success. The separate **background-work pill** shows a generic kind, such as **Background terminal running**, or **N background tasks running**, with a continuously ticking elapsed clock. Multiple tasks use the oldest start time; long clocks include hours. It disappears when no tracked work remains. It never shows command text or arguments. When both pills are present they stack; a mini's schedule badge sits above them. These pills stay outside the scrolling conversation.

The background-work pill covers commands that continue beyond their visible tool wait. A foreground
command already has a spinning card in the message area, so it does not also count as background
work. Persistent Terminal joins the list after its tool call returns with completion unconfirmed;
a waited read temporarily owns the visible wait again. Codex commands join after their owning turn
ends if they are still running. Claude background shells and Monitors, and Gemini shells returned
as background work, count immediately on their launch receipt. To avoid brief flashes, the pill and
the orange chat, parent and project marks show work only once it has run for five seconds, counted
from when it started. `list_chats` and the quit/restart and archive warnings see it at once. Live
replies still count in quit/restart and archive warnings.

The gauge's total and per-turn receipts use provider-reported measurements only; the breakdown below says when its rows are estimates. Tool rows show their line count and duration, but no guessed token cost because providers do not report an exact per-tool boundary. When a provider reports the completed turn's context snapshot, a quiet **Context now: N** receipt appears beneath the response; if no snapshot is available, Valo shows nothing instead of estimating. The status-bar context gauge remains the measure of how full the whole chat is. Provider allowances load automatically when the gauge popover opens; **Refresh** remains available. Each provider section is only a header and bars (percentage and reset time) — no captions, errors, or "Check usage" button. A provider appears only once it has a bar to show, so one that is not connected, uses API-key sign-in without plan limits, is still loading, or failed its lookup is simply absent. The popover grows to fit; the usage block never scrolls on its own.

The gauge popover is the light view: **Global VALO.md**, **Project VALO.md**, **Memory files**, **Codebase index**, **Skills**, and **Agents**.
Its heading says **Your context (API-counted)** or **Your context (estimated)**. These rows
show only part of the gauge total; provider internals and conversation are omitted.

For Gemini and Cursor, the light view instead estimates the matching native session's
captured Valo instruction prefix as one aggregate. Individual instruction groups, native
instructions, tools, and conversation remain unmeasured; this partial estimate never supplies
the gauge total. Gemini uses provider-reported context measurements when available. Cursor's
installed agent does not report ACP context occupancy: there is no measured context percentage
or filled ring to quote. The current status-bar gauge reads **?** and its popover says
**Context usage unknown**; a Cursor mini's ring likewise shows **? / ?** in its tooltip.
These unknown displays do not mean the conversation is empty. Provider usage bars describe
allowances, not context occupancy, and can still appear in the popover.

Open the **System Context** pill above the chat for [captured instructions and context estimates](system-context.md).

## Watermark Area

The faint project and chat names behind the conversation are the watermark area. They are visual identity only, not a dashboard or a control surface. Turn the watermark on or off in Settings → Appearance → In chat.

**Navigation lives inside the left panel, not in this bar.** Open it with the left-panel toggle. Its navigation holds **Chats, Skills, Agents, Folders, Passwords, Tools**, a **Projects** action at the top, and **Appearance** at the foot, which opens Settings. Tools opens on **Tool Permissions**; its other section is **Tool Context**. Protection, folder access and automation live in Settings → Protection.

## Right Panel

A fresh right panel prefers 560 logical pixels, limited by the space left after the sidebar and chat. Any previously saved width takes precedence, including the former 400px default; Valo cannot distinguish that value from a manual resize to 400px. The header uses a single row. Narrow panels first omit decorative icons. When tighter, Workspace and Schedule keep their names while Mail, Sketch, Apps and Memes use icons. Hover or keyboard-focus a header control for its explanation; the bubble prefers the space above it.

Workspace file contents and completed activity details share one full-width canvas. Long source,
Markdown, and Before/After diffs scroll in the panel itself; diffs do not open a smaller nested
scroll box.

A row of tabs runs across the top of the right panel:

| Tab | What it shows |
| - | - |
| **Workspace** | Files, activity details, live preview, and the project map — the main view |
| **Valo Mail** | Encrypted messaging over Nostr, built in — no signup |
| **Sketch** | Two modes, Paint and Notepad. Paint is a quick canvas with a pen, an eraser, a paint bucket and a stroke size slider from 0.5 to 60 pixels (pen and eraser each remember their own while Paint is open). The Color button after the quick colors shows the color in use and opens light-to-dark shades with a full color picker under them. The eyedropper beside it takes a color from the drawing with one click. The drawing stays when you leave Sketch, switch to Notepad or restart Valo; it is one page shared by all projects. Hover an icon for its name. There is no separate paper color: to color the background, pick a color and click the empty page with the paint bucket. Start fresh gives a new, empty page: the drawing and any imported picture are gone. Undo (the curved arrow after the eraser, or Ctrl+Z) goes back up to 20 steps, fewer for very large pages, and still works after leaving Paint and coming back, until Valo restarts. Draw something and click Attach to chat to send it to the assistant, or Save to desktop (the download arrow) to keep it as a PNG, or use Import or drop in an image (or a screenshot of your app) and mark it up to show exactly where you want a button, a change, or a fix. **Sketch it** under an enlarged chat picture opens that picture here; a drawing already on the page is saved to the Desktop first. A picture keeps its own size when attached or saved, up to about 5 million pixels for the whole page. Notepad is a scratch text pad for the same purpose |
| **Apps** | [Manage claude.ai apps for this project](tools.md#connect-an-app), check chat connections or copy a setup request |
| **Memes** | Browse public Valo pictures, search captions and tags, or post using the current Valo Mail identity. See [Valo Memes](public-feed.md). |
| **Schedule** | Requires Valo Pro. Without Pro, the **Scheduled Tasks** card opens over the current view. With Pro, groups show chat/project and next time, with chat-wide play/pause and Go to chat / Restore. Expand a chat to edit a prompt, pause one schedule, or **Delete** it. Create schedules from a chat's clock popup in the composer (quick form) or through the assistant. Missed runs are not replayed after reopening |

Inside the **Workspace** tab, a **Code ↔ Map** slider sits at the top. Slide it toward **Map** to blend the project map into view as a translucent overlay — you can see code and the map at the same time. The Map’s Files view uses the layout chosen in Map Settings, either Rings or Web. **Search files** expands from the header while the map is visible. Slide fully to **Map** for the **Map settings** cog. See [Map controls](map.md) for search and the **Index Project** dropdown.

During an app session, each chat remembers its working Code/Map mix. Opening a file or
Agents brings that foreground into clear view; manually adjusting its transparency does
not replace the working mix. Leaving that foreground restores the mix. Streaming updates
and trips to other right-panel destinations must not reset the choice. Preview keeps its
own chat-qualified balance. The saved Code/Map setting seeds chats on a fresh launch;
these individual live-view adjustments are not a new disk-persistence format.
