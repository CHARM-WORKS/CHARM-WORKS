# Using skills and agents

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/skills-and-agents?ref=gh)

> Read this when a user asks what skills or agents are, how to use them, or wants a custom slash command, workflow, or specialized agent.

**Valo Settings** starts in Skills on Free, trial and Pro. Invoke `valo-tour` to open Settings beside the chat and help the person find, understand, or change a setting they ask about. For protection settings, show the relevant page so the person can make the change. On Pro or trial, **Hide from context**, then **Move to More skills** under **Loaded when needed**.

See [More skills](add-ons.md) for featured skills and the items moved there.

## Using Skills & Agents

Type `/` to see available skills, or open the left sidebar and pick **Skills** or **Agents** from its navigation.

Skills are specialized prompts that give the assistant specific capabilities:

| Skill | Providers | What it does |
| - | - | - |
| `/context-trim` | Claude, Codex, GLM, Kimi, Gemini, Cursor | Trim finished work on your own. Summarize from memory, choose whether to copy the person's words or keep only your summary, then continue on the wake or next message. See [Trim and Compact](trim-and-compact.md#trim-your-own-context) |
| `/handoff` | Claude, Codex; Gemini/Cursor skill catalog | Hand off work to a fresh chat tab with full briefing; destination-provider dispatch support is separate from skill visibility |
| `/cross-chat` | Claude, Codex, Gemini, Cursor | Talk to assistants in other tabs using available Valo tools |
| `/valo-search` | Claude, Codex, Gemini, Cursor | Every search in one over code, docs, config and chats: meaning, exact words, connection, history; Gemini needs trusted folders |

Agents are specialized assistant instances for specific tasks — code review, tidying, validation. They appear in the timeline with their name, so you always know which agent is doing what.

Gemini/Cursor's Skills panels support the shared visible/hidden Valo catalog, with provider
headings that explain missing native inventory. Cursor receives native custom-agent delivery; Gemini custom-agent delivery remains
unavailable. Skill visibility does not establish agent support. See
[Creating a Skill](skill-agent-authoring.md#creating-a-skill) and [permissions.md](permissions.md) for ACP
skill delivery and question/plan cards. Trim and Compact are implemented but await live ACP
acceptance, including Compact on a sleeping chat (G12 receipt).

See [Trim and Compact](trim-and-compact.md#trimming-and-compacting-gemini-and-cursor-chats) for how these providers apply a trim.

### Tools

Open **Tools → Tool Context** in the left sidebar to see the active assistant's available tool groups, what each one does, and which groups are hidden from context. The exact catalog differs by provider. See [tools.md](tools.md) for the provider split and the on-demand skill doors.

For scope, file formats and provider delivery, see [Create a skill or agent](skill-agent-authoring.md). For hiding, showing and discovering entries, see [Skill and agent visibility](skill-agent-visibility.md).

## Archiving, Git changes, and separate backup

**An archived skill is still part of its project.** Archiving physically moves its
folder from `Project Skills` to `Archived Project Skills`, inside the same project.
Agents move between `Project Agents` and `Archived Project Agents`. Restore moves
them back. Folder location is the archive state; do not replace it with a flag.

If Git tracks those files, the move appears as uncommitted changes. Git may display
deletions and new files before recognizing renames. This does not mean the skills
left the project or were lost. Archiving already took effect; a commit is not required
to make it work. Valo does not automatically commit the move. Do not hide the Git
changes from the panel or make an unsolicited commit just to clear the count.

### When the user wants archive clicks to leave Git clean

Offer **backup outside the Git repository**, while keeping the real folders in the
project. GitLab, for example, has Generic Package Registry storage independent of
its Git repository. Not tracking files in Git does not mean they cannot be backed up
to GitLab. Other backup destinations are possible; do not require users to adopt
GitLab, create an account, or upload anything without their choice.

The user's assistant can handle this as a one-time setup for that project:

1. Agree on the backup destination and when backups run. Reuse the project's existing
   backup workflow instead of adding a skill to routine context or inventing a sync service.
2. Back up all four folders together, including supporting files and their active/archive
   arrangement. Use Keyguard for credentials. Keep the recovery helper and instructions
   outside the folders that will stop being tracked.
3. Download the backup into a separate location and verify its restored files before
   changing Git tracking. A successful upload alone is not recovery evidence.
4. With the user's authorization, stop tracking only those folders, keeping every local
   file intact, and exclude them from future Git additions. This is one migration commit
   for already-tracked files, not a commit per archive click. Preserve unrelated staged work.
5. Verify the files still exist, the backup matches, and Git reports no changes for them.
   Record how a fresh checkout restores the folders and reinstalls any local Git exclusions.

After setup, archiving still moves files normally. Backup runs at the agreed time;
do not claim every click is immediately saved remotely. A Git clone alone no longer
contains these folders, and local-only storage does not protect against disk loss.
Valo Search indexes active and archived skill rooms, including skills excluded from Git.
If a search result is missing or stale, check the index freshness and inspect the real
skill rooms before concluding a skill is absent. Exclusion from Git never authorizes
deleting or hiding its panel row.

This is optional assistant-assisted setup, not a built-in cloud-backup service. Keep
the ordinary folder-moving design when the user prefers it; explain the Git consequence
briefly instead of turning an archive question into a mandatory storage migration.

## Deleting Skills & Agents

Use the **trash button on the item's row in the Skills or Agents panel**. It
moves the custom `SKILL.md` or agent file to the operating system's trash, so
the user has a recovery path. Do not begin with `rm`, `Remove-Item`, the
`delete_files` tool, or any other manual delete.

For Valo skills, the panel also records the folder slug and display name as deleted
catalog entries. That tombstone prevents stale in-memory CLI metadata from
putting the deleted skill back into the panel. If the user restores the file
from the system trash or deliberately recreates it on disk, the next disk load
self-heals the tombstone.

Deletion does not rewrite a provider process that is already running. Claude
and Codex cache skill/agent discovery for the life of that process, so an old
name can remain usable in the current chat. Open a new chat and send a message
to start a fresh process. Codex and Gemini both refresh the shared `.agents/skills`
projections before discovery. Cleanup removes untouched projections whose canonical
Valo source is gone, including older generated project copies with a
`.valo-workflow-projection.json` and a proven-missing `.claude/commands/<slug>`
or `.claude/skills/<slug>` source. Edited and unowned copies remain. Historical
`.valo-claude-skill.json` migration evidence retains its separate replacement-proof
requirement and never appears as provider-native panel inventory.

If an item comes back after an app launch, find the surviving source instead of
deleting another mirror:

- A product skill or agent is authored in the app source under
  `resources/skills/` or `resources/agents/`; deleting only a deployed
  provider projection lets the bundle restore it.
- A global Valo skill or agent is authored under the Valo data folder's
  `Global Skills/` or `Global Agents/`.
- A project Valo skill or agent is authored under that project's `Project Skills/`
  or `Project Agents/` folder.
- An agent that returns after deletion may still have a copy in a legacy
  `.claude/agents` room, which Valo also reads.
- A generated `.agents/skills/` directory is a Codex projection, not the source.

Manual filesystem deletion bypasses the panel's trash workflow and the
deleted-skill tombstone. If it already happened, refresh the panel and start a
new provider process; use the system trash to recover only if the deletion tool
actually placed the file there.
