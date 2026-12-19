# Passwords panel and approvals

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/vault-approvals?ref=gh)

Open **Passwords** in the left sidebar. You'll see:

- A search box for saved names and their other names. In **Add a password**, expand **Add a nickname** to enter comma-separated words or phrases. For an existing entry, click its name to open its card. Edit **Nicknames** and click **Save** to change or remove the nicknames without entering the password. Clear the field and save to remove all nicknames. The vault encrypts these search terms with the entry. Use the [primary name](vault-tools.md) for tool calls.
- **Add a password** button to store a new value
- **Export passwords** below the list writes every name, value and nickname to a readable **Text** or **CSV** file. The person types their vault password each time, even while Passwords is unlocked, then picks where the file goes. Assistants have no tool for it; the file is unprotected, so suggest deleting it once it has served its purpose.
- **Show** at the top of a password's card reveals that one value with **Copy** and **Hide**. It asks for the vault password every time, even while Passwords is unlocked. The value hides when the card closes or after a minute, a copied value leaves the clipboard after 30 seconds if nothing replaced it (best effort; Windows clipboard history may keep a copy). Streamer Mode refuses it and hides a shown value. Assistants have no tool for it.
- An **Ask before deleting** switch that covers the whole vault
- The line **Ask before AI uses this.**, then each password by name with a switch beside it.
  If the person remembers an older label for password approval, point them to the switch beside that password.

### Ask before AI uses this.

Valo remembers this setting for each saved entry. When the switch is on, Valo asks the person before the assistant uses that entry.

- **Off (default)** — the secret is used silently. A new secret starts here, cards included, so adding one just works.
- **On** — Valo shows a **Password Access Request** card with **Allow** and **Deny** *every time* the assistant is about to use that secret, and waits for the user.

It is Valo's own lock, enforced no matter the permission mode — **even on Custom permissions**, the most permissive one (it silences ordinary tool/file prompts, but not this). It works for either provider, because the lock lives in Valo at the point the secret is handed out, not in the assistant. It covers every way the assistant uses a secret (single-secret tools, multi-secret commands, Cloudflare deploys, Screen Control form fills). Valo's own Claude, Codex, GLM, Gemini and Cursor connection reads are outside this gate; see [Provider connections](provider-connections.md). **Allow** answers the current request. The switch controls future requests.

**`valo-mail-identity` is Valo Mail's own key, and its password approval switch does not control Mail.** Sending
and reading mail (`send_mail`, `get_inbox`, `get_identity` and the rest) is Valo's own read of
that key, so no card appears even with its switch on. Password approval applies only when an assistant uses the
key itself through Keyguard (`keyguard_use`), which normal work never does. A person who wants
to approve each email goes to **Tools → Tool Permissions → Send Mail** and turns on the switch
there. When someone says "set the mail identity to ask", they mean this password's approval
switch, not the Mail tools.

### Ask before deleting

This same switch covers `keyguard_generate_secret` with `overwrite: true`. Its card names the
secret and warns that a new random value will replace the active value. Encrypted recovery copies
may retain the old value. The person chooses **Keep it** or **Replace**. Without approval, the value stays in
the vault; a refusal is final: do not retry or route around it. Calls without overwrite create
new names without this card. OAuth reauthentication keeps its existing flow.

`keyguard_import_env` with `overwrite: true` uses the same card. That card names the variable
and the file the new value comes from, never the value. An overwriting import takes one
variable per call, so each replacement gets its own answer.

`keyguard_erase_env` uses the same card when it would erase values that have no copy in the
vault (its `discard` list). The card names the file and those variables, with **Keep it** and
**Erase**. A refusal leaves the file unchanged and is final.

When the switch is off, deletion and replacement proceed without this card. Before calling
any of these tools, tell the person what you will delete or replace and why.

**Using a secret is reversible. Deleting one is not.** So deletion has its own gate, and it is
**on by default**.

When the assistant tries to remove a secret from the vault, Valo puts a card in the chat naming
the secret, with **Keep it** and **Delete**. Nothing happens until you answer. Saying no is a
normal answer, not an error — the assistant is told the secret is still there and to leave it alone.

| | Ask before AI uses this. | Ask before deleting |
| - | - | - |
| Covers | Using a secret | Deleting a secret, replacing it by generation or import, or discarding unvaulted environment values |
| Scope | One secret at a time | The whole vault, including secrets added later |
| Default | Off | **On** |

Two things it deliberately does *not* touch:

- **Your own Delete button** in the Passwords panel. That already asks you on its own: click the
  name, click **Delete** at the bottom of its card, then answer **Delete forever?** with **Yes, delete**. Three deliberate clicks,
  and it is you doing it — you do not need to approve yourself on top of that.
- **The "Allow all" button** on stacked permission cards. A delete card is never swept up by it.
  It always needs its own answer.

If a secret ever vanishes and you want to know what happened, deletions are written to the debug
log with the name and which door they came through — ask your assistant to check with `/valo-logs`.

***
