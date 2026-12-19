# Scratch and Project Shelf

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/scratch-and-shelf?ref=gh)

**What goes where.** Anything disposable goes in Scratch (`VALO_SCRATCH_DIR`): test runs and
their output, probes and experiments, downloads in progress. Never put it in the project. Test
output written into a project piles up fast; in Valo's own repo it reached over a million files,
and the project's file watcher sees every write. Keep reusable maps, research, plans and helpers
on the Project Shelf (`VALO_PROJECT_SHELF_DIR`), and finished work in the project itself.

**Scratch** sits directly below Data folder. Its summary shows the size, **Empty**, or the current measurement or clearing state. Expand it for the path, **Open**, **Refresh** and **Clear**. A measurement failure offers **Try again**.
Workspace shows the last measured size, including across restarts. It requests a fresh
measurement when opened with no size or a size over 30 minutes old. **Refresh** and **Clear**
also request measurements. Scratch accepts writes from shells and other apps, so these
requests use a bounded worker scan to reconcile the size.
After five seconds, a subtle hint says "Measured less than a minute ago" or "Measured N min ago".
A measurement stops counting at 1,000,000 items and shows a lower bound, such as
**At least 34.0 GB** in the summary and **Over 1,000,000 items** inside the row. Clear stays available.
**Clear permanently deletes** the contents and keeps the scratch folder itself. It never uses
the Recycle Bin: Scratch holds only disposable work, a bin copy would keep the disk full, and
possible secrets would stay in the bin. The confirmation opens on Cancel and says:
"Permanently delete everything in Scratch? It skips the Recycle Bin and can't be undone. The
folder stays. Anything an assistant or another program is still using is skipped and stays."
There is no second step and no separate **Delete permanently** button.
One click runs to the end. Clear first counts every item (files, folders, and links, the
unit the size line uses, with no 1,000,000 cap): "Counting what to delete... N items so far".
Then it deletes them one at a time, deepest first: "Deleting N of M...". M stays fixed; it grows
only if something writes into Scratch meanwhile. While any chat in any project is mid-turn
(including background or scheduled turns the person may not see), Clear pauses between items:
the summary reads **Clearing paused** and the row names the chats, as "Project / Chat": "Paused
while Valo / Patrol is working. Clearing continues on its own when it finishes." (more than three
read "A, B, C and N more"; a chat Valo cannot name reads "A chat"). It resumes by itself; never
tell the person to click Clear again. A Clear started during your own turn waits for that turn
to end. An idle retained provider does not pause it, and nothing is killed.
While paused, the row offers **Clear anyway**. Its confirmation, "Clear without waiting?", says:
"A working chat may be using something in Scratch right now, and could lose it. While a chat is
working, git folders and anything with activity in the last 10 minutes stay. Anything else a
chat still needs may be deleted." It opens on **Keep waiting**. Main accepts it only for the
Clear that is paused right now (it quotes that Clear's id), never during counting or for a
later Clear. After **Clear anyway**, that Clear never pauses again. While any chat is mid-turn
it keeps, whole: any folder holding a `.git` entry (a checkout or worktree such as a release
build, whose sources are old), and any top-level Scratch item with a folder changed in the
last 10 minutes anywhere inside it (read during counting, no extra cost). If Clear is already inside
such a folder (it paused there, or a chat started meanwhile), it backs out and keeps the rest. Elsewhere it keeps
files, links and empty folders modified in the last 10 minutes (one extra check per item, only
then). Whenever no chat is working it deletes normally. The row then says "Not waiting for
chats. While a chat is working, git folders and recent activity stay." The choice lasts for
that one Clear; the next Clear waits again. Older files a chat still needs, outside those
guards, are not protected, and a background build started by a chat whose turn has ended was
never protected by the pause either: "no chat mid-turn" does not mean nothing uses Scratch. Links and junctions
are removed as links; their targets are never followed. A folder swapped for a link mid-clear
is left alone and counted as not deleted; the result then says "Still in Scratch: at least ...".
Files a chat writes while Clear runs are deleted too; a folder that keeps filling stays and is
reported as in use, so "Scratch is cleared." never hides new files. After 60 seconds on one item it shows "One item is
taking a long time to delete..." and keeps waiting. Clear stays locked until it finishes; a
second request receives "Still clearing". Closing Workspace unsubscribes the card; reopening
queries main's retained status and resumes live progress with Clear disabled.
The log records `[Scratch] Clear started` (with the last measurement), `Clear counted`, each
`Clear paused` (chat ids) and `Clear resumed`, `Clear anyway chosen` and `Clear continued anyway`,
and `Clear finished` (counts, failures by group, ms, and `recent=N` when files were kept).
Completion invalidates the remembered size and triggers one fresh measurement, so the size line
shows what is actually left.
A full clear says "Scratch is cleared." Otherwise the result counts what stayed:
"Deleted N items. Still in Scratch: 1 in use or locked." Items kept by **Clear anyway** read "N kept because a chat was working" (a kept folder counts once, so the result says "at least").
Failure groups are "in use or locked",
"Valo was not allowed to delete them", and "could not be deleted". `EPERM` joins the
in-use/locked group; it does not prove an assistant is using the file. That group adds
"Close what is using them and try again."
If every deletion fails, the card says "Nothing was deleted."
The first raw error is behind **Show details**; those details stay hidden in streamer mode.
Streamer mode replaces the entire path with `<data folder>\scratch` and disables **Open** with
the tooltip "Hidden while streamer mode is on". Main also refuses Open in streamer mode.
**Open** creates Scratch if needed. Assistants receive the path as `VALO_SCRATCH_DIR` and
create the folder before writing if it is absent. Scratch stays inside the selected data
folder so an encrypted workspace also covers disposable work.

## Project Shelf

**Project Shelf** sits below Scratch when a project is active. It shows the
size, with details and the review action inside. Its path points to that project's `Project Shelf` folder. Valo creates it automatically for new
and existing projects. If an old project folder has no verifiable identity, opening it in the
installed app lets Valo establish ownership. **Check again** refreshes an unavailable shelf.
Streamer mode hides the project path.
**Review with assistant** closes Settings and adds an editable request to the focused project
chat, preserving any draft. It asks for keep/remove suggestions and a reason for each. The
person sends it when ready and chooses which files to change.

While the shelf exists and is enabled, use `VALO_PROJECT_SHELF_DIR` for reusable maps, research, plans and helpers. The shelf travels
with its project. Progress-tracked plans still belong in `docs/harnesses/`. Normal Git and
indexing rules apply. Deleting the shelf leaves it gone. A project can opt out with a line
reading `Skip Project Shelf` in its `VALO.md`.
