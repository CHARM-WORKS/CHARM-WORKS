# Provider API keys

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/provider-connections?ref=gh)

## Connect an Anthropic API key for Claude

For **"can I use my API key instead of my subscription?"** or **"I ran out of plan, can Claude
keep going?"**, explain that Claude can use an Anthropic API key and Anthropic bills it per use,
separately from the subscription. Guide the person to **Settings → Model → Claude → Connection**:
save a key, then turn on **Use the API key for Claude chats**. It takes effect on each Claude
chat's next message. A signed-in person can switch it off again when the plan's limits reset.
The default is off, keeping the cheaper subscription route when both are available; saving a
key without a sign-in switches it on automatically. Do not describe this as automatic fallback
when a plan runs out. The Usage panel hides the Claude plan meter while the key is active.

**Add Anthropic key…** opens Valo's secure add-password dialog with the name already filled in.
Settings links to [Anthropic's keys page](https://console.anthropic.com/settings/keys); help the
person get a key or save one they already have, one step at a time. The assistant can open the
same secure dialog on request. Adding it in **Passwords → Add a password** also works, but the
name must be exactly **`anthropic`**. A different name will not be found. Once saved, Settings
shows **Anthropic API key saved** and **Replace key…** to replace it. Keep the value in the
secure dialog, never chat, Settings files, project files, logs, or a provider configuration.

Valo keeps the key encrypted in Passwords and gives it to the Claude process only while it runs;
it does not write the key into Anthropic's credentials file or replace the person's sign-in.
Reading `anthropic` when a Claude chat starts is **Valo's own read**, like starting GLM, so the
password approval card does not appear. The switch still gates the assistant using that same key in
a command.

With the key switch on, Settings says **Unlock Passwords to connect Claude** for a locked vault,
or **Set up Passwords to connect Claude** when no vault exists. Help the person unlock or set up
Passwords, then check that `anthropic` is saved. Sending with Passwords locked shows:
**Claude uses your API key from Passwords, which is locked. Unlock Passwords, then send again.**
Have the person unlock and send again, rather than reconnecting to Anthropic to fix a vault
problem. With the switch off, those vault states stay quiet and offer **Add Anthropic key…**.
For a Passwords error, ask which message they see; never request a key, password, or an image
of a key-entry screen.

On first-run setup, **Use an API key** says **Paste your Anthropic API key below. Valo saves it
in Passwords, encrypted, and Claude bills it per use.** If Passwords is locked or not set up,
guide the person to skip for now, open **Passwords** in the left sidebar, unlock or set it up,
then add the key in **Settings → Model → Claude**.

Older Valo versions saved pasted keys inside Anthropic's credentials file. On the next status
check, when Passwords is available, Valo moves that key into the vault and removes the old copy.
Without a sign-in it also switches the key route on, preserving the person's connection. Do not
ask them to inspect or edit the credentials file.

## Connect an OpenAI API key for Codex

For someone who wants Codex without a ChatGPT subscription, or wants to continue after plan
limits are reached, explain the separate per-use API bill. Guide them one step at a time to
**Settings → Model → ChatGPT → Connection → OpenAI API key → Add OpenAI key…**, then
**Use the API key for Codex chats**. Settings links to
[OpenAI's keys page](https://platform.openai.com/api-keys). The secure dialog fills in
**`openai`**; adding through **Passwords → Add a password** works with that exact name too.
Never request the key in chat or an image of the key-entry screen.

The switch is off by default. Saving a key while signed in with ChatGPT keeps the sign-in
selected. Only a newly saved key without a sign-in switches on automatically; an existing
disabled key stays off when Settings opens. The person decides when to turn it on and off;
running out of plan does not switch billing automatically. Changes take effect after the
current reply and any pending agent results finish; that work keeps its original billing
route until then. While the API route is active, the Usage panel hides the Codex plan meter.

Once saved, Settings shows **OpenAI API key saved** and **Replace key…**. This is a storage
receipt, not validation: Codex accepts the key at login without checking it, so OpenAI may
reject it on the first message. If rejected, help replace it in the secure dialog, then send
again. Do not retry repeatedly or ask the person to edit provider credentials. Expand **Codex connection** for the active route. **Key didn't work** points to a problem
with the key; use **Replace key…** rather than reconnecting ChatGPT. If Codex is
not installed, **Install Codex** installs it without opening ChatGPT sign-in. The key-route
switch remains available when Passwords is locked or a key is missing, so the person can
turn it off and use ChatGPT instead.

The key stays encrypted in Passwords. Valo supplies it to a Codex process using an in-memory
login; it never writes it into Codex's shared `auth.json`, provider configuration, project
files, Settings, or logs. The person's existing ChatGPT sign-in stays intact. Reading
`openai` to connect Codex is **Valo's own read**, so the password approval card does not
appear. The switch still gates the assistant using that key in a command.

With the switch on, a locked vault shows **Unlock Passwords to connect Codex**; no vault
shows **Set up Passwords to connect Codex**. If an existing Codex sign-in remains available,
the connection notice explains when it is used instead. Help unlock or set up Passwords,
check that `openai` is saved, and send again. With the switch off, those vault states stay
quiet and offer **Add OpenAI key…**. For a vault error, ask which message appears, never
for the password or key. The shared Codex sign-in and a saved vault key are separate routes;
do not run `codex login --with-api-key` to configure this Valo key route.

## Guided key setup

In **Settings → Model**, choose GLM, DeepSeek, Kimi or Tinker. **Set up GLM**, **Set up DeepSeek**,
**Set up Kimi** and **Set up Tinker** in chat open the same pages. Completed steps show green ticks
and are skipped. The **i** explains billing and provider details.

1. **Make a password** → [save and confirm the vault password](secrets.md#creating-the-vault) → **Create password**, or **Unlock your Keyguard vault** → **Unlock**.
   Unlocking can finish setup if the key is already saved.
2. **Get your key** opens the provider’s site and advances to Paste. **I already have a key**
   skips the site. **Back** returns to the key page step.
3. **Paste key…** opens Valo’s secure dialog with the name filled in. Never ask for a key in chat.

**Back to your message** restores the draft to the empty composer without sending it.
Otherwise choose **Start chatting**. Ready confirms storage. The provider checks the key on use.
Reopen Settings to manage saved keys, sign in again or replace a rejected key.

## Connect a Thinking Machines key for Tinker

Tinker uses a Thinking Machines API key, saved under **`thinkingmachines.ai`**. The route is
**Settings → Model → Tinker → Connection**, then **Open Thinking Machines ↗**.
Billing must be set up in the Thinking Machines console before the key works. See
[Tinker](tinker.md).

## Connect Kimi keys

Kimi takes a Kimi Code membership key (saved under **`kimi.ai`**) and an optional pay-as-you-go
platform key (saved under **`platform.kimi.ai`**). Start in **Settings → Model → Kimi → Connection**.
The pay-as-you-go key is spent only while **Use the pay-as-you-go key** is on. See [Kimi](kimi.md).

## Connect a Z.AI Coding Plan for GLM

When the Settings request is about connecting GLM, briefly offer help getting a Coding Plan
or saving a key they already have, then follow their choice one step at a time. For a Passwords
error, offer to check whether the vault is locked, missing, or could not be reached; ask which
message they see. Keep keys and passwords in Valo's secure dialogs. If a screenshot would help,
request only the error with private details covered, never a key or password entry screen.

GLM uses a Z.AI Coding Plan credential. The simplest route is **Settings → Model → GLM →
Connection**, then **Open Z.AI ↗** and **Paste key…**. The dialog has the service name
already filled in; paste the key from Z.AI and save. The assistant can open the same dialog on
request. Adding it by hand in the **Passwords** sidebar panel also works, but then the name must be
typed exactly: **`z.ai-glm-subscription`**. GLM reads that vault entry when it connects or
reconnects; a different saved identity will not be found. Do not paste the key into chat, a project
file, or a provider configuration.

Valo also reads the same entry to show Coding Plan usage in the context-gauge popover. That read
does not raise the password approval card, just as starting a GLM chat does not.

Valo keeps the key in the encrypted vault and gives it to the GLM process only while that process
is running. The key does not cross chat IPC, enter transcripts or logs, or replace your Claude
login. The switch beside that password under **Ask before AI uses this.** in **Passwords** does not cover these two reads (starting a GLM chat
and the usage check): they are Valo's own, not the assistant's, and you chose GLM when you started
the chat. The switch still gates the assistant using the key in a command, as with any other secret.

Unlock or create the vault as described in [guided key setup](#guided-key-setup).

If GLM says it is not connected, first check that the saved credential is still present and that
the vault is available. If Z.AI rejects it, use **Replace key…** in Settings → Model → GLM (or replace it
in **Passwords**) with a current Coding Plan key, then try the message again. Valo reports these as GLM setup/reconnect errors; it does not
send you through Claude sign-in.

## Connect a Gemini API key

Gemini uses the person's own Gemini API key from
[Google AI Studio](https://aistudio.google.com/apikey); Google sign-in is not offered in Valo yet.
Follow [Gemini setup](gemini.md) in **Settings → Model → Gemini → Connection**. **Paste key…** opens the
secure add-password dialog with the name filled in. Adding it by hand in **Passwords → Add a
password** also works, but the name must be exactly **`gemini`**. Keep the value in the secure
dialog, never chat, a project file, or a provider configuration.

Valo gives the key to the Gemini process only while it runs, as its own environment; it is not
written into Gemini's settings or the project. Reading `gemini` when a Gemini chat starts is
**Valo's own read**, like starting GLM, so the password approval card does not appear. The switch
still gates the assistant using that key in a command.

For **Gemini isn’t connected yet.**, choose **Set up Gemini** to unlock or save a key. If Google
rejects the key (including an expired or revoked key), the chat points to **Replace key…** on
that page. Saving a key does not validate it with Google; a send does. A reply already running
and its waiting messages finish with the original key. After they finish, the next new send
checks the updated key or vault state. Unlock or fix the key and send again in the same chat;
no Valo restart is needed.

## Connect a Cursor API key

Guide the person to
**Settings → Model → Cursor → Connection → Cursor API key → Add Cursor key…**; the section links to
[Cursor's key page](https://cursor.com/dashboard/api). The secure add-password dialog fills in
**`cursor`**. Adding through **Passwords → Add a password** works with that exact name too.
Never request the value in chat or an image of its entry screen. **Cursor API key saved** is a
storage receipt, not proof that Cursor accepts the key; **Replace key…** opens the secure dialog.

**Use the API key for Cursor chats** starts off. Saving a key while signed in keeps sign-in
selected; only saving without a sign-in switches it on automatically. Opening Settings never
switches an existing disabled key on. On uses the Cursor account or team linked to the key;
usage and model access follow that account's settings. Off uses the account sign-in. Running
out of plan does not switch routes automatically. Route changes and key
replacement or deletion take effect on the next message after the current reply and queued
follow-ups finish, preserving that work's original route.

The key stays encrypted in Passwords. Valo supplies it only in the Cursor child process's
environment, never in command arguments, provider login files, Settings, project files, or
logs. The person's Cursor sign-in stays intact. Reading `cursor` to connect a Cursor chat is
**Valo's own read**, so the password approval card does not appear. The switch still gates the
assistant using the same key in a command.

With the switch on, Settings offers **Unlock Passwords to connect Cursor** or **Set up Passwords
to connect Cursor** when needed. An existing sign-in can still serve ordinary chats, with a
notice explaining the fallback. Help unlock or set up Passwords, check that `cursor` is saved,
then send again. The switch remains reachable so the person can turn it off. With it off,
vault problems stay quiet and the section offers **Add Cursor key…**.
