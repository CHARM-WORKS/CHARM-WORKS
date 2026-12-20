# Claude

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/claude?ref=gh)

If Claude can chat but an app connected on claude.ai is missing, start in [Apps](tools.md#connect-an-app). The Claude login is shared across projects. Each project has its own switch for account apps.

## Connection status

If Claude cannot connect to Anthropic, Valo leaves the existing workspace, chats, drafts,
composer, and resend available. The Settings gear gains its usual orange attention dot.
Valo never opens Settings, starts OAuth, or diagnoses an expiry or rotation from this state.

Open **Settings → Model → Claude** to see the current provider-named connection status.
**Connect to Anthropic** starts the established sign-in flow only when you choose it.
The action has the same neutral label in every connection state; it does not imply a
previous sign-in. The separate Connection line reports the current status.
The Connection line distinguishes **Claude is signed in to Anthropic.**, **Claude is not signed
in to Anthropic.**, and **Claude is using your API key. Your Anthropic sign-in, if any, is resting.**
If the row asks for sign-in again, use **Connect to Anthropic**. A check in progress
or unavailable status alone does not mean the person is signed out.
Sign-in uses the person's Claude subscription; an optional Anthropic key in Passwords bills per
use. The billing route is controlled in Settings → Model → Claude → Connection.

### Pasting the sign-in code

The sign-in screen offers **Open in browser** and **Copy link**. After signing in, Anthropic's
page shows a code; the person pastes it into **Paste auth code here** and presses **Submit**.
Ctrl/Cmd+V and right-click → **Paste** both work. Stray spaces,
line breaks, quotes, or the whole callback address are accepted. **Copied!** appears only when
the link really reached the clipboard; otherwise the screen says to use **Open in browser**.

Returning to Claude setup in the same running Valo keeps the pending link. Use the browser
profile signed in to the intended Anthropic account. If the browser doesn't open, use **Copy link**
and paste it into that browser. Never ask anyone to share their link or code in chat.

- **That code didn’t work.** Copy the code again from the Anthropic page in the browser,
  paste it over the old one and press **Submit**. If the code has expired, try **Open in browser**
  and sign in again for a new code.
- **That code is for a different link.** Click **Open in browser**, sign in, replace the code
  and press **Submit**.
- **Couldn’t reach Anthropic.** Check the connection and press **Submit** again. A proxy or
  network restriction can block Valo even when the browser works.
- **This sign-in link expired.** / **Sign-in didn’t finish.** Valo prepares a replacement link.
  Click **Open in browser**, sign in, paste the new code and press **Submit**.
- **Valo couldn’t save your sign-in.** Check that the drive is available and Valo can write
  to the **.claude** folder named on screen (home or Valo data). Then click **Open in browser**
  and sign in again. The previous code has already been accepted.

## Changing to a different Claude account

Signing out first is never needed. While signed in, **Connect to Anthropic**
stays available and opens the same sign-in screen. The person signs in to the other account in
the browser and pastes the code. The new sign-in replaces the old one in both credential files
(`~/.claude` and Valo data). The next message in any chat uses the new account. A reply already
underway finishes on the old one. Never tell the person to sign out first.

The home `~/.claude` login is shared with the Claude Code CLI on the same computer. Changing
the account in Valo also changes it for that CLI.

## Signing out

Expand **Claude connection** while signed in for **Sign out**. Valo asks first, because it
runs `claude auth logout` for both credential files and so also signs out the Claude Code CLI
on this computer. Afterwards the row reads not signed in and **Connect to Anthropic** signs in
again. A saved Anthropic API key and its switch are untouched.

Valo uses one Claude account at a time. It does not keep several accounts or switch accounts
automatically when a plan limit is reached. Rotating accounts to get around limits can break
Anthropic's terms, so never suggest it. When a plan limit is reached, offer the alternatives:
wait for the reset, use a banked usage reset, add an Anthropic key, or switch the chat to
another provider from the model picker.

## Starting model

Open **Settings → Model → Claude → Model → Default model** to choose the model for new chats. Existing chats keep their model. Earlier models remain selectable. When Valo replaces an older default on launch, it chooses its successor in the same family once. Selecting the older model again afterwards sticks until the next replacement.

## CLI updates and recovery

Open **Settings → Model → Claude → Updates**. Choose **Update** for an available version, or turn on **Update automatically** (off by default) to update the shared npm installation when Claude is idle. Fresh Claude processes use the new version without restarting Valo.

**Previous Claude version.** For manual updates, administrator retries and automatic updates, Valo keeps one verified executable in `~/.valo/cli-updates/claude/previous/` (`claude.exe` on Windows, `claude` elsewhere). If Valo cannot verify the replacement, it keeps launching the previous copy. After a successful update, recovery is manual: ask the assistant to check the retained copy before changing the installation; Settings has no rollback button.

## Billing and usage resets

Claude has two connection routes in **Settings → Model → Claude → Connection**:

- **Sign-in to Anthropic** — the existing browser sign-in uses the person's Claude subscription.
  This is the default. Saving a key alongside a sign-in keeps chats on the subscription unless
  the person switches the key on; API use costs more than the subscription route.
- **Anthropic API key** — optional, saved in [Passwords](provider-connections.md#connect-an-anthropic-api-key-for-claude)
  under **`anthropic`**. It lets Claude work without a subscription, or continue when the plan's
  limits are reached. Anthropic bills each message at its API prices.

The **Anthropic API key** block always links to
[Anthropic's keys page](https://console.anthropic.com/settings/keys). **Add Anthropic key…** opens
Valo's own add-password dialog with `anthropic` filled in. Once saved, the headline becomes
**Anthropic API key saved**, with **Replace key…** and the switch
**Use the API key for Claude chats** (`claudeApiKeyEnabled`). The key stays encrypted in
Passwords; Valo gives it to the Claude process only while it runs, never writes it to Settings,
project files, logs, or Anthropic's credentials file. Never ask for it in chat.

If the key row says **Key didn't work**, use **Replace key…**. **Connect to Anthropic**
repairs the separate account sign-in, not a failed key.

The switch is **off by default**. Saving a key without an Anthropic sign-in switches it on
automatically to select the key route. A signed-in person can turn it on when the plan's
limits are reached and off again when they reset. It applies to every Claude chat on that chat's
**next message**, so no new chat is needed. While the key is active, the Usage panel hides the
Claude plan meter: API billing has no subscription plan meter.

With the switch on, a locked vault shows **Unlock Passwords to connect Claude**; a missing vault
shows **Set up Passwords to connect Claude**. Help the person unlock or set up Passwords, then
save the key if needed and send again. With the switch off, these vault states stay quiet and
just offer **Add Anthropic key…**. See [provider connections](provider-connections.md#connect-an-anthropic-api-key-for-claude)
for the exact send error, first-run setup, and how approval applies when connecting Claude.

**Usage resets** (below Model) lists the one-time limit resets Anthropic has granted the signed-in
Claude plan — the same ones Claude Code's `/limit-reset` uses, sometimes handed out at a model
launch. Each row shows the grant's name and its use-by date with the month as a word ("Use by Dec 10,
2026"), plus how many are left only when more than one is. How much of the limit is used appears once under
the heading ("Your limit is 74% used") when every grant reports the same figure, and on each row only
when they differ. **Use reset** asks for a second confirmation; when the limit is under 80%
used, that confirmation warns that a reset now gives back only that much. A row's button is
disabled, with the reason shown, when the grant is paused, can only be used at the limit, or
Anthropic reports it unusable right now. API-key routes have no plan resets. A failed load shows
an error, never zero. The list comes from Anthropic's account service and can change without a
Valo update (`src/main/ipc/claude-resets.ts`).
