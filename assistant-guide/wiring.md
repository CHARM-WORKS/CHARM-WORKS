# Wiring

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/wiring?ref=gh)

This Pro tool reads current project data and works before indexing. Its locked row appears in Tools → Tool Context.

**Wiring** answers how files are connected to each other:

- Which files import each other in a circle. A circular import is a knot — change one file in the
  loop and the others can break in ways that don't show up until the app runs.
- Whether a file reaches into a part of the app it isn't allowed to touch. Valo's own code is
  split into zones (main, renderer, preload, shared…), and some zones must never import others.
- For a single file: its zone, which zones it may import from, and the loops or violations Wiring
  can verify. Check before adding an import or moving a module.
- **Wiring excludes test files.** A finding about one never appears, so "no violations" means
  "none in production code", not "none anywhere".
- **The project-wide loop list is a sample, not a count.** The engine lists at most 20 chains per
  knot (a group of files that import each other in a loop) and stops early in a big knot. Removing
  an import inside a knot can leave the list and its number unchanged, so an unchanged number
  never proves a refactor did nothing.
- **Compare one file before and after removing an import.** File mode groups loop paths by the
  first import after the queried file. Check that the old path used the removed edge. Other
  loops can survive the edit. Wiring combines the engine's sample with a bounded search of
  static relative imports in the production file list (up to 512 files, 64 KiB per file and 8 MiB total). An empty list leaves other loops possible.
- **If the analysis can't run at all, the answer says UNKNOWN and why.** It never reports an
  unchecked project as clean.
- **Wiring reads JavaScript and TypeScript imports only.** Asked about a Python (or other) file,
  it says so directly instead of running a check that cannot work. Cycles and boundaries in a
  mostly-Python project cover only its JS/TS files.
- **Import edges cover module connections.** Search source text for filenames and symbols to find
  shared scope, files assembled from parts, or files read by name.

Zones come from a project's own configuration. A project without one still gets loops and
pressure points; it just reports zone rules as unconfigured rather than inventing them.
