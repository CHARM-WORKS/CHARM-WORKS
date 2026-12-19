# Pressure Points

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/pressure-points?ref=gh)

This Pro tool reads current project data and works before indexing. Its locked row appears in Tools → Tool Context.

**Pressure Points** combines six months of git history with each file's structural complexity
to identify maintenance pressure. Unlike the index and Nerve Map, it can answer which files
keep getting reworked.

Every line shows the parts behind the score rather than the score alone — how many commits,
how recent they were, lines added and removed, how tangled the file is, how many files import it,
and whether it's being reworked more lately or less. That matters more than it sounds: a high score
on a file nothing imports is a contained problem, and a lower score on a file forty others depend
on is not.

- **Pressure Points ranks files within Fallow's analysis scope.** A path query for an omitted
  file reports its available Git commit count and marks code shape and rank as unmeasured.
- **Pass a current folder as `path` for six months of Git history.** The count includes removed
  files under that path, across languages. After a split, query the parent that contained the old
  source as well as the new folder. Folder history measures churn only.
- **A shallow git clone understates every pressure score**, and the answer warns you before the
  numbers rather than after.
- **If the analysis can't run at all, the answer says UNKNOWN and why.** It never reports an
  unchecked project as clean.
