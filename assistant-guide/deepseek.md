# DeepSeek

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/deepseek?ref=gh)

DeepSeek runs DeepSeek's own models through the same isolated Claude Code runtime that GLM and
Tinker use, pointed at DeepSeek's Anthropic-compatible endpoint (`https://api.deepseek.com/anthropic`).
It is pay-as-you-go: DeepSeek charges the person's prepaid balance per token. There is no
subscription, sign-in, or plan-usage meter.

## Privacy: say this before helping someone connect

DeepSeek processes and stores what is sent on servers in China, may use inputs to train its
models (DeepSeek offers an opt-out by email), and its terms follow Chinese law. The DeepSeek tab
explains this behind the **i** on **Get your key** and keeps it under **Privacy** after setup. If the person asks whether to use
DeepSeek for private or work material, repeat it plainly and let them decide.

## Connect

1. The person creates an API key at `https://platform.deepseek.com/api_keys` and adds credit to
   their balance there. With an empty balance, requests fail even when the key is valid.
2. In **Settings → Model → DeepSeek → Connection**, follow [guided key setup](provider-connections.md#guided-key-setup). **Open DeepSeek ↗** opens the key page. **Paste key…** opens the add-password
   dialog with the name already filled in, so the person only pastes the key. The key is saved in
   [Passwords](secrets.md) under **`deepseek-api-key`** (account `valo`). A key added in Passwords
   by hand must use exactly that name.
3. Reopen the tab for **DeepSeek connection** and **Replace key…**.

Never ask for the key in chat and never put it in a project file or provider configuration. Valo
reads the key itself when a DeepSeek chat starts and hands it only to that chat's process.

With no key saved, the chat offers **Set up DeepSeek**.
If DeepSeek refuses the key, the chat offers **Check API key** right away (Valo stops Claude
Code's retries, so the person doesn't wait minutes), and the key row shows **Key was rejected**.
An empty balance gets its own notice: the balance is empty, add credit at platform.deepseek.com,
then send again, with a **Check DeepSeek** button. The key is fine in that case, so the key row
does not show it as rejected and the person should not replace it.

## Models

Choose **DeepSeek** in the chat's model menu, then a model:

- **DeepSeek V4 Pro** (`deepseek-v4-pro`): stronger reasoning at a higher price, no images. Listed first (best first).
- **DeepSeek Flash** (`deepseek-flash`, the default): fast and low-cost, reads images.

Pictures on V4 Pro: DeepSeek drops them without an error, so Valo's proxy replaces each picture
with a note telling the model it can't see it and that DeepSeek Flash can. The model then says so
(measured 2026-12-18). Send doesn't refuse or warn yet, and nothing shows in the composer. If someone
asks about a picture in a V4 Pro chat, say the model can't see it and suggest switching to Flash.

Helper agents always run on the chat's DeepSeek model. When a helper asks for a Claude model
(`sonnet`, `opus`, `haiku`, `fable`), Valo's proxy replaces that name with the chat's model before
DeepSeek sees it, so an `opus` helper in a Flash chat runs on Flash and keeps its pictures, and
every helper in a V4 Pro chat runs on V4 Pro (measured 2026-12-18).

Both have a 1M-token window, and the context gauge uses it. The choice is saved per chat. A mini
chat can be opened on DeepSeek with `provider: "deepseek"`, and `glmModel: "deepseek-v4-pro"`
picks V4 Pro (the field carries every isolated provider's model and implies the provider).
DeepSeek is never the default for new chats; the person picks it.

## How it behaves

Everything this guide says about GLM's runtime (permission modes, Guards, tool loading without
tool search, Context Control, stop and resume) applies to DeepSeek too. DeepSeek's native history
is Claude-shaped, so Context Trim and deleting messages work as in GLM chats. A new DeepSeek chat
gets an automatic title, written by DeepSeek Flash with thinking off.

The thinking menu (chat toolbar and mini pill) offers DeepSeek's documented levels: **Off, Low,
High, Max**. A chat saved at Medium or Extra High (for example from the global default) shows and
runs as High or Max. Off is real: DeepSeek thinks by default, so Valo's proxy sends an explicit
"thinking disabled" on DeepSeek requests that don't ask for thinking. Claude Code's own background
requests stop thinking too. A change applies from the chat's next message.
