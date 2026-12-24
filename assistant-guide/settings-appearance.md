# Appearance and layout settings

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-appearance?ref=gh)

## Appearance

**In chat** holds meme mode and the project watermark.

**Appearance → Theme** offers **Dark**, **Black**, **Light**, **Coffee**, and **Custom**. Dark is a
soft charcoal; Black is pure black, kind to OLED screens (its internal id is `midnight`). Coffee is the
cream-and-brown option: an oat-cream background, toasted beige user-message bubbles, espresso
text, and a deep wine-brown for buttons, links and tooltips. Theme selection applies to the interface and chat messages,
including mini chats. Light remains the quieter, nearly white option.

**The starting theme.** A brand-new install opens in **Light**, or in **Black** when the computer
itself is set to dark mode (Windows or Mac). Valo reads that once, on the very first launch, and
then keeps the theme like any other choice — later OS changes do not move it. Anyone who used Valo
before this rule keeps exactly the theme they had; an older install that never picked one stays on
Black. To change it, pick a theme here or ask for one with `customize_appearance`.

**Custom** comes last. The Theme group leads with the larger assistant hand-off pair,
available on every theme. The Custom view shows the current colors, a compact hand-off to
keep an unsaved look, and a quick escape to a built-in theme; the assistant changes colors with `customize_appearance`.
Read [appearance.md](appearance.md).

Below Theme, **Chat font** picks the lettering in the conversation: **Clean** (default),
**Typewriter** (the code font for everything) or **Book** (a serif). **Chat text size**
(Small, Normal, Large, Largest) grows or shrinks only the conversation's text, including the
words being typed in the message box. **App size**
(80% to 175%) grows all of Valo together, text, buttons and spacing, and is the same setting
Ctrl/Cmd with + or − steps through (Ctrl/Cmd+0 returns to 100%). Both sizes stay when the
theme or look changes, and an assistant can set them with `customize_appearance` action `size`.
**Colored thinking boxes** (off by default) puts the assistant's thinking in a filled, tinted box
instead of quiet text beside a thin line. The doubt-level `--thinking-bg-*` and
`--thinking-border-*` colors only show in the chat while it is on.

The **Layout** switches are visible when Appearance opens. The two tab switches work independently. **Show project tabs at the top** gives each project a tab. Turn it off to hide project names from the header. Use **Projects** in the left panel to switch projects. **Show chat tabs at the top** displays the open chats. Turn it off to switch conversations from **Chats** in the left panel. Both switches start on.

Terminals always live in the right panel. Appearance has no terminal-placement toggle; use the
terminal button to open the dock and stack shells. See [terminal.md](terminal.md).
