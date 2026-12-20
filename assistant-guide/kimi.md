# Kimi

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/kimi?ref=gh)

Kimi is Moonshot AI's model family. Kimi chats run on the same isolated Claude Code runtime that
GLM, Tinker and DeepSeek use, pointed at Moonshot's Anthropic-compatible servers. This replaced
the earlier Kimi Code CLI (ACP) route on 2026-12-18.

Choose **Kimi** in the chat's model menu once a key is saved. Older Kimi chats from the ACP route
still open with their history; their next message starts a fresh Kimi session that continues
from the saved chat. An old chat whose saved history cannot be verified refuses to continue; a
new Kimi chat is the way forward there.

## Two kinds of key

Moonshot sells Kimi two ways, and each key works only at its own server:

| Key | Where to get it | Passwords entry | Billing |
| - | - | - | - |
| **Kimi Code** (membership) | `https://www.kimi.com/code/console` | **`kimi.ai`** | The person's Kimi Code plan |
| **Kimi platform** (pay-as-you-go) | `https://platform.kimi.ai/console/api-keys` | **`platform.kimi.ai`** | Per token, from the platform balance |

The membership key is the default. The pay-as-you-go key bills per token, so Valo
spends it only while **Use the pay-as-you-go key** is on. With that switch on, Kimi uses the
pay-as-you-go key; if that key is missing, a saved membership key still answers. A
pay-as-you-go key that is saved but switched off is never spent.

## Connect

1. In **Settings → Model → Kimi → Connection**, follow [guided key setup](provider-connections.md#guided-key-setup).
   Choose **Open Kimi Code ↗** for membership, or **Use pay-as-you-go instead** then **Open Kimi platform ↗**.
   **Use Kimi Code instead** switches back. **Paste key…** fills in the matching entry name.
   This choice does not change the billing switch. Reopen the tab to add a second key.
2. Until the person flips **Use the pay-as-you-go key** themselves, it follows the keys: on while
   no membership key is saved (the platform key is then the only way Kimi can run), off once one
   is. This holds however the key was saved, including straight into Passwords. Once flipped, the
   switch stays as the person left it.
3. **Kimi connection** says which key Kimi chats will use, or that the pay-as-you-go key is saved
   but switched off.

You can open the same secure dialog for the person on request. Never ask for a key in chat and
never put it in a project file or provider configuration. **Key saved** confirms storage only;
whether Moonshot accepts the key is learned when a Kimi chat first runs.

## Models

The chat's model menu lists the models of the key Kimi is using, and the choice is saved per chat:

- **K3.1 Pro** (`k3.1-pro`, the default): both keys.
- **K3.1 Pro Highspeed** (`k3.1-pro-highspeed`): membership key only, Pro plan or higher.
- **K3** (`k3`): pay-as-you-go key only.

A chat whose saved model the current key does not offer (for example after switching keys) runs
on K3.1 Pro instead, and its model button and mini-chat header say K3.1 Pro. `list_chats` and
chat-opening results still report the saved choice. Every Kimi chat uses a 262,144-token window for now, on both keys, and the
context gauge uses it. The Settings **Model** row names the model new Kimi chats use.

Pictures attached to a message reach Kimi. Measured on the pay-as-you-go key with K3.1 Pro and
K3; the membership key is not yet measured.

A mini chat can be opened on Kimi with `provider: "kimi"`; `glmModel: "k3"` (or another key
above) picks a model and implies the provider. Kimi is never the default for new chats.

## How it behaves

Everything this guide says about GLM's runtime (permission modes, Guards, tool loading without
tool search, Context Control, stop and resume) applies to Kimi too, as it does to DeepSeek.
Kimi's native history is Claude-shaped, so Context Trim and deleting messages work as in GLM
chats. Auto-titles and Telegram spoken summaries are not connected for Kimi yet.

Helper agents always run on the chat's Kimi model, even when one asks for `sonnet`, `opus`,
`haiku` or `fable`. Moonshot refuses Claude model names with a 404. Valo maps Claude Code's Opus,
Sonnet and Haiku tiers to the Kimi model, and its proxy replaces any Claude model name in a
request with the chat's Kimi model (measured 2026-12-18). The Fable tier is left to the proxy on
purpose: pinning it made Claude Code tell Kimi "This iteration of Claude is Claude Fable 5". A
`fable` helper was measured live through the proxy swap on 2026-12-19.

The thinking menu offers Kimi's documented levels: **Low, High, Max**. There is no Off: K3.1 Pro
answers only with thinking on. A chat saved at Medium or Extra High runs as High or Max.

## When something goes wrong

With no usable key, the chat offers **Set up Kimi**. If Moonshot
refuses the key, the chat offers **Check Kimi**. Still unmeasured: the membership route itself,
Highspeed on a Plus plan, and what Moonshot returns for an empty pay-as-you-go balance.
