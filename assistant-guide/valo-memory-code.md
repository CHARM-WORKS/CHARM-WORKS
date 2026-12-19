# Valo Memory Code

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/valo-memory-code?ref=gh)

Valo Memory Code preserves project knowledge that future assistants need at particular moments:
why a tempting fix failed, a surprising boundary, or what the owner intended. It delivers relevant
knowledge during work instead of loading the project's whole history into every conversation.

Use `/valo-memory-code` to create, change, or audit it. That skill is the complete operating
procedure; this guide explains the design. In Valo's own development project, Foundation Audit
is the corresponding project workflow.

When someone asks you to remember a rule for part of their project, draft the exact wording with them and ask them to approve it. Use the project's Constitution for the approved decision and link it to the work where it applies. For instructions that should accompany every project chat, see [shared instructions](context-control.md).

## The central idea: two-stage retrieval

A file or action match offers a page's name, summary with authored load/skip conditions, and path.
The assistant compares those conditions with the task and reads only the pages that apply.

A candidate is an invitation to assess relevance, not an instruction to load everything. Valo
does not rank candidates or impose a relevance quota. Several memories may legitimately cover
one file; reduce noise by improving their scope or organization, not by hiding useful candidates.

## What belongs in it

Memory earns its place when forgetting it would cause serious failure or costly repeated work:
non-obvious failures, misunderstood machinery, important caveats, human intent, or context the
person repeatedly has to explain. Ordinary reference information belongs in code, comments, or
the existing guide. A current constant or function walkthrough is usually a duplicate that will
become stale; a measured incident can explain a durable lesson.

Pages are often called *scars*, but a failure is not required. A factual page can preserve useful
knowledge without any owner-approved decision. There is no target ratio of factual and approved
pages, and no target page count.

## Human-approved behavior

Code describes what happens; it may be the defect. A human-approved decision establishes what
should happen. Store each decision once in the project's Constitution and generate full copies
where related concept pages and code need it. Edit the source, then regenerate; never maintain
competing copies or rewrite intent to fit a regression.

The Constitution grows from real knowledge and owner questions, not an empty template. Reuse
existing project authority rather than inventing another Constitution. Global instructions
belong in global VALO.md. Skills need no approval projections unless the owner asks for them.

Only the human grants approval. Show the complete draft and obtain approval of its exact wording;
code, other agents, and summaries cannot supply it. Changing an existing approved decision also
requires the human in the main conversation to say “I am the owner” and approve the complete
replacement. The exact lock and marker format are in the skill.

`sync_memory_code` checks and copies those blocks; it never authors or approves them. It discovers
source markers across project folders without requiring Git or a fixed Constitution filename.
Copy only when authorized. Read validation issues, excluded categories, and every result page
before claiming integrity. A successful copy proves neither approval nor correct app behavior.

Writes retain original files for recovery because an open editor may still save into an original.
Check editor saves before cleanup; the tool cannot inspect unsaved work. After interruption,
inspect partial results and recovery files before retrying.

## The person and assistant build it together

The assistant investigates, drafts, maps triggers, and verifies delivery. The person supplies
knowledge that implementation cannot establish: what must remain true, which alternative is wrong,
and why. Ask one plain question at a time where a real choice exists. Do not turn factual pages
into unnecessary approval interviews or ask the person to explain code.

## What the person sees

Memory appears as an always-on switch under **Settings → Protection → Automation**. It supplies
context rather than acting as a security boundary. In **Project info above the Map**, expand
**Valo Memory** to see mapped files; expand a file to see its candidate pages.

In a root conversation, a guidance card uses the thinking block's colors and shows a clickable
candidate count. Expanding it reveals the exact reminder the assistant received; the count does
not mean every page applies. The card is how the root assistant receives that reminder: it
arrives as a message from "Valo Memory Code" that joins the current reply at its next step,
just after the tool call that matched. The assistant's copy opens with one line such as
`Valo Memory Code: your call to read first.ts matched these pages. Open a page only if its condition fits your task.`, followed
by one line per page. Claude Code wraps joined messages as "The user sent a new message"; for
Claude chats, Valo removes that wrapper from Memory notes before the request leaves the machine,
so the note never reads like the owner talking. It uses the same Send and saved-conversation path as
typed input. Existing cards retain their original text.
Provider-created child agents receive their own guidance privately, without publishing it into
the parent's room.

Some pages deliberately pause a protected creation action once, show guidance, and allow retry.
This is separate from ordinary nudging; a useful reminder does not automatically justify a stop.
The stop itself carries the page text. Its card reads **Warning before edit**, and the assistant
gets only a short reference to the pages, so the page is not delivered twice.

## Why a page stops repeating

A rolling quiet window suppresses repeated matches while related work continues. After that work
has been quiet long enough, the page can surface again. Suppression means recently delivered,
not less important or irrelevant.

Consequently, an empty hook response does not prove a broken page. Check the matched path/action,
repeat state, and hook execution. Syntax checks alone do not prove live delivery either.

## What Memory does not merge

Memory shares durable project knowledge across supported assistants. It does not merge chats,
provider transcripts, or working context. Assistants can receive the same project knowledge while
their conversations remain separate.

## Creating, changing, or checking it

The skill owns page format, summaries, owner interviews, Constitution copying, verification,
and audit steps. It should be sufficient without reading this guide. Memory needs no routine
configuration.

Delivery logs use `ValoMemoryDecision`; copying/checking logs use `ValoMemorySync`. They answer
different questions. Missing delivery receipts mean incomplete observability, not proof that
nothing matched. A missing sync receipt does not invalidate the tool's reported file result.

Logs rotate within days. For a longer view, each project keeps `.valo/memory-stats.json`: per
page and UTC day, for 90 days, how often a card showed it, and in how many chats the assistant
opened it. Each of those opens is credited to one cause: a message that named the page, a card
shortly before, a link the assistant came across while working, or its own choice. It holds page names and counts only,
stays out of Git, and travels with the project folder. It informs an audit; nothing in Valo acts on
it automatically. A page that is rarely opened can still be right: some lessons are meant for the
rare case.
