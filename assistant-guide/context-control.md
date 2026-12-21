# Shared instructions

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/context-control?ref=gh)

Valo has one rulebook for every AI: the global `<DATA_DIR>/VALO.md` and the project
`<project>/VALO.md` for cloud chats. Valo creates both automatically: the global one at startup and
a project one whenever a project is created or opened, if the file is missing. It never overwrites
an existing `VALO.md`, never edits `CLAUDE.md` or `AGENTS.md`, and a refused write is only logged;
the project and its chats open regardless.

A new project gets an empty `VALO.md`. If the project root already has `CLAUDE.md` and/or
`AGENTS.md`, the new file instead names them and asks the assistant to read them, offer once to
move those rules into `VALO.md`, and then replace those lines with the person's choice. Valo never
copies native rules itself. The people Valo is built for move their `CLAUDE.md` and `AGENTS.md`
rules into `VALO.md`, and Valo does not sync between them. People with other setups can arrange
their own.

Valo captures both files as they are and delivers them directly to Claude, Codex, GLM, Gemini and
Cursor. The shared instruction text includes only nonempty files. An omitted heading alone cannot
distinguish a missing file from an empty or unreadable one.

Claude and GLM suppress native User/Project/Local `CLAUDE.md` discovery through Claude's supported
`claudeMdExcludes` setting while preserving managed policy, hooks, settings, auto-memory, skills,
and agents. Codex uses its request proxy to remove stock AGENTS discovery on a proven request shape.
Native instruction files remain provider-owned files on disk, not shared authorities.
If Codex's proxy cannot prove the discovered AGENTS envelope, it leaves the request alone;
native instructions can remain beside the shared files in that degraded case.

Gemini CLI 0.64.0 has no configuration switch that independently disables native instructions:
`context.fileName` adds filenames to `GEMINI.md`. Valo uses a version- and signature-checked
process loader to suppress global, project and nested discovery of those files. It preserves
native bytes, settings, hooks, extension instructions and automatic `MEMORY.md`. An unknown
version or changed implementation skips suppression and logs the reason. A resumed session
can still retain instructions received before the loader was installed.

Cursor has no proven independent exclusion for native instructions in ACP. Its `AGENTS.md`,
`CLAUDE.md`, `CLAUDE.local.md`, `.cursor/rules` and legacy `.cursorrules` may load in addition to
Valo's shared instructions. Valo preserves those files and the real working directory; it does
not disable settings or ignore rules to hide them. Explain this provider limit when native
rules conflict. Native files never become shared Valo authority. Exceptional model tuning
belongs in per-model prompts.

Gemini and Cursor receive Valo's app prompt,
shared instructions and visible skill catalog before the first prompt of each native ACP session.

Local chats use separate compact or verified focused-tool prompts; they do not automatically
receive those global/project `VALO.md` files, cloud memory, or the cloud app prompt. Local System Context shows an estimate for the exact chat's selected model: its model prompt, plus the
focused Local instructions when that model has a verified tools profile. The pencil edits
that model's guidance, **Global VALO-LOCAL.md**, or **Project VALO-LOCAL.md**. The two files
start empty; saving creates them in the Valo data folder or project root. They never import
cloud instructions automatically. Specialized model guidance is stored separately from cloud
model overrides. Cloud model names are reserved and cannot be selected as Local tags.

Edits apply on the next Local message, including in existing chats. Empty rows keep their
pencils. Reopen the panel after changing models to refresh it; if a file or model changed
while its editor was open, reopen before saving. This is an estimate, not a captured Ollama
request. Do not tell users to edit cloud `VALO.md` to change a Local chat.

For the panel’s captured and estimated input, see [System Context](system-context.md).
