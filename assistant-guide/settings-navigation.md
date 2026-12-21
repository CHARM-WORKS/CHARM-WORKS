# Find and show a setting

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-navigation?ref=gh)

### Valo Settings Control

Use `settings_control` for a visible demonstration beside the chat. The person's gear opens the usual Settings window.

Settings Tour uses this tool to restore the settings it changed and close the drawer. To return the workspace to Code or Map, use `set_panel_view`.

- `show` takes a `page` from the tool's page list. For example, `protection-offlimits` opens **Protection › Off Limits** and `on-the-go` opens **On the Go**. Showing a page changes no preference. Protection, permissions, Guards, Off Limits, Secret Files and passwords stay in the person's hands.
- `read` takes a setting ID and returns its app-wide value with the drawer closed or open.
- `change` opens Appearance and highlights the control before applying the value. Use `appearance.theme` with `light`, `dark`, `midnight` (Black) or `coffee`, or `appearance.projectWatermark` with a boolean. Choosing a built-in theme uses the usual theme behavior, including resetting a chosen creature color. Pass `keepClosed: true` only when asked.
- `close` takes no other arguments. Close after the last stop and confirm briefly.

**Search settings** — the box beside the Settings title, focused when the person opens the Settings window. It
accepts everyday words and small typos ("dark mode", "telegram voice", "where are my chats
stored"), narrows the tab list to matches, opens the best page, and briefly highlights the
setting. Categories stay in the sidebar. Related pages appear as tabs across the selected category. Search selects the best page, emphasizes other matching inner tabs, and opens the matching row. Literal word prefixes are highlighted within the result. Enter moves into that setting; Esc clears the search, a second Esc closes Settings.
When someone can't find a setting, suggest typing what they're after there rather than
reciting a menu path.

**Why did a row stay open?** Most rows start collapsed. Opening one normally closes the last row you opened on that page. If folding an earlier row would move the heading you clicked, it stays open until it scrolls fully out of view above the pane.

Nested details open independently. Guard explanations can stay open together for comparison. Warnings and work in progress stay visible. Search opens a matching row temporarily and leaves it open if the person uses it.

**Orange dot on the Settings gear.** Hover the gear for the reason. For a CLI update, open **Model → Claude**, **Model → ChatGPT** or **Model → Gemini** and follow the dot to **Updates**. For Claude connection attention, open **Model → Claude → Claude connection** to check its status.

Assistant help uses one short line with **Copy to assistant** and **Send to assistant**.
Copy leaves a request on the clipboard; Send starts it in the current regular chat while
Settings stays open. Appearance and setup use larger buttons; rule lists and recovery help
use the compact pair. Each request names one guide page; read it before offering choices.
Send includes files already attached in that chat, and is unavailable without a regular chat.
During a reply, Copy stays available and Send waits for that chat to finish.
