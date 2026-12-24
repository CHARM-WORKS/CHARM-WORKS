# Workspace and developer settings

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-workspace?ref=gh)

## Workspace

One tab answers where the user's data lives and whether it is encrypted. It leads with
**Data folder**, which shows the active location. Expand its row for the two choices. **Move my data to a new location…** copies
portable data into an empty folder and verifies it. **Use a Valo data folder I already have…**
opens a completed folder with its own settings on the next launch. The old folder stays in
place. The picker checks the selection before confirmation and reports refusals inline.
**Selected for restart** identifies the committed next location. Finish running chats and
agents first and restart Valo right after. See [data-migration.md](data-migration.md). This
moved here from Account on 2026-10-30, and from Protection → Privacy before 2026-09-23, so
older answers may name those places.

Explain the boundary when discussing data location or encryption: Cursor still stores its
native chats under `%USERPROFILE%\.cursor`, outside the encrypted folder. The Workspace
tab does not relocate those files. See [data.md](data.md) for provider storage details.

For initial setup, see [first-run setup](first-run.md). After Data folder, **Trim older chats after 90 days** controls retention. It keeps the conversation and removes old images, thinking, tool activity and approval records. Favorites keep everything. Removed details cannot be restored. Fresh installs start on. Upgrades without a saved choice wait seven days from the first visible notice. Then come Scratch, Project Shelf and Encrypted Workspace (In development). See [Scratch and Project Shelf](scratch-and-shelf.md) and [Encrypted Workspace](encrypted-workspace.md).

### Task Manager

Open **Settings → Workspace → Task Manager** on Windows. Select a column heading to sort.
Select the arrow for a breakdown or the chat name to visit that chat in its project.
Settings closes when the chat opens. An unresolved name may have no link.
The page refreshes about every five seconds while visible. It lists running assistants
that Valo can match to chats. Sleeping chats with no live assistant have no row.

- **Chat RAM** is already included in **Total RAM**. The expanded **Chat itself** row
  measures the local provider program, including work inside it. Its memory can vary.
- The process count row covers separate processes still linked to the assistant.
  The rows below it split that same total by program name, largest memory first. Don't add
  them to it. Many developer tools run as `node`, so a name may not say which job it is.
  A zero count means no linked processes were observed. Short jobs between readings,
  detached programs and jobs launched elsewhere can be missed.
- **Shared Valo** covers Valo's Electron processes. The interface can serve several
  chats at once. Never divide this number among them.

The CPU and Total RAM headings include Shared Valo and each chat once. Shading shows relative
usage within a column. CPU is a share of the whole machine. Allow a second reading for CPU. A dash means
unknown. RAM is the Windows working set, so adding the rows may count shared pages
twice. This view cannot diagnose Windows kernel memory growth or measure remote AI servers.

When the computer is over about 60% busy, Valo on Windows lets heavy commands started by chats give
way to other programs. This keeps Valo quicker when the CPU is packed; expect no difference under lighter work.
Those commands can take longer while the CPU is full, including long jobs such as training a model.
They still use any idle CPU, and none is paused or stopped. This doesn't help when memory runs out.
There is no setting for it. Logs record it as `[JobPriority]`.

## Dev

Developer settings include **Simulate free tier**, **API Proxy** and **Recipe Health**.
