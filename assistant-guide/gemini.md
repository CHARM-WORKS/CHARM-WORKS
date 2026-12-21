# Gemini

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/gemini?ref=gh)

Gemini chat data now uses a project home under `.valo/providers/gemini`, with owned temporary
folders cleaned after process exit and abandoned allocations checked at startup. Older
`%USERPROFILE%\.gemini` files remain in place. See [data.md](data.md#gemini-project-data-and-temporary-files)
before explaining migration, cleanup or encrypted-folder coverage.

Gemini is available in the model picker and **Settings → Model → Gemini**. It runs through Google's
open-source Gemini CLI with the person's own Gemini API key.

**Guided setup.** Until the CLI and a key are both in place, the tab shows a guided walk instead of
its rows: numbered dots, one step at a time, one big button each. Finished steps turn into green
ticks and steps that are already done are skipped. The walk stays until the tab closes.

1. **Install Gemini** → **Install** (the same managed install and progress bar described below;
   a failure shows its message and **Try again**).
2. **Make a password** → [save and confirm the vault password](secrets.md#creating-the-vault) → **Create password** ("Your key will be saved in Valo Keyguard, your personal
   encrypted vault.") or, for a locked vault, **Unlock your Keyguard vault** → **Unlock**. Both open
   the usual vault dialog. Skipped when the vault is already unlocked.
3. **Get your free key** → **Open Google AI Studio ↗**, with a small drawing of the two clicks
   there (**Create API key** → **Copy**). Opening the page moves on to step 4; **I already have a key**
   skips it.
4. **Paste your key** → **Paste key…** opens Valo's add-password dialog with the name `gemini`
   filled in. **Back** returns to step 3.

Then **Gemini is connected ✓** with **Back to your message** when a chat's send failed before setup (it
puts that text back in that chat's empty message box and closes Settings; nothing is sent until
the person presses Enter), otherwise **Start chatting**, which closes Settings. The Info Dot beside
the dots holds the only extra words: the password can't be reset by Valo; free keys have daily
limits and paid keys bill per use; the key is saved in the Keyguard vault and the assistant can
use it without ever seeing it.

Once set up, the **Connection** section opens with a neutral **Gemini connection** row: “Google
allows only API keys in other apps.” Below it, the page reports two separate things:

- **Set up Gemini** — the install row behind step 1 of the walk (shown as a row only while the vault check is pending or failed). **Install Gemini** downloads and
  installs it for the person, with the same progress bar as Codex. Settings can close and reopen
  while installation continues. Failure shows a plain-language message and **Try again**.
  Success rechecks readiness automatically; no terminal, separate Node installation or restart
  is needed. Valo uses its bundled Node and keeps the verified CLI at
  `<DATA_DIR>/Valo System/gemini-cli/0.64.0/bundle/gemini.js`. The managed version is pinned to
  the tested permission/request contract and wins over an existing npm global installation;
  that global copy remains a fallback when no managed copy exists. The managed install does not change
  the person's `~/.gemini` home. Assistants must rerun the Gemini contract probe before upgrades.
- **Update** in the **Gemini CLI** row under **Updates** installs the version tested with this release of Valo. When the tested version is installed, the row shows **Up to date** and the version. **Update automatically** is available for a managed installation and is off by default. Valo installs the tested version when Gemini has no running or starting chats. Progress or a failed update remains visible when the fold closes.
- **The key** — **Gemini API key**, always linking to
  [Google AI Studio's key page](https://aistudio.google.com/apikey). During setup, **Paste key…** opens
  Valo's add-password dialog with the name `gemini` filled in, so the person only pastes the key.
  Once saved it shows **Gemini API key saved** and **Replace key…**. This confirms storage only.
  If Google rejects the key in chat, the row opens with **Key was rejected**. Use **Replace key…**.
  A locked or missing vault during first setup is step 2 of the guided walk above.

Creating a key is free. The provisional free-key limits used by Valo are no Pro access,
about 20 Flash replies a day and 500 Flash Lite replies; these are planning estimates, not
Google's reported account balance. A paid key bills per use. The picker has no quota footer
or per-model information icon, matching Claude and Codex. There is no on/off switch for the key, unlike
Claude's: with no sign-in route the key is Gemini's only connection.

Every catalog row is selectable. With Gemini selected as **Default provider**, open **Settings → Model → Defaults → New chats → Model** to choose the starting Gemini model. The initial default is the newest Flash-Lite. Google's API catalog supplements the CLI menu. Valo checks the reported methods and output formats and includes models whose capabilities Google leaves unspecified. Cached rows belong to the key that fetched them. Hydrogen has a free tier. Gemini 3.x Pro, Neon, Carbon and Argon show **Paid API only**. Listing a model does not establish billing access. If the API list is unavailable, the CLI menu still works. On 2026-11-29 the pinned CLI returned a real free-key Hydrogen reply with usage attributed to that ID. Flash-Lite also returned a live reply. A local capture verified the Neon generation URL. A paid Neon reply remains unverified.

Gemini counts as connected only when both the CLI and the key are present. Until then, clicking
Gemini in the model picker shows **Gemini isn't connected** and a **Connect Gemini** button that
opens this page. A chat sent without one names the missing piece in its error. A saved key is
a storage receipt; Google checks it when a message is sent. A rejected, expired or revoked key
points to **Replace key…** on this page. An active reply and its waiting messages finish with
their original key. After they finish, the next new send checks the updated key or vault state.
Before setup, the chat says **Gemini isn’t set up yet.** (CLI missing) or **Gemini isn’t connected yet.** (no key or a locked vault) with **Set up Gemini**. Unlock or fix the key, then send again in the same chat. See
[provider connections](provider-connections.md#connect-a-gemini-api-key).

Hovering the context gauge shows Gemini's **estimated daily usage**, one bar per observed model
(labelled by model, e.g. **3.8 Flash**). The popover carries no caption saying it is an estimate;
explain that here when asked. Until a chosen model has responded today, Gemini has no section at
all — Auto does not report its model, so Auto-only use never shows one. Valo counts completed model responses locally and keeps the counts across restarts; CLI retries,
Auto routing and other apps are not observable. The provisional daily limits are 20 for
`gemini-3.8-flash` (also retained for `gemini-3.5-flash`) and 500 for `gemini-3.5-flash-lite`; they are estimates, not Google's reported
account balance. Counts reset at midnight US Pacific time, including daylight-saving changes.
If Google quota details survive the CLI error, Valo can correct a model's daily limit and show
it full until the reported retry time. The current CLI often removes those details, so this
correction is not guaranteed. Unknown models get no percentage until a limit is known.
