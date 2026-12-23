# Cursor

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/cursor?ref=gh)

Cursor still stores its native chats under `%USERPROFILE%\.cursor` on Windows, outside
the Valo data folder and its encrypted workspace. The project keeps Valo's readable chat
card; that does not move or encrypt Cursor's separate files. See [data.md](data.md).

**Settings → Model → Cursor → Connection** checks its CLI and account connection separately.
If missing, **Install the Cursor CLI** points to Cursor's own CLI page, with **Check again**.
If installed but disconnected, **Sign in** obtains a link; **Open** or **Copy** lets the person
finish in their browser. Keep this Settings page open until it finishes; **Cancel** ends that
attempt. After a sign-in failure, use **Sign in** again even if an old account is still listed.
A working account sign-in offers **Sign out**. A key-only connection still offers **Sign in**.
The chat toolbar has model-specific effort choices; Gemini has none over ACP.
See [reasoning.md](reasoning.md) and [permissions.md](permissions.md) for their distinct limits.

If a Cursor chat stops with **Workspace Trust Required**, newer Cursor versions want the person to
trust the project folder first. Ask them if they trust it. Then they open a terminal in that folder,
run `agent`, choose **Trust this workspace**, and send the message again. Valo picks up the saved
answer when the chat starts; it never trusts a folder for them. In 2.0.26 this didn't work.

The optional **Cursor API key** section links to [Cursor's key page](https://cursor.com/dashboard/api).
**Add Cursor key…** opens the secure add-password dialog with **`cursor`** filled in. Once saved,
it shows **Cursor API key saved**, **Replace key…**, and **Use the API key for Cursor chats**
(`cursorApiKeyEnabled`). Saving a key does not verify it. For **Key didn't work**, use
**Replace key…**. Signing in again does not replace a failed key. The switch starts off and preserves an existing account sign-in;
only saving a key without a sign-in switches it on automatically. Opening Settings leaves an
existing disabled key off. On uses the Cursor account or team linked to the key; usage and model
access follow that account's settings. Off uses the Cursor sign-in. Changes apply on each chat's
next message after its current reply and queued follow-ups finish. The
connection line names the active route and explains when an unavailable key falls back to
account sign-in. With the switch on, the key section offers **Unlock Passwords to connect
Cursor** or **Set up Passwords to connect Cursor** as appropriate, and the switch stays
reachable. See [provider connections](provider-connections.md#connect-a-cursor-api-key) for storage and troubleshooting.

The context gauge popover shows Cursor's reported **Auto** and **API** allowances separately,
with the billing-cycle reset. It uses the same account login as the Cursor CLI, read-only, and
refreshes at most every five minutes. A row needs a valid reported percentage; 0% also needs a
positive reported limit, so a free account does not imply an unused API allowance. The combined
Included percentage is not used: it can say 53% while Auto is exhausted at 100%. Unknown allowances
are omitted, and lookup failures hide the Cursor section. With an active API-key connection,
Valo omits these sign-in account bars rather than showing another account's allowance; use the
Cursor dashboard for the account or team linked to that key. Availability on every plan is not
established. These are allowance bars: Cursor supplies no ACP context occupancy measurement,
so the gauge itself reads **?**. See [workspace.md](workspace.md#status-bar).
