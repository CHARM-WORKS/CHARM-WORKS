# Valo Search

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/search?ref=gh)

[Read a chat](#reading-a-chat) · [Find a file](#searching-files-on-disk-disk) · [Index coverage](#how-search-uses-the-index) · [Missing results](#troubleshooting)

**Valo Search is every search in one:** meaning (vectors), keywords (BM25), connections (Nerve
Map, Wiring) and history (Pressure Points), across code, docs, config and chats. Use it first;
it finds what grep and glob miss, measured 2× faster.

## Reading a chat

`read_chat` reads conversation text from a past chat. Pass the full value shown after `id:` as
`session_id`. Copied projects can share a chat ID. Keeping the project in the result ID
opens the copy that matched, even when another project is active. The header states that tool calls,
output and exit status may be partial or absent. A missing error in that view does not
establish tool success. This reader has no complete tool-result view: investigate failures
using the original tool-call details in the originating chat or its saved provider transcript.

To index a project, open Workspace and move the **Code ↔ Map** slider toward Map. For setup, exclusions and freshness, see [Project indexing](indexing.md). For code relationships or maintenance questions, see [Nerve Map](nerve-map.md), [Wiring](wiring.md) and [Pressure Points](pressure-points.md).

## Searching files on disk (`disk`)

> **Off for now (owner, 2026-12-04).** Disk search is hidden from assistants: in the built app it took
> 24–32 s and usually returned nothing, while grep finds the same text at once. A call with `disk`
> is refused with "Disk search is off." Use indexed Search or your usual tools. The section below
> describes how it works when it is switched back on.

`search({ query, disk: {} })` reads the current project's files as they are on disk right now
and returns every line holding the exact text. Use it when the index lags an edit (a pending or
stale freshness footer, a file changed this turn) or when you need each occurrence with its line
number. For meaning, chats, other projects or architecture, use ordinary Search.

- **Arguments:** `query` (one line, up to 1000 characters) and `disk` only. `disk.regex: true`
  treats the query as a JavaScript regular expression (`u` flag); `disk.glob` narrows
  project-relative paths, e.g. `src/**/*.ts`. Any other Search option is rejected.
- **Scope:** the one project folder this chat's tools started in, minus any other Valo project's
  folder nested inside it. Never other folders, projects or drives. Links, junctions and hard
  links are not followed. Offered only on Windows x64, for projects on a local NTFS drive.
- **Always skipped:** Off Limits paths, Protected Folders, hidden files and folders (`.env`,
  `.git`, `.claude`), root `.gitignore` and `.valoignore` matches, generated folders such as
  `node_modules`, `out`, `dist` and `build`, `.txt` and `.jsonl` files, binary file types by
  name (images, audio, video, fonts, archives, executables, `.pdf`, databases, model weights),
  and chat stores. These read exactly like missing files, by design: never conclude from an empty
  result that a file or word does not exist. Files over 1 MB, other binary content (a NUL byte)
  and text that is neither UTF-8 nor UTF-16 with a byte order mark are also skipped, and add
  `unsearched files or limits`.
- **Guards:** Off Limits, Protected Folders and the skip rules are checked inside Valo on every
  file and folder before it is opened. The full read Guards (the ones a `Read` of that file
  would run) run only on files whose text matched, before any of their text is returned. A file a
  Guard refuses contributes no rows; the other files' rows stand, and `reasons` gets
  `files refused by Guards`. Each such reply is logged as
  `[DiskSearch] withheld reason=guard refused files=<n>`. Until Valo restarts, a refused file
  is skipped like a missing one, so later searches never ask its Guards again (and cannot learn
  whether it matches). A Guard run that fails, times out or is cancelled leaves the file
  unchecked: no rows from it and `unsearched files or limits`. A timed-out file is also skipped
  until restart. A `*` Guard runs once per matched file, as a `Read` of it; a Guard naming read
  tools runs once for each tool it names, with that tool's input.
- **Limits:** about 20,000 files and folders, 128 MB read, 100 matches or about 24 KB of rows.
  Long lines come back as a 300-character excerpt (`excerpt: true`). One disk search per chat
  and four across Valo at a time; more return `busy`. The walk stops after about 11 seconds to
  leave time for Guards, which check matched files one at a time (about half a second each).
  If time runs out, use the returned matches and read the reason for how much work remained.
  An unfinished directory walk can give a lower bound only. Narrow the glob to search a
  remaining area. The main log records elapsed time, file counts, released matches and reason
  under `[SlowOperation]` with phase `disk-search`.
- **Reply:** JSON with `source: "disk"`, `coverage: "incomplete"` (always), a `summary`,
  `reasons` and `matches` (`path`, `line`, `text`, `excerpt`). `reasons` always holds `policy`.
  Counts of files not fully searched, `output limit`, `unsearched files or limits` and `files refused by Guards` mean the matches
  shown are real but not all. Any other reason is a refusal and comes with no matches.
- **Refusals,** each logged as `[DiskSearch] refused reason=<tag>`:
  - `approval required`: the chat is in Ask mode, or a saved rule covers Search, a file read or
    text-search tool (`Read`, `read_file`, `read_lines`, `Grep`, `Glob`) or a whole Valo tool
    server. Any rule scoped to one of those tools, such as a deny on `Read(./.env)`, counts too.
    Disk search never asks; the person's setting stands. Use indexed Search, or ordinary tools
    that ask as usual. Do not route around it.
  - `denied`, `guard refused`: a saved deny rule or a Guard on Search itself blocked the search.
  - `identity unavailable`: Valo could not confirm this chat and its project folder.
  - `invalid arguments`, `busy`, `timeout`, `cancelled`, `worker unavailable`, and
    `permission unavailable`: a permission setting, Off Limits or an ignore file changed during
    the search, or Valo could not read them, or the drive is not local NTFS.
- **In Chain-Tools:** `search({ query, disk: {} })` runs through the same checks. A refusal does
  not throw; the script gets the same JSON, and the header counts the call as refused.

## How Search Uses the Index

Search scope follows the same project ownership for the person and the assistant:

- In the Folders panel, **Search all projects** widens filename, Code, Docs, and project Config
  results together. Every widened project-owned result is labelled with its project and opens
  from that project's folder, not the folder currently visible in the panel.
- In the assistant search tool, `project_scope` chooses how far a search reaches. The project
  list is the set of projects the person has in Valo right now (their project tabs); a project
  they removed from Valo is no longer in it, but its chats are kept.
  - `"project"` (the default when omitted): exactly the current Valo project.
  - `"open"`: every project in the project list, for every project-owned source (Code, Docs,
    Config, and chats).
  - `"all"`: `open`, plus the chats of projects that are no longer in the project list. Only
    chats widen this way; the Code, Docs, and Config of a removed project are not searched.
  - `projects: [...]` selects projects from the list explicitly and overrides `project_scope`.
    It cannot name a removed project.
- Widened and explicit results are labelled with their project. A chat whose project is no
  longer in the list has no project name or ID to show, so its label is
  `not in project list — folder: <name>`. Use its full result ID here too.
- Every chat search states its coverage in a `[Chat scope: ...]` line above the results. Each
  group it lists as not searched is followed by the scope that would include it:
  `[Chat scope: 7893 of 9000 known chats. Not searched: 818 in other open projects (project_scope: open); 289 outside the project list (project_scope: all).]`. A search that left nothing out says `[Chat scope: all 9000 known chats.]`. When a chat the person remembers does not turn up, read that line before
  concluding it does not exist, and search again with the scope it names.
  - `No scope reaches N indexed chats with no chat record.` at the end of the line counts
    old search entries whose chat Valo no longer lists. No `project_scope` finds them, so a
    chat can be missing from results for that reason too; say so rather than "it does not
    exist".
  - `[Chat scope: NOT SEARCHED - ...]` means no chat search ran at all (the search database
    did not open, or this session has none). An empty chat result under that line is not
    evidence about any chat. The same holds when there is no scope line and the Chats section
    says `Chats: NOT MEASURED`: Valo could not read its list of chats for that search.
  - `Indexed chats without a chat record: NOT MEASURED.` means only that side count failed;
    the searched and not-searched numbers before it still stand.
  - `[Chat scope: every indexed chat. This session has no project to filter by.]` appears in
    a chat that belongs to no project: nothing was filtered out.
  - With `projects: [...]` the hints read `(project_scope: open, without projects)`: remove
    `projects` when widening, because it overrides `project_scope`.
- For short queries such as `c7`, symbols such as `<3` and `?!`, or a phrase such as
  `thank you <3`, the tool and Chats panel automatically look for the typed characters in
  saved titles and indexed message text. Long chats contribute their beginning and end.
  The tool gives the next `offset` when more matches can be shown, up to 50. The panel
  can show up to 200. Ordinary questions ending in a question mark still use word search.
- Word searches in the assistant tool return two lists:
  - `Chats containing your words [1-3 of N]` lists chats whose indexed text holds the typed
    words. `N` counts all of them; `offset` pages through them. Three limits on "holds":
    - A word matches word beginnings, so `cat` also finds "category".
    - Words must have two or more letters or digits (any script). Common words such as "the"
      are skipped when the query has other words. Skipped words are printed after the count
      as `(not looked for: ...)`; a chat listed then holds the remaining words only.
    - A long chat is indexed by its beginning and its end, so a word from the middle of a
      very long chat is not found. `read_chat` reads the whole chat.
  - Order in that pile: a chat named what was typed, then a chat holding the whole typed
    phrase, then chats holding every word above chats holding only some, then keyword rank
    with lifts for proximity and recent activity in the calling chat's family. `[EXACT]` means the transcript was read and the phrase
    confirmed. `[SOME OF THE WORDS]` means fewer than five chats held every word, so the
    search widened to chats holding any of them.
  - `Chats containing your words: NOT SEARCHED (...)` means the word search did not run:
    the query had no searchable word, or the search failed. It does not mean no
    chat holds the words.
  - `Chats related by meaning, not listed above` lists up to three chats that resemble the
    query, with `[NN% similar]`. These are guesses by meaning, not word matches, and they come
    on top of `max_results`. One tagged `[ALSO HAS YOUR WORDS, further down the list above]`
    is also in the word pile, past the page shown; `[ALSO HAS SOME OF YOUR WORDS, ...]` marks
    one that holds only some of them. This pile appears on the first page only. Its header
    ends with how many chats meaning search covers, so "none" from a thin index is visible.
  - `Chats related by meaning: NOT SEARCHED (...)` means meaning search did not run for
    that search. The word pile does not depend on it.
  - Use `chat_range` with `scope: "chats"` for the past day, week, or month (30 days).
    Both lists and exact-text searches use the same range. Valo uses the card's last activity,
    then the newest conversation turn recorded by the search index, then the creation time.
  - Your own chat, its minis, parent and siblings can rank higher when they match. The
    percentage beside a meaning result still shows its similarity to the query.
  - A chat's vector can represent its title, opening and ending, or a bounded portion of the
    indexed conversation text. For a detail from the middle, try distinctive words from it.
- The person's own Chats panel is narrower than `"all"`: its **All projects** tab lists and
  title-searches only chats of projects in the list. Its content search can show a hit from a
  removed project, but that row cannot be opened. To get such a chat back in the app, the
  person adds the project's folder to Valo again.
- Code and Docs results come one line each: the path plus one sentence of the file summary or
  doc text, preferring a sentence holding a query word, at most 160 characters. An ellipsis
  marks a cut, and a section with any cut says `one line each, full: true for whole` in its
  header. `full: true` returns whole code summaries with their tags and 200-character doc
  snippets. Ranking, markers, counts, freshness and paging are the same either way.
- Assistant-facing project listings, result labels, and freshness footers show all three facts:
  the cosmetic display name, the primary folder basename, and the stable project ID. For example,
  `M — folder: mango-dex — ID: project-1782562749133`. The stable ID is the unambiguous choice
  when display names or folder basenames repeat. Human project tabs remain the short cosmetic name.
- Global `~/.claude` Config is always global. It remains searchable and is labelled
  `global ~/.claude`; Valo never pretends that it belongs to the current project.

When the assistant searches for code, a keyword score is built from three base signals:

| Signal | What it does |
| - | - |
| **Keywords** | Matches query words against file summaries and paths |
| **Tags** | Matches against semantic tags like "auth", "routing", "websocket" |
| **Importance** | Files that are imported by many other files rank higher (like a hub) |

For a single code-shaped identifier such as `getProjectSettings`, Code and Docs check current
source in indexed files. They put case-sensitive whole-identifier matches first, one result per
file. Docs checks the entire Markdown file, including text beyond its keyword index. Wrap a
plain identifier such as `open` in literal backticks in the query to request the same check.
Follow the normal offsets to reach later matches and then related files. Search reports when
the source check is incomplete or unavailable.

There's also a semantic layer — file summaries are embedded as vectors and fused with the keyword results, enabling meaning-based search (finding files about "authentication" even if the word doesn't appear literally). Meaning search uses a local SQLite vector store, separate from chat-history storage. If the model or relevant vector scope is not ready, search continues with keyword results and reports semantic unavailability or rebuilding. Unexpected embedding, database or scoring errors preserve keyword results but report `semantic failed`; that is a failure to investigate, not evidence that there were no matches. A planned embedding-service stop reports unavailable, and a later query can reconnect after service restart. This vector store and its statuses are unrelated to moving chats to SQLite history, which happens on its own while Valo is idle.

