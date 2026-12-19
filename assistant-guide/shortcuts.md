# Keyboard Shortcuts

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/shortcuts?ref=gh)

> For the assistant: the defaults below are the real contents of `DEFAULT_KEYBINDINGS`. **Send is plain Enter, not Ctrl+Enter** — holding a modifier makes the match fail, so Ctrl+Enter does nothing at all. Don't tell a user otherwise.

Valo shows `Ctrl` on Windows/Linux and `Cmd` on macOS for the same binding — one shortcut, two labels. These are the defaults, all rebindable in **Settings → Shortcuts**:

## Chat

| Windows / Linux | macOS | Action |
| - | - | - |
| **Enter** | **Enter** | Send message |
| **Ctrl+N** | Cmd+N | New chat |
| **/** | / | Focus input |
| **Escape** | Escape | Dismiss (closes menus, exits zoom). It never stops a chat — only the Stop button does. |
| **Ctrl+K** | Cmd+K | Clear chat (deletes this chat's transcript from disk) |
| **Ctrl+Shift+E** | Cmd+Shift+E | Compact chat |

## Tools

| Windows / Linux | macOS | Action |
| - | - | - |
| **Ctrl+Shift+F** | Cmd+Shift+F | Find in files |
| **Ctrl+F** | Cmd+F | Find in chat |
| **Ctrl+J** | Cmd+J | Toggle terminal |
| **Ctrl+,** | Cmd+, | Toggle settings |
| **Alt** (tap and release) | Alt | Toggle voice recording |
| **Ctrl+Shift+C** | Cmd+Shift+C | Copy last file |

Dictation goes to the chat box focused when recording stops. Send in any chat submits its current draft while recording continues.

## Navigation (its own tab in Settings → Shortcuts)

| Windows / Linux | macOS | Action |
| - | - | - |
| **Ctrl+\[** / **Ctrl+]** | Cmd+\[ / Cmd+] | Previous / next chat |
| **Ctrl+1** … **Ctrl+6** | Cmd+1 … Cmd+6 | Jump to chat 1-6 |
| **Ctrl+Shift+0** | Cmd+Shift+0 | Zoom / unzoom chat |

## Not rebindable

These work, but they are **not** in **Settings → Shortcuts** — don't send a user looking for them there:

- **Shift+Enter — new line.** Not a binding at all. It works because Shift+Enter fails to match the send binding, so the textarea inserts a newline normally. If a user rebinds *Send message* to something else, plain Enter becomes a newline too.
- **Enter on a button presses that button.** Send fires from a message box, or when nothing in particular has focus. Enter on a focused button, link or menu item presses it, and Enter in any other text field (a rename box, a dialog field) belongs to that field, never to Send. In a yes-or-no confirm dialog, Enter presses whichever button has focus (Tab to Cancel, Enter cancels); that button wears a clear accent-colored ring, set slightly apart from it, from the moment the dialog opens, even when it was opened with a click, and Tab moves the ring, Tab stays inside the dialog, Escape cancels, and focus returns where it was afterwards. A confirm that deletes, removes, discards or reveals something, or the "Data moved — restart" prompt that appears on its own, opens with Cancel (or Restart later) focused. Deleting an archived chat has no dialog: Delete becomes Cancel (focused) with Delete forever beside it, so pressing Enter again cancels; Tab to Delete forever to confirm, and Escape puts it back. Other dialogs vary on Escape, so don't promise it everywhere.
- **Ctrl/Cmd with + or −, and Ctrl/Cmd+0 — app size.** Steps all of Valo through 80% to 175%, or back to 100%. The same setting as Settings → Appearance → App size.
- **Ctrl+S / Cmd+S — save in the built-in editor.** Hardcoded in the editor, and only while the editor has focus.
- **Ctrl+Shift+Alt+I / Enter / N / ← / →** — OS-level global shortcuts (focus input, send, new chat, switch chat) that work even when Valo isn't focused.

## Rebinding

Open Settings → Shortcuts, click a shortcut, press the new combination. Conflicts flag immediately (`Also: <other action>`), and a bare printable key warns that it may collide with typing. The flag is advisory — it won't stop you saving a conflict. Note that **Reset all to defaults** on the main Shortcuts tab does not reset the Navigation tab.
