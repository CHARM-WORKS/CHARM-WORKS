# Secrets & Passwords

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/secrets?ref=gh)

Valo stores secrets on the person's machine. In short: the assistant only ever names a secret. Keyguard, a separate part of Valo, unlocks it, hands it straight to the command that needs it, and scrubs it from anything that comes back. Their values never enter the AI conversation, so they never reach an AI provider's servers through it: Anthropic for Claude, OpenAI for Codex, Z.AI for GLM, Google for Gemini, or Cursor for Cursor. When a credential is used, Keyguard may pass it to the command or service being authenticated with — an Anthropic API key to Anthropic, for example — but not through the chat.

| Page | Topic |
| - | - |
| [Passwords panel and approvals](vault-approvals.md) | Store entries, approve use or require approval for deletion |
| [Use Keyguard](vault-tools.md) | Choose the appropriate tool for a saved credential |
| [Recover a previous vault](vault-recovery.md) | Restore a verified copy after unlocking or recovery problems |
| [Provider connections](provider-connections.md) | Connect a chat provider with a vault-backed key |
| [Passwords in web forms](password-form-filling.md) | Fill sign-in and payment forms |

## How it works

1. **Storage** — One AES-encrypted vault (`vault.enc`) in the Valo data folder serves every project. Its password works across macOS, Windows, and Linux; the lock is not tied to a machine.
2. **Usage** — Keyguard reads the secret locally, gives it to the requested command or authentication service, and returns sanitized output. A provider such as Z.AI may receive its own credential for authentication, but not through the conversation.

## Creating the vault

In **Make a password**, enter a master password of at least eight characters and confirm it. Save it somewhere safe, then tick **I saved this password somewhere safe** to enable **Create password**. The dialog explains that nobody, including Valo, can recover the password. If the person loses it, they lose access to the saved keys.

## Adding a secret

**Passwords with spaces** belong in **Passwords → Add a password** in the left sidebar. The chat card's **Key** field removes all whitespace, even from typed text, and has no Undo. Never ask the person to put a credential in a chat message.

### Add a password in the sidebar

- Choose **Password or key** for a single line. Pasting removes line breaks and trims surrounding spaces. If spaces were trimmed, **Removed surrounding spaces.** appears below the field. **Undo** restores those spaces only. **Remove again** trims them again. Make this choice before editing the value or switching tabs. Internal spaces and spaces typed by hand are kept.
- **JSON / File** accepts valid JSON. Pasting a complete JSON object or array into **Password or key** switches tabs automatically. Spaces inside JSON strings survive. Choose [**Card**](password-form-filling.md) for a payment card.
- Enter **Service name** and the value. Expand **Add a nickname** for optional search terms, then choose **Save**. A masked field has an eye icon beside its label (tooltip **Show** / **Hide**) that reveals what the person typed, on their screen only.

If a password with that name already exists, Save stops and says so first: saving would replace the active value. Encrypted recovery copies may retain the old value; do not promise that recovery is available. **Replace** saves over it; **Cancel** (or Escape) goes back to the form with everything kept, so you can pick another name. Valo does not suggest one. The vault itself also refuses to replace a password unless the dialog says the person chose to, so the warning still appears when the Passwords list had not loaded yet. **Replace key…** in Settings → Model → Claude, ChatGPT, GLM, Gemini or Cursor, or Settings → Video, is already that choice: its dialog is titled **Replace a password**, its button says **Replace**, and it does not ask a second time (renaming to a different taken name still asks).

### Save a password in chat

Use [Keyguard’s save request](vault-tools.md) for a single key without spaces or a JSON document. When the assistant asks for a secret, a **Save a password** card appears above the input box of that chat, with the name filled in. Nothing covers the app: the person can keep talking while it waits. They paste the value and choose **Save** or **Not now**; **Key** / **JSON** switches the field for a single key or a whole JSON file. The value goes straight into the vault — not into the chat, and neither assistant sees it.

Valo then posts a short message from **Valo Passwords** in that chat ("Saved the password `name`." or "Not now for `name`. Nothing was saved.") so the assistant learns the outcome; it waits behind an open permission card, joins a running reply, or starts one. While a card waits, the chat's tab shows the gold waiting-for-you diamond, so a chat that is not on screen still says it needs the person. If the person has not started typing, the card's field takes the cursor, so a paste cannot land in the message box. Waiting cards survive a window reload but not a Valo restart; after a restart the assistant asks again.

## Why this matters

Conversation and tool output reach the provider running the chat. Printing a credential would therefore expose it; Keyguard keeps that value out of the output.

## What's protected

- API keys (Cloudflare, YouTube, Paddle, etc.)
- OAuth tokens
- Any credential you store through the Passwords panel

## What's outside the vault

Vault encryption protects saved secrets, not provider chat files. Cursor still stores its
native chats under `%USERPROFILE%\.cursor`, outside the Valo data folder and its encrypted
workspace. Valo's readable project chat card is separate. Explain this limit whenever the
person asks whether encryption covers all their conversations; see [data.md](data.md).

- Files on disk (like `~/.ssh/id_rsa`) — an assistant with file access may still read these directly
- Clipboard contents
- Browser history, shell history

The Keyguard vault protects secrets stored inside it; it is not a general sandbox for arbitrary files or activity on the computer.

[Save a payment card or fill a web form from Passwords](password-form-filling.md).

## Provider connections

- [Connect an Anthropic API key for Claude](provider-connections.md#connect-an-anthropic-api-key-for-claude)
- [Connect an OpenAI API key for Codex](provider-connections.md#connect-an-openai-api-key-for-codex)
- [Connect a Z.AI Coding Plan for GLM](provider-connections.md#connect-a-zai-coding-plan-for-glm)
- [Connect a Thinking Machines key for Tinker](provider-connections.md#connect-a-thinking-machines-key-for-tinker)
- [Connect Kimi keys](provider-connections.md#connect-kimi-keys)
- [Connect a Gemini API key](provider-connections.md#connect-a-gemini-api-key)
- [Connect a Cursor API key](provider-connections.md#connect-a-cursor-api-key)
