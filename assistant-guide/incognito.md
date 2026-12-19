# Local Incognito chats

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/incognito?ref=gh)

**Incognito:** the button inside a Local chat opens a fresh Incognito tab in the normal
chat area, with the familiar composer. It is separate from saved project chats. The
local model can be selected before the first message; after that it is fixed for the tab.
Its composer reuses the ordinary model dropdown, restricted to installed local models,
with the same purpose labels and a quiet exact model tag. When **Show chat tabs at the top** is off, the left **Chats** panel has an **Incognito** button for each open private conversation in the current project. Select one to return to it, or use its close button to discard it. If the Chats list is closed, choose **Show chats** in the Incognito header to open it.
Switching chats or projects hides the conversation without discarding it. Closing its
tab, **Close and discard**, renderer reload/loss, or quitting discards it. Closing Settings
does not. Conversation and tool contents remain in memory, outside chat cards, drafts,
search, WAL, recovery copies, and conversation logs. No other chats or project context
are loaded. The private route has no voice, shell, web, or normal chat integrations.

**Choose file to organize** selects an existing `.txt` original and a new `.txt` output.
Both must be outside Valo data, registered project folders, and provider configuration
folders, because automatic file crawling can retain snippets independently of chat history.
There are no temporary file copies. The assistant receives only `source.txt` and
`organized.txt` as virtual names and can use `read_lines` and `arrange_lines` on those
selected files. The original stays untouched; the new output remains after the tab closes.
The same completeness and byte verification engine produces the visible **Valo Check**
receipt; retries stay internal. Stop still shows a successful receipt if the write already
finished. This MVP refuses further turns when its bounded conversation is full.

This is a testing preview: use made-up information, not real passwords, until built-app
canary checks and owner acceptance are complete. The dedicated route verifies local model
metadata before sending text to loopback Ollama and refuses redirects; a loopback address
alone does not prove a model is local. This controls the private route's Valo-owned copies, not operating-system
swap/crash dumps, external Ollama diagnostics, or other software inspecting live memory.
