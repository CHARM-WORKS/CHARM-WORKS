# How Valo Keyguard keeps API keys out of chat in Claude Code and Codex

We used Codex inside Valo to publish this guide. Publishing to GitHub takes a credential. The assistant preparing the article could write every word, check every link and assemble the request without knowing that credential.

So what happened when it was time to publish?

## The one step that needed the token

Valo's **Keyguard** keeps the secret in an encrypted vault on the computer. The assistant asks for a saved entry by name. Keyguard supplies the value to the publishing process at runtime and scrubs the secret from its output before returning it to the chat.

| Who | What they receive |
| --- | --- |
| Assistant | A saved name and the publishing instructions |
| Publishing process | The credential it needs to authenticate |
| GitHub | An authenticated request with the Markdown files |
| Chat | The result, including a commit link on success |

The credential is real. The process using it has real access. That's why **which command runs** matters as much as where the token is stored.

## What you control

Open **Passwords** in Valo. Select a saved entry and turn on **Ask before AI uses this** if you want to review each use. Check the requested action and its destination before approving. A token with access to one repository limits what a mistake can affect.

For a new credential, use **Add a password** or the **Save a password** card. Pasting it into a message first would already put it in the conversation. Moving it to the vault later can't undo that.

## See the boundary for yourself

Ask your assistant to explain a proposed publishing step without running it.

> Which saved name would you ask for? What program would receive it? Where would that program send the request? What would you show me afterwards?

Those are questions you can answer without revealing the value. For a closer look, Valo also explains [how to inspect its network activity](https://getvalo.dev/faq?ref=gh#verify-network).

Keyguard is included in Valo's free core. [Read the approval guide](https://getvalo.dev/guide/vault-approvals?ref=gh) or see [how tool visibility and permission differ](tool-context.md).

[Read public reports about secrets entering chats](https://getvalo.dev/proof?ref=gh#secrets) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

Adapted from [Keep API Keys Out of Claude Code](https://getvalo.dev/blog/keep-api-keys-out-of-ai?ref=gh).

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
