# The Nerve Map

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/nerve-map?ref=gh)

The nerve map traces function-level connections — who calls what, the blast radius of a change, which types extend which. It's built by parsing source for functions, calls (including React components used as JSX), and `extends`/`implements` relationships, then resolving TypeScript calls. No AI is involved. Large projects can take tens of seconds; heavy rebuilds run in an isolated helper.

Nerve Map covers JavaScript, TypeScript, and Python source selected for its graph. After an
empty result, search source text for the exact symbol to check other languages and excluded files.

For `callers`, `callees`, `blast_radius` and `tests`, repeated names return results by definition.
If they exceed the page budget, page through the definitions and pass one as
`name: "src/main/foo.ts:open"`. A partial match is a lead only. Check the original name with `rg -w`.

Python calls are resolved through the `import` / `from … import` lines Python would actually use
for that call — the caller's function, enclosing functions, then the module — searched in the
project root, and in the importing file's folder when that folder is a plain script folder or a
file there adds itself to `sys.path`. Same-class `self.method` calls and methods handed over as
callbacks (`command=self._start`) count too. A call stays unresolved when it could land on more
than one place, when a parameter, assignment, or loop variable reuses the imported name, when it
goes through a dynamic import, or when it calls a method on an object whose type is unknown. When unresolved call sites share a symbol's name, `callers` and `blast_radius` say
**UNKNOWN**, never "no callers". Treat that as "check by searching", not as dead code.

`callers` lists each calling file once: the calling functions, how many call sites, and their
line numbers (the first six, then a count). `tests` takes a symbol or a project-relative file
path and lists the test files whose proven calls reach it, grouped by hop count (default 3
hops, `max_depth` up to 10). Test files are recognised by name: `*.test.*`, `*.spec.*`,
`test_*.py`, `*_test.py`, `tests.py`, or a folder named `__tests__`. Because the map records
calls only, the answer also lists, in a separate group, test files that mention the name (for a
file: import its path) without a proven call: these may pass it as a value, or mock it. When
neither finds anything, the answer says **UNKNOWN**, not untested.

A rebuild captures every selected file's bytes before parsing and linking. Later saves do
not discard that completed snapshot. Valo compares its source revision with disk afterward:
matching source is **current**; changed source is **saved map**. Concurrent requests share
the active rebuild instead of queuing another rebuild merely because editing continued.

If someone saves a caller file and immediately asks for callers, the text answer can use the
latest readable completed snapshot. Its freshness note reports the number of changed files
and lists up to ten paths. If Valo cannot measure the difference, it says the count is
unknown. A saved map can omit changes to the very symbol being queried.

When edits overtake a heavy rebuild, automatic requests that need another heavy rebuild
share a wait of up to two minutes, then check the source again. Index Project can start a
refresh during that wait.

Map clicks and Project shape rankings still require current-source verification. A saved
snapshot does not authorize those current-only results. Wiring and Pressure Points independently
analyze disk. On a failed rebuild, the previous map remains on disk; eligible text queries can
still use it with a changed-files note.

It lives beside the codebase index at `<project>/.valo/nerve-map.json`, so it travels with the project and can be committed the same way. (It used to live on the local data drive; storage moved into `.valo/` in early June. Old installs are migrated automatically on first read.)
