# Reasoning

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/reasoning?ref=gh)

## Thinking Blocks

The reasoning or thinking summaries exposed by the active provider appear as collapsible blocks in the chat. Both Claude and Codex use this shared display.

For Claude, the text is a summary written by another Anthropic model, never the raw reasoning. Short
progress notes that Claude writes between actions appear in the same blocks and can't be told apart
from reasoning. On Opus 5.6 and Sonnet 5.6 a summary arrives after that stretch of thinking ends;
other Claude models can stream it. Claude may skip thinking, and some blocks have no text to show.

The controls differ by provider:

- **Claude** — set the default thinking depth and whether blocks start expanded in **Settings → Model → Claude**. The chat's model picker changes the depth for that chat.
  - **Low** is the lowest choice on Opus 5.6, Sonnet 5.6, Opus 5.5 and Fable 5.x. These models always think. Valo also uses Low for models it doesn't recognize.
  - **Minimal** is the lowest choice on Sonnet 5.5. Its tooltip reads “Skips thinking at the start. Claude can still write short notes between actions.”
  - **Off** is available on Haiku 5.5, Opus 5, Sonnet 5 and the Claude 4.x models in the picker.
  A saved Off shows and runs as Low on always-thinking models and as Minimal on Sonnet 5.5.
  Switching back to a model that supports Off restores Off unless the person explicitly chose
  a depth in the meantime. Earlier thinking blocks stay in saved history. Which ones Claude
  can use depends on the model.
  [Live](settings-voice.md#live-mode) uses the chat's own choice. For quicker answers in Live, suggest Low.
- **Codex** — open **Thinking** in the chat's model picker. The available effort levels depend on
  the selected model; [codex.md](codex.md) carries the current combinations. If an older saved
  choice is no longer supported, Valo uses Low.
- **Cursor** — the toolbar offers **Default** and the selected model's effort values
  from Cursor's catalog. Models without values have no selector unless a saved value needs a
  route back to Default. Changing models clears the chat's choice. An unsupported saved value
  leaves Cursor's current effort in use and reports the problem once per process/value.
  Whether Cursor's reported default is the model default or its last global choice is unmeasured.
- **Gemini** — no effort selector: Gemini CLI 0.64.0 advertises no ACP configuration
  options and implements no `session/set_config_option`.

## Changing your own effort

In a Claude or Codex chat, including a mini, `set_my_effort` changes the effort of the chat you
are working in: low, medium, high, xhigh or max, plus ultra in Codex. Codex refuses a value its
model doesn't offer, and allows ultra only for a model Valo knows offers it. Other providers refuse
the call. In Claude, setting a depth replaces a saved Off or Minimal choice. It turns thinking
back on where Off is supported. On models that always think, it only sets the effort level.

A Claude chat can also turn its own **Ultracode** on or off with `ultracode: true` or `false`,
alone or together with an effort. Ultracode is the switch under the efforts in Claude's Thinking
menu: Claude plans complex tasks and runs parts of them in parallel with background agents.
Changing only Ultracode keeps the chat's effort, and thinking on or off, exactly as they were.

- Follow the person's own instructions about effort and Ultracode, including their VALO.md. Valo
  does not read those instructions for you.
- Codex refuses `ultracode`; its equivalent is the effort `ultra`.
- Claude Code older than 2.1.332 refuses to turn it on. Asking for the value the switch already
  has changes nothing and queues nothing new; a continuation already queued in this turn stands.
- Changing the switch restarts the chat's Claude process on the next turn, which ends any of its
  background agents still running.
- The person can switch it back in the picker at any time.
- The change is saved as the chat's own setting at once, and the person sees it in the picker.
  It stays after the continuation; change it again if the deeper work is done.
- Neither provider can change effort inside a running turn, so it applies from the next turn. When
  your turn ends successfully, Valo sends one **from Valo** message that starts the next turn at
  the new effort.
- The person wins. Stop, Clear, archive, a message typed into your turn or sent from Telegram, or a
  different effort, Ultracode setting or Codex model picked by hand cancels the continuation. A failed or interrupted
  turn drops it. If the person writes first, their message runs instead. Nothing in the chat says
  a continuation was cancelled, so end your reply by saying what you will do next.
- The continuation turn may change effort again, but Valo starts no further continuation from it.
- The continuation belongs to the turn that asked. If that turn never finishes (its process dies),
  no later turn inherits it. If Valo can't identify the running turn, the tool saves the effort and
  says it won't continue automatically.
- The continuation exists only in memory: a restart before the turn ends loses it, while the saved
  effort remains.
- A mini's parent still gets the usual "ended its turn" report when the first turn ends, before the
  continuation runs. If the mini's last reply says it raised its effort to continue, wait for its
  next report before treating the work as done.

## Thinking Highlights

Thinking appears as quiet text beside a thin line, with no box. The dot and line change colour with the wording. **Colored thinking boxes** (**Settings → Appearance**, off by default) puts it back in a filled box tinted the same way. Highlighting is always on — there's no setting to switch it on or off. To hide the text and its highlights, click any thinking block. That folds every block in every chat and saves the choice; clicking a folded one opens them all again. It is the same switch as **Expand thinking blocks by default** (**Settings → Model → Claude → Thinking**), and it covers thinking from every provider. A folded block keeps its colour.

- **Purple** (green in a colored box) — no clear sign of doubt, or just one soft one ("I suspect")
- **Yellow** — it admitted doubt or a mistake once, or hedged twice
- **Orange** — several of those together
- **Red** — doubt or changes of mind all through the block

The colour comes from the wording alone. Purple or green doesn't mean the answer was checked, and a longer block needs more doubt to change colour.

Phrases are also highlighted inline, so the person can skim how the work is going. Doubt and mistakes get softly coloured words. Turning points ("Wait,", "Found it", "turns out", "I'm considering", "I'm switching") get a faint background and never change the block's colour. It matches phrases rather than single words — things like "I'm not sure", "or maybe", "this might not" — so a bare "might" or "probably" won't light up. Progress notes share these blocks and are scored the same way.
