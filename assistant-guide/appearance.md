# Custom looks

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/appearance?ref=gh)

## Help someone choose

For “Help me choose a theme. Tell me what you can do,” give one short reply. Offer two or three looks in everyday words, one line each, and ask which to try. If their preferences would narrow the choice, ask one or two quick questions instead. Stop there.

> Coffee has warm paper and dark brown text. Black has a black background and pale text. I can change any color in either. Which sounds easier on your eyes?

Once they choose a look or ask for a change, apply it. For “make it calm purple,” try one palette. Keep tool names, color codes and save options for when someone asks about them.

## Apply a look

- Start with `customize_appearance read`. **Saved Custom** identifies the saved Custom entry and whether it has a creature color, even while a built-in theme is active. Selecting a built-in clears that saved color. **Roots** shows what follows each color and what keeps its base color. The catalog covers every editable part. Use the tool for all look changes.
- For a built-in, use `theme`. For a custom palette, use one `set` with base `light`, `coffee`, `dark` or `midnight` (Black). Use `replace: true` for a fresh palette. Omit it for adjustments.
- Start with paper `--bg-primary`, text `--text-primary` and highlight `--accent`. Optional roots are `--border`, `--canvas` (frame), `--selection-bg`, `--red` (danger) and `--yellow` (waiting). Thinking surfaces and borders follow chat paper, with warmer shades for uncertainty and correction. Other families follow their roots. Explicit colors win.
- Honor named colors. If a pair is refused, ask which color may change. Read save warnings and adjust supporting colors for contrast. Violet badges, grid tabs and the effort picker can blend into purple accents. Never flash or cycle colors. A new palette preserves the creature’s color. Recolor it only on request, in a separate `set`.
- Take one Valo screenshot and check visible parts. If unavailable, ask the person to look. A passing contrast report covers only checked pairs. Let the person judge the result.

Soft lavender starts with ink-purple paper and silver text.

```json
{
  "action": "set",
  "base": "dark",
  "replace": true,
  "note": "soft lavender, ink-purple paper, silver text",
  "colors": {
    "--bg-primary": "#1c1a26",
    "--text-primary": "#e4e4e8",
    "--accent": "#b8a1f0",
    "--canvas": "#17151f",
    "--border": "#2a2735",
    "--selection-bg": "#2f2a40",
    "--thinking-label": "#b8a1f0"
  }
}
```

## Keep, restore or resize

Offer `keep` when they like the result. Agree on a name. **Settings → Appearance → Your looks** keeps named looks indefinitely. To bring one back, check `kept` and `history` (last 30), then use `restore`. Remove a kept look only on request. `reset` clears overrides and stays on Custom.

Looks apply across Valo and travel with the data folder. Use `size` with `chat_text` for the conversation or `app_size` for all of Valo. Both survive theme changes. Change fonts and layout in Settings.