Docs search ignores generated copies under `out-build/` and `out-release/`; the authored file is
the useful result, not every packaged snapshot of it. Hybrid search still keeps weaker discovery
results available, but labels hits below the strong-result band as **LOW CONFIDENCE** so an
assistant can spend context on the best evidence first without mistaking a wide semantic net for
equally strong matches.

Each Docs and Config indexing pass removes files confirmed missing from both keyword and semantic
search, within that project's scope (or the global config scope). An incomplete directory scan or
an access error keeps the existing entries. An unavailable project root also keeps its index.
Deletion checks run during indexing, so a file deleted afterward can remain in results until the
next pass; searches do not check every result against the filesystem on each query.

The freshness line measures only folders that actually own a codebase index. Extra project folders
can remain searchable as Docs or Config without making a healthy indexed root report
**NOT MEASURED**.

## Troubleshooting

### Chat meaning-search coverage

After a completed indexing pass, a log-only
`[Semantic] Chats without meaning search: <count>` line counts chats without a content
meaning-search vector: confirmed conversation content waiting to be indexed, plus sources that
cannot be read or validated (including missing transcripts). These unresolved sources count as
gaps, not confirmed empty chats. Orphan search rows with no matching card, missing cards, and
chats observed to have no indexable content are excluded. Exclusion does not delete or migrate anything.

