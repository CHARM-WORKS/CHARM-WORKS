# Protection settings

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-protection?ref=gh)

## Protection

Protection is a Settings tab; the left panel's Tools entry only holds **Tool Permissions** (one switch per tool group under **Ask before AI uses this.**) and **Tool Context**. Selecting Protection in the sidebar opens **Off Limits**, but `settings_control` `show` with page `protection` opens the **Protection** sub-tab (the guard switches) directly.

| Page | Topic |
| - | - |
| [Off Limits](off-limits.md) | Set private folders and preset switches |
| [Privacy and Streamer Mode](streamer-mode.md) | Mask private text while sharing the screen |

### Protection

- **Pause safety checks** pauses Valo’s Guards, hooks and hook-driven custom permissions, including always-on checks. Claude-based chats also pause personal, project and plugin hooks. Actions may run unchecked, and some features may stop working. It is a **Pause** button, not a switch (a switch's "off" position read as "safety off", and people turned it on to restore the checks). The **Continue without checks** button in the **Broken safety checks are blocking** pop-up starts this same pause; see [when a safety check fails](guard-providers.md#when-a-safety-check-fails). While paused, the button is replaced by **Paused until you restart Valo.** Select **Restart Valo** to restore the configured checks. See [when each provider updates](guard-providers.md#session-pause-across-providers).
- **Guards** — six switches, in this order: **Untrusted Install Protection** (Pro), **Dangerous Command Protection**, **Destructive Delete Protection** (see [deleting files](delete-files.md)), **Valo Data Folder Protection**, **Protected Code Files**, **Off Limits**. Each guard has a switch. Expand **Off Limits** for **Edit folders**. Expand the other names for the rules, their limits and assistant actions. Each rule has a control to show its command pattern. See [Guards](guards.md) for terminal coverage. Switching one off is a 60-second pause with a **Keep off** opt-out, except **Untrusted Install Protection**, which stays off until re-enabled
- **Folder access** lists **Allowed Folders** and links to **Off Limits**. In Claude, GLM and Codex, Ask for everything skips its prompt for direct file work in those folders. Claude and GLM also use them in Auto-approve. Gemini adds them to its workspace. Cursor ignores the list. When enabled, Off Limits takes priority in every mode.
- **What's protected** shows how many Guards are configured on. During a session pause, it reads **Guards paused**. Expand it for folder counts and tools set to Ask.

While safety checks are paused, the individual Guard switches look off and are disabled. Saved Guard choices return when Valo restarts.

Open Codex chats pick up individual Guard switches when each chat is idle. A turn already in
progress keeps its current checks. If a 60-second pause expires during that turn,
the Guard returns when the turn ends. **Keep off** cancels the automatic return.
Individual Guard changes take effect during the session.

### Automation

Manage shared hooks (including Auto-Tidy, Valo MemoryCode and Duplicate Detection) and this project's `.claude/hooks/` scripts. Settings search finds every listed hook by name, sentence or script name; while a hook is the best match, the list narrows to the matching hooks with **Show all … hooks** to bring the rest back. During any search, inner tabs with matches turn accent-colored with a dot. The Prefer Valo Search hook was retired on 2026-12-08; Valo removes its script and registration on startup. Expand **Project hooks** to manage registrations. **Hook registration** explains when changes take effect. Switches manage Claude registrations; adding a file alone does not register it. Codex does not mirror project hooks; Valo-owned and Gemini/Cursor bridges cover selected paths. See [guards.md](guards.md) for metadata, always-on exceptions and provider limits

### Sandbox

This tab appears when Sandbox is available.
