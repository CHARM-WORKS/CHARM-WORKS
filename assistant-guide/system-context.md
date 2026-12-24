# System Context

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/system-context?ref=gh)

The advanced **System Context** pill/lens above the chat retains the captured instruction
sections and tool definitions. For counted Claude turns its footer also names **Current chat**,
**Other provider context**, and the total final-pass input. Other provider context means costs
the counter could not identify, not a measured CLI cost. Codex and GLM figures remain estimated;
do not quote estimated rows as measurements. Tools waiting under **Loaded when needed** are
not counted as context.

For Codex, the pill shows an estimated starting total (`~`) once the chat's first request goes out,
and the panel lists Codex's instructions, skills, permissions, subagent rules and tools beside
Valo's own rows. Chats that never had their first request measured show no number on the closed pill.

Where System Context lists global and project VALO.md separately, a **Missing** or **Empty**
row identifies the scope and suggests asking the assistant for help. It contributes zero tokens.
Claude and GLM use the file estimate, with a matching Claude capture taking precedence.
Codex uses the file status recorded when that thread started.

The Gemini and Cursor **System Context** panel is read-only. A matching project/chat/provider/native-session
capture shows the exact Valo instructions sent. Without that capture it explicitly shows a
new-chat estimate from current files, not a claim about past input or the provider's entire
private system prompt. A new native session's captured Gemini prefix includes the loader's
suppression status or fallback warning; the Cursor prefix states its native-discovery limit.
Resuming a native session keeps its earlier prefix. A current Gemini suppression skip is
logged even when that resumed model and its historical capture retain the earlier status. These are the
instructions actually sent by Valo, not an inventory of native files the CLI read.

For Local model guidance and editable instruction files, see [shared instructions by provider](context-control.md).