Sources changed during the pass are pending a settled attempt and excluded from that count;
they do not make every other chat's measurement unknown. Sources skipped by a saved retry hint
are classified through the background reader once this launch needs them, then reused while
their stamp stays unchanged. No conversation parsing is added to the main process.

Coverage is **unknown** until a pass can complete and measure it, or when the store/measurement
fails. The log uses `unknown`, never zero, for unknown coverage, and only logs when the value
changes. There is no coverage banner or toast. A measured zero does not prove that the whole
chat corpus is complete or searchable, and pending live changes are not included.

A chat waiting for meaning search **may** still match by title or exact words through keyword
search; do not promise that it will. Project code indexing does not repair chat meaning search.

For a Settings request about missing chats, start with chat search, which is separate from
the project's code index. Offer to check the search words, project scope, and whether the
chat is archived; ask for one example of a chat they expected to find. The code-index tool
does not rebuild chat search. Check which chat-search repair controls are actually available
before promising a rebuild, and keep the person talking while you narrow the cause. Never
delete a chat or its transcript to repair a search result.

**Search tools are missing from a chat (often right after installing or updating)**

- Search runs on its own database engine, which Valo prepares in the background when it
  starts. Opening Valo and chatting never wait for it, so a slow or failed preparation cannot
  hold up conversation. A conversation process that starts
  before the engine is ready, or after preparation failed, starts without the Search tools.
  Your instructions then list **Valo Search** under *Tools not loaded in this chat*, with the
  reason (still being prepared, or failed validation or repair).
- That process keeps the tools it started with. Search can join on a later conversation start,
  such as a new chat or a later restart, once preparation has succeeded. Valo never restarts a
  running chat to add it. Before saying they are still missing, check your own tool list (or
  tool search) for the `valo-index` Search tools in this chat.
- New Windows installers include a ready-checked copy of the engine, so preparation normally
  uses that local copy instead of downloading. Mac and Linux builds, and any copy that fails its
  check, fall back to a copy an earlier Valo version prepared, then to downloading and installing
  the one engine version Valo is built for.
- The prepared engine lives under `.native-modules/search-<id>/` in the `Valo System` folder of
  Valo's data folder (see [data.md](data.md)). Never delete it to "fix" Search: a running Valo,
  CLI or Search process may still be reading it. If preparation keeps failing, check the logs
  (`/valo-logs`) and report the recorded failure in plain words.

**Code search returns no results or bad results**

- Check if the project has been indexed (look for `.valo/codebase-index.json`)
