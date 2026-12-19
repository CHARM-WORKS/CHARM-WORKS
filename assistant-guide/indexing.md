# Project indexing

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/indexing?ref=gh)

When you click **Index Project** in the map panel, Valo sends every file to a fast AI model from your connected provider (Claude Haiku 5.5, or `gpt-6-luna` on Codex) that reads the code and writes a one- or two-sentence summary plus a handful of tags for each file. These summaries power smarter search — Valo can find files by *what they do*, not just what they're named.

The Map shows the following index and lookup states.

- **Indexing is a Pro feature.** A user without Pro gets a trial prompt instead of an index.
- **The button returns when Valo measures files waiting to be indexed.** A measured-current
  project shows **Indexed ✓**. If freshness cannot be measured (for example, a non-Git
  project), Valo says **Index exists** and leaves the **Index** button available, rather than
  claiming the index is current. The waiting count sits beside **Index**. Its label starts
  taking on the accent color at 25 files and reaches full accent at 75. At 150, the Map
  adds **Index out of date** to an existing index.
- **Finding related files…** means the Map is looking up files to highlight for an assistant
  query. **Related files may be out of date** means the connection data is stale.
  **Related files unavailable** means the Map could not show the lookup result. During indexing, the Map shows indexing progress instead.

Indexing refreshes the codebase index, Docs/Config search, and the Nerve Map. Editing during the run
can leave the Nerve Map as a completed snapshot with newer changes excluded.

## Exclude Files or Folders

For generated output, logs, shards or samples, edit **`.valoignore` in the indexed folder's
root**, then call the `index` tool (or click **Index Project**). No settings or Git repository
are required. Preserve existing rules and add one relative path or pattern per line:

```gitignore
robot-output/
samples/huge-sample.txt
*.generated.json
```

Use gitignore syntax with forward slashes: folder paths, globs, `#` comments and `!` negations.
Only the root file is read; each indexed folder has its own. Re-include an excluded parent
before re-including a child. Negations do not override built-in filters or `.gitignore`.

Exclusions apply to Code, Docs, project Config, and Nerve Map source discovery. Re-indexing
removes old entries from keyword and semantic file search and rebuilds the Nerve Map. Until
that refresh finishes, saved results can still include excluded files. Removing a rule allows
eligible files back on the next indexing pass.

Files stay on disk, remain accessible to ordinary file tools, and keep their existing Git
backup rules. This is an indexing preference, not an access restriction. Chats and global
Config are separate search sources and are unaffected.

Prefer `.valoignore` for Valo exclusions: `.gitignore` alone does not cover Docs/Config search.

## Where the Index Lives

Two files live **inside the project**, in a `.valo/` folder:

- `<project>/.valo/codebase-index.json` — the file summaries and tags
- `<project>/.valo/nerve-map.json` — the function-level call graph

Both can be committed to git — clone on a new machine and search works immediately, no re-indexing — and both stay with the project rather than a specific computer. (The semantic vectors are a third piece, kept on your local Valo data drive; they rebuild on their own and aren't part of the project.)

> **For the assistant:** tracked `.valo/codebase-index.json` and `.valo/nerve-map.json` are project data, not build output. Preserve and commit their changes. Never restore, checkout, delete, or gitignore them just to make the working tree look clean. Untracked caches are local machine state and can be left alone.

## How to Index

1. In the right panel, open **Workspace** and move the **Code ↔ Map** slider to **Map**. The index control sits at the map’s top-right edge.
2. Click **Index Project**. The first-time confirmation card opens below the button, aligned to its right edge. Click **Index Project** in the card to start. Checking **Don't show this again** before confirming makes future clicks start indexing immediately. No setting brings the card back.
3. During a run, **Stop indexing** stays at that edge. **Scanning…** appears below it, followed by **Indexing X of Y files**. Between runs, the status lines share the same right edge. When files are waiting, their count and the searchable-file summary appear beneath **Index**.

Indexing is incremental. If you've indexed before and only a few files changed, only those get re-summarized.

Change detection is content-based, not clock-based: in a git project Valo asks git what changed, then confirms with a hash of the file's actual contents. (Timestamps are used only as a same-machine shortcut to skip files that clearly haven't moved.) That means renames, moves, and copies between machines are all handled correctly — a file whose contents are unchanged is never re-summarized just because its timestamp shifted.

## Troubleshooting

**Indexing seems stuck**

- Check the progress counter — large projects (1000+ files) take several minutes
- You can stop and restart indexing from the map panel

**Index seems stale after major code changes**

- When Valo measures pending work, the map shows **Index** and the number of files waiting.
  Click it to refresh those summaries.
- A non-Git project cannot use Valo's cheap Git freshness check. The map therefore says
  **Index exists**, explains that freshness could not be measured, and keeps the **Index**
  button available. It never treats an unknown result as a green current check.

**`.valo/` folder appeared in my project**

- This is normal — Valo stores the codebase index and nerve map there
- **Committing them is the recommended setup.** Clone on another machine and search works immediately, with no re-indexing and no Pro requirement to rebuild it. Once tracked, Valo commits changes to those two files automatically. Overlapping requests in one project share the commit work. If another Git operation holds `index.lock`, Valo retries four times over about four seconds. Other failures or exhausted retries are logged; files remain saved on disk. Never delete another operation's Git lock to force a commit.
- If you'd rather not track them, ignore the folder's contents but keep the two files out of the ignore rule, e.g. `.valo/*` with `!.valo/codebase-index.json` and `!.valo/nerve-map.json`. Ignoring `.valo/` wholesale is the one option that quietly loses work — an untracked index vanishes on a clean checkout
