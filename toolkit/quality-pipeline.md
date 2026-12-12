# AI-Optimized Code Quality: Enforcement Pipeline

> Five focused agents that inspect, reshape, and verify a meaningful code change.

## What this is

The universal style and architecture guide defines the standard. This pipeline
enforces it. Each agent owns one kind of judgment so review does not collapse
into one enormous prompt trying to notice everything at once.

The pipeline can be used in three ways:

1. **Guide first** — ask the implementing assistant to follow the universal
   guide while building.
2. **Pipeline afterward** — let the assistant build normally, then use the
   pipeline to review and reshape the result.
3. **Both** — build with the guide, then run the pipeline as an independent
   final check. This is the strongest default for meaningful changes.

The pipeline is a ratchet, not a repository-wide renovation. It reviews the
changed behavior and affected seams. Unchanged legacy debt does not become part
of every task.

## The five agents

| Order | Agent | Responsibility | Edits? |
|---|---|---|---|
| 1 | Code Reviewer | Correctness, security, contracts, and architectural risk | No |
| 2 | Durability | Future edits, shared state, timing shifts, and drift | No |
| 3 | Organizer | Ownership boundaries, dependency direction, splits, and merges | Only when explicitly requested |
| 4 | Tidier | Imports, comments, naming, navigation aids, and consistency | Yes |
| 5 | Validator | Tests, types, builds, integration evidence, and honest reporting | No |

Code Reviewer and Durability may run in parallel because both report without
editing. Organizer and Tidier run sequentially because they may touch the same
files. If either editing pass changes code, Code Reviewer and Durability inspect
that structural/cosmetic delta before Validator runs against the final result.

The complete copyable prompts live beside this document:

- [`agents/code-reviewer.md`](agents/code-reviewer.md)
- [`agents/durability.md`](agents/durability.md)
- [`agents/organizer.md`](agents/organizer.md)
- [`agents/tidier.md`](agents/tidier.md)
- [`agents/validator.md`](agents/validator.md)

Each prompt contains its full universal responsibility slice. Agents do not
need to reread the entire style guide during a normal review. A project may
derive local variants by adding its own overlay rules without weakening or
copying unrelated roles.

## 1. Code Reviewer

Ask whether the change is correct and safe now.

- Read the changed files in context and understand the intended behavior.
- Trace consumers of changed supported contracts.
- Check security and runtime-boundary validation.
- Check immutable async ownership, spawned-work death contracts, and bounded
  coordinator/queue behavior when those seams change.
- Separate release-blocking defects from warnings and optional suggestions.
- Report findings with exact evidence; do not edit.

## 2. Durability

Ask what innocent future change could silently break this work.

- Map the blast radius of changed exports and contracts.
- Trace shared mutable state, caches, state dependencies, and lifecycle ownership.
- Test assumptions against slow operations, reordered events, and new consumers.
- Look for duplicated authority and synchronization without invalidation rules.
- Check persistence compatibility, interruption recovery, and lifecycle drift.
- Exercise replaced-owner late results, abandoned descendants, and realistic
  concurrency/data growth when applicable.
- Identify silent breaks, time bombs, fragile surfaces, and drift risks.
- Report findings; do not edit.

## 3. Organizer

Make responsibility and dependency boundaries easier to recover.

- Scan the complete touched seam before deciding whether to edit.
- Default to audit; edit only when the caller explicitly requests bounded fixes.
- Stop at a report when scope crosses contracts, runtimes, persistence, or
  uncertain behavior. A thorough audit with no edits is success.
- Place behavior with its owning module.
- Preserve or create supported entrypoints where a real boundary exists.
- Split mixed responsibilities, not files that merely look long.
- Merge fragments that have no independent contract or reason to change.
- Keep adapters, schemas, and runtime boundaries separate when that separation
  protects ownership, translation, or independent testing.
- Recheck callers and evidence after each structural change.
- Keep unchanged legacy debt quiet and never turn ordinary work into a
  folder-wide migration.

## 4. Tidier

Make the changed code read as one coherent system without changing behavior.

- Apply the project formatter and established mechanical conventions.
- Normalize imports, naming, and local code shape.
- Preserve comments that explain reasons, incidents, and rejected approaches.
- Remove comments that merely narrate visible code.
- Repair navigation aids when the changed file genuinely needs them.
- Keep cleanup inside the verified touched seam.
- Stop when cleanup could change timing, control flow, exported types,
  persistence, protocols, or behavior.

## 5. Validator

Prove the final integrated change rather than trusting the earlier passes.

- Run the project-prescribed tests, types, lint, and build checks.
- Match evidence to risk: contracts, runtime boundaries, persistence,
  composition, and integration need different proof.
- Require operation-identity, descendant-cleanup, and sustained-load evidence when
  the change touches those boundaries.
- Check the final diff and resolved dependency graph.
- Report passed, failed, unavailable, skipped, and not-applicable checks
  honestly; unavailable is never a pass.
- Report exact failures and remaining risk; do not edit.

## Project overlays

The universal pipeline supplies roles and sequencing. Each project may add a
small overlay containing its real commands, platform hazards, accepted
exceptions, and incident-derived checks.

Project overlays extend the pipeline; they do not copy and rewrite it. A rule
that applies everywhere belongs in the universal guide or this pipeline. A rule
about one product, framework, device, or repository belongs in that project's
overlay.

## Completion

A pipeline run is complete when:

- review and durability findings have explicit dispositions;
- editing passes changed only their owned scope;
- the final integrated result was validated;
- skipped or unavailable evidence is named;
- no new violation was hidden by widening a baseline or redefining the rule.

The goal is not ceremonial review. The goal is to make the next correct change
local, understandable, provable, and unlikely to break unrelated work.
