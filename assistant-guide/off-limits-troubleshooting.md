# Off Limits troubleshooting

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/off-limits-troubleshooting?ref=gh)

Check the **Off Limits** switch on the **Protection** inner tab before checking a folder row.
The built app, Stable, and Dev Window each enforce their own saved folder switches.
Valo-hosted hooks read the live policy under `VALO_CLAUDE_CONFIG_DIR/guard-policy/`,
so a switch takes effect without replacing a Codex script snapshot. That directory
is separate from the mirrored hook scripts. If a switch and a block disagree, check
the originating instance and its policy publication logs; do not ask the person to
toggle an already-off row. Hooks invoked outside Valo without that environment
variable retain the legacy `~/.claude/hooks/protected-folders*.txt` lookup.

Direct environment and home shortcuts are checked as path operands, with shell quoting
taken into account. Printed paths and recognized search patterns are not file access;
commands inside substitutions and redirection targets still are. This does not establish
coverage for computed paths, arbitrary scripts or persistent shell state. If the check
itself fails, keep protection enabled and help the person recover; disabling a folder row
is not a repair for missing protection files.

Terminal `read`, `list`, `open`, `close`, and `interrupt` requests without command
text do not run Secret Files or Protected Folders command inspection. Execution and
typed input still do. If Secret Files reports it "could not inspect this shell command"
for one of these actions, the installed guard predates this exemption.
A helper failure does not establish that policy files are missing: diagnose the
helper and originating instance before recommending a restart. Retained output
and terminal cancellation remain available without weakening folder protection.

[Folder choices and defaults](off-limits.md).
