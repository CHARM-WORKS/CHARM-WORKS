# Codex

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/codex?ref=gh)

[Connect Codex](#setup) · [Model and effort](#step-3--choose-model-and-effort) · [Context size](#step-4--set-how-much-a-codex-chat-holds-optional) · [Memory](#step-5--choose-whether-codex-remembers-between-chats-optional) · [Usage reset](#plan-usage-warnings-and-automatic-resume) · [Runtime cleanup](#managed-runtime-cleanup)

Use OpenAI's Codex as the engine behind a chat instead of Claude. Valo's built-in connection uses a ChatGPT account by default, with availability and usage limits varying by plan. An optional OpenAI API key saved in Passwords offers a second route, billed per use. If the Codex CLI is already authenticated with an API key, Valo can use that login too. Valo gives Codex the same project and shared Valo tools where supported, with provider-specific differences documented in [tools.md](tools.md).

> **For the assistant:** First check **Settings → Model → ChatGPT** (or ask the user).
> Expand **Codex connection** to see the route. **Connected** reflects a successful login,
> ChatGPT-backed reply or usage lookup, not a fresh test of whether a chat can run.
> **Sign-in saved** means the credential is present but unconfirmed. **Key didn't work**
> refers to the OpenAI key, not ChatGPT sign-in. Deliver setup one short
> step at a time, waiting for the user's response. Include the `valo-chatview://`
> screenshot inline when explaining device-code authorization.

## What You Need

- Codex access through ChatGPT, an OpenAI API key saved in Passwords, or an API-key login already configured in the Codex CLI
- Valo

That's it. Valo installs Codex if it is missing, detects an existing CLI login, and
can open the ChatGPT sign-in for you.

## Setup

### Step 1 — Connect

Open **Settings → Model → ChatGPT**. If **Sign-in saved** appears without a warning, try a
message. The sign-in buttons appear in the setup or recovery flow, not on every ready account.
Setup is a short walk, one step at a time, with dots on top and a green tick per finished step:

1. **Get Codex** (only when Codex is missing): "A one-time download, about N MB." and
   **Download Codex**. A progress bar shows the download; **Cancel** stops it and nothing is
   installed. (An npm install has no Cancel; npm can't be stopped midway.)
2. **Sign in with ChatGPT**: a small sketch of what the browser will show (OpenAI sign-in, then
   a "Signed in to Codex" page to close), then **Open in browser** and **Copy link**, equal
   choices. Copy link is for a browser profile other than the default. Valo asks Codex for the
   link; Codex itself never opens a browser on this route. While waiting, the step reads
   **Finish in your browser** with **Cancel** and a swap to the other choice.
3. **Codex is connected ✓**, plus **Back to your message** if a message was waiting for setup.

Older Codex builds can't hand over the link: then **Open in browser** falls back to `codex login`
(which opens the default browser itself) and **Copy link** explains it is unavailable.
The (i) on each step holds the extra explanation, including **Check my connection**.

**Check my connection** rechecks local status. After a rejected or unconfirmed sign-in,
the same stored credential cannot clear the warning. Complete a new Valo-launched login
(browser or code), then use **Check my connection** (behind the step's (i)). A successful
ChatGPT-backed reply also clears the warning. A key-backed reply does not.

**Codex couldn't confirm your sign-in** does not prove the session expired. **Usage resets**
can receive a 401 on an older token without refreshing it. Only a confirmed chat sign-in
failure gives the stronger instruction to sign in again.

For ChatGPT sign-in, the person never pastes a token into Valo. The sign-in stays with Codex.

**Signing out and changing ChatGPT accounts.** While Codex is signed in, expanding **Codex
connection** shows **Sign out**. Valo asks first, then runs `codex logout`. The Codex login in
`~/.codex` is shared with every Codex tool on the computer, so this signs all of them out. The
connect flow then appears so the person can sign in with any ChatGPT account. It is hidden
while the OpenAI API key route is active. Never move, edit or delete `auth.json` on the
person's behalf; the person's own Sign out is the way. Valo does not rotate
accounts to get around plan limits.

### Alternative — Use an OpenAI API key

Guide the person to **Settings → Model → ChatGPT → Connection → OpenAI API key → Add OpenAI key…**. The secure
add-password dialog fills in the name **`openai`**. Settings links to
[OpenAI's keys page](https://platform.openai.com/api-keys). Keep the value in that dialog,
never chat. Once saved, Settings shows **OpenAI API key saved**, **Replace key…**, and
**Use the API key for Codex chats**.

The switch is off by default. A ChatGPT sign-in stays selected when a key is added alongside it.
Only saving a key with no sign-in automatically enables it; reopening Settings or finding an
existing key never turns it on. The person can turn it on when their plan's limits are reached,
and off when they reset. This is a deliberate billing choice, not automatic fallback when a
plan runs out. OpenAI bills key usage separately, at API prices. Changes take effect after
the current reply and any pending agent results finish. Until then, that work stays on its
original billing route. The Usage panel hides the Codex plan meter while the key route is active.

With the key route selected, Settings offers **Unlock Passwords to connect Codex** or **Set up Passwords to connect Codex** when needed. With the switch off it offers **Add OpenAI key…** if none is saved, or **Replace key…** for a saved key. Settings names the active route. If the selected key is unavailable and an existing Codex
sign-in can be used, its notice explains that fallback. Help unlock Passwords or replace a
missing key; reconnecting ChatGPT does not repair a locked vault. **API key saved** means the
key is stored, not that OpenAI has accepted it: rejection can first appear when a message sends.
See [provider connections](provider-connections.md#connect-an-openai-api-key-for-codex).

### Alternative — Sign in with a code

Use **Sign in with a code instead** only when the normal browser handoff is not suitable. This alternate route requires the ChatGPT security setting **Enable device code authorization for Codex**:

*In-app screenshot · Codex device-code authorization toggle*

That toggle authorizes device-code sign-in. It does **not** grant file access or control what Codex can edit.

### Step 2 — Pick Codex for a chat

Back in Valo, use the model selector in the input toolbar to choose **Codex**. Or make it the default for new chats in **Settings → Model → Defaults → New chats → Default provider → Codex**. After the first Send, a chat can still switch between any of the cloud providers in the same picker between turns; the next Send gives the new provider the chat's history (see **Switching provider mid-chat** in [chat.md](chat.md)). Local chats stay Local, and a cloud chat cannot move to Local. Provider-native session state stays separate; the Valo card owns the readable conversation, which is what lets the history move.

### Step 3 — Choose model and effort

The chat's model picker offers **6.3 Astra**, **6.2 Sol** and **6.1 Terra** first. 6.2 Astra, 6 Astra, 6.1 Sol, 6 Sol, 6 Luna, 5.6 Sol, 5.6 Terra, 5.6 Luna and 5.5 remain selectable in the **Older models** submenu, whose row shows the selected model when the chat uses one of them. These are OpenAI's GPT-6.3 Astra, GPT-6.2 Sol and so on; Valo drops the "GPT-" prefix everywhere a person sees a model name, so when someone says "GPT-5.6 Terra" they mean the picker's **5.6 Terra**. Choosing a name requests that exact model. There is no automatic model-routing option or provider-default badge. An older saved model stays visible so you can choose a replacement. The separate thinking picker offers **Auto**, **Low**, **Medium**, **High**, and **Extra High**; **Max** and **Ultra** appear where supported. **Persistent** is available on 6.3 Astra for long-running tasks. Thinking Auto leaves reasoning effort to the model; it does not choose a different model. Change either between turns; the next turn uses the new combination.

For most coding and everyday work, start with **6.2 Sol**. Choose **6.3 Astra** when the task
genuinely needs the strongest model; **5.6 Sol** remains available for older chats and
comparisons.

Choose the starting model for new Codex chats in **Settings → Model → Defaults → New chats → Model** or **Settings → Model → ChatGPT → Model → Default model**. Both edit the same setting; Defaults shows the row only while Codex is the default provider, while the **ChatGPT** tab always shows it. New Codex chats save that starting choice; changing Settings later does not switch their saved model. When Valo files a model under **Older models** because a newer one replaced it (6.1 Sol and 6 Sol by 6.2 Sol, 6 Astra and 6.2 Astra by 6.3 Astra, 5.6 Terra by 6.1 Terra), a starting choice on the older model moves to the newer one on the next launch, once. Choosing the older model again afterwards sticks until the next replacement. Luna and 5.5 have no same-line replacement and do not move. Your default assistant is a separate choice in Defaults. If OpenAI cannot serve a selected model, the chat keeps its history and selected model so you can choose another.

If no Codex model has been chosen yet, the picker says **Choose a model**. Existing unspecified selections and first-time unset settings retain Codex's configured behavior until you choose a name. Valo does not label that behavior as Sol or as automatic model routing, and applies no per-model prompt to it.

#### Maximum background agents

In **Settings → Model → ChatGPT → Maximum background agents**, choose how many helpers Codex can run at once in each chat. The default is 8. Use the slider for 1–100 or type a positive whole number in the box beside it. Press Enter or click away to save. Above 100, the slider stays at the right edge and the box and row show the actual limit. Valo rejects numbers it cannot store exactly. The limit excludes the main assistant and does not restrict how many Valo mini chats can open. A higher setting does not guarantee that many agents can run. More agents can use the plan allowance faster or increase API costs.

In the chat's model picker, **Thinking → Ultra** lets Codex delegate without an explicit request. It leaves the limit alone. At other thinking levels, ask for parallel work explicitly. Moving the slider does not launch agents. An open chat uses the new limit the next time the person sends a message after current work finishes and agent results arrive. Valo passes the value to its own Codex processes and leaves the shared Codex configuration file alone.

### Step 4 — Set how much a Codex chat holds (optional)

In **Settings → Model → Defaults → Context size**, open a Codex model to set its window from 200K to 1M. Earlier large-window models appear under **Older models**.

Valo passes your number to Codex when a chat starts. The default is 250K; Codex can reserve part of that window and compact before it fills. When native accounting is available, the status-bar gauge shows estimated compaction pressure, marked `≈`, including Codex's estimate of older hidden reasoning. Its tooltip keeps the reported request count separate. Without that accounting, the gauge falls back to reported usage against the effective window, so compaction can arrive earlier than the gauge suggests.

Two things worth knowing:

- **It applies when a chat next starts or resumes**, not to a conversation already in progress.
- **Higher is not automatically better.** Codex decides its own real limit, and asking for more than it will give you means the gauge promises room that isn't there. If you raise it a long way — say to run a GPT-6 model nearer its advertised size — keep an eye on the first long chat to see that it holds.

### Step 5 — Choose whether Codex remembers between chats (optional)

**Settings → Model → ChatGPT → Memory** controls Codex's own local memory. **Use memories between chats** is on for a new Valo user and off for an existing user until they choose otherwise. Turning it off prevents Codex from both reading saved Codex memories and learning new ones when a Codex chat next starts or resumes. It does not delete memories already on disk.

Claude has its own switch under **Settings → Model → Claude**. The two stores remain provider-specific; neither switch merges or migrates them. These automatic provider memories are also separate from Valo MemoryCode, which is deliberate shared project knowledge stored with the project.

## How It Works

### Plan usage warnings and automatic resume

Valo sends a visible 95% usage warning to working subscription chats, including working minis,
once per usage window. The warning reaches both the person and the assistant. When **Ask the assistant
to wrap up at 95% usage** is on, the warning also asks the assistant to checkpoint and wind down.
The warning remains visible either way.

**Resume after reset** authorizes Valo to continue a turn actually interrupted by the Codex
subscription limit. Valo records the exact interrupted chat and checks whether the same account can
work again. When usage is available, Valo sends a visible continuation into that chat along the
normal message path. A turn that wound down early or stopped for another reason does not qualify.
A manual pause or a new turn supersedes the pending continuation. Valo can carry the pending
interruption across a clean restart. After a crash, the person can continue manually. Ordinary
chat permissions still apply. The person can enable the switch under **Settings > Model > Defaults > Usage defaults**.
If the person wants to be consulted on Telegram,
follow their instructions when the 95% warning arrives, while the assistant can still send a
message. Telegram delivery requires the existing [Telegram setup](telegram.md).

### Banked usage resets

With a ChatGPT sign-in, **Settings → Model → ChatGPT → Usage resets** shows any one-time Codex resets on the account, including their expiry date with the month as a word ("Expires Dec 1, 2026"), or the time left in the last 24 hours. Little Valo offers to use one at the last minute (see [Valo](map.md#valo)). **Use reset** opens a second confirmation before redeeming one. A full reset refreshes the five-hour and weekly usage limits and moves the next weekly reset date. The **Refresh resets** button fetches the latest account state. API-key-only connections do not have ChatGPT-plan resets.

A failed reset lookup is not a zero balance. Look for a warning under **Codex connection** on a 401, or an error by **Usage resets** for other lookup failures. The list comes from Codex's account service and can change independently of Valo.

- **Shared instructions come directly from `VALO.md`.** `<DATA_DIR>/VALO.md` applies globally, and
  `<project>/VALO.md` applies to that project. Valo captures both when the Codex thread starts and
  delivers them directly. A later file edit applies to a future thread, not the snapshot already
  running.
- Native `AGENTS.md` and `CLAUDE.md` files stay provider-owned and untouched on disk, but a normal
  Valo thread suppresses their discovery. Valo never mirrors one into the other or copies either
  into `VALO.md`. Shared rules belong in `VALO.md`; rare model-specific tuning belongs in the
  per-model prompt. Valo creates both `VALO.md` files when missing; see `context-control.md`.
- Open **System Context** at the top of a normal Codex chat to inspect the Valo prompt, model prompt,
  **Global VALO.md**, and **Project VALO.md** captured for that thread. The shared snapshots are
  read-only for the running thread; the model prompt can be edited there for future threads.
- An older or degraded thread may instead show a clearly labeled historical AGENTS/configured
  instruction chain. That is fallback diagnostic evidence of what the thread received, not the
  normal instruction model and not a shared authority.
- Codex runs locally, driven by Valo — same project folders and shared Valo tools where supported.
- **Codex memory stays native to Codex.** Valo passes the Codex tab's single choice into Codex's read and learning controls for each new app-server process. Valo does not rewrite Codex's shared configuration file or present Codex memory as Claude memory.
- **Valo MemoryCode is shared.** Its concept pages are project files, so the same note can fire when either Claude or Codex touches a mapped file. Shared project memory does not merge the providers' chats.
- **Permission mode.** The chat toolbar offers Ask for everything and Custom permissions. Ask uses Valo's permission cards for ordinary local tool work and the Allowed Folders list for direct file work. Every shell command asks. Codex retains full operating-system file access in both modes. See [permissions.md](permissions.md) for ordinary use and coverage.
- Codex does not use Claude's ordinary provider permissions, but every tool group's switch under **Ask before AI uses this.** in **Tools → Tool Permissions** still applies through Valo's mandatory PreToolUse bridges. Most groups use `valo-tool-permission`; Screen Control keeps its separate older bridge so one action never raises two cards. When a Valo Guard blocks an action, Codex can request a separate Guard override; Allow gives that chat a 60-second exception while the guard stays enabled. Waiting cards have no Valo expiry, but Codex's 24-hour tool-call limit still applies.

## Managed runtime cleanup

On Windows, Valo keeps the newest two valid managed Codex versions under
`<data folder>/Valo System/codex-cli` and removes older eligible versions in the background.
The old seven-day retention period is gone: removal is immediate once safety checks pass,
not an instruction to delete a running version. Two unused sweeps at least a minute apart
and a ten-minute grace after selection still apply. Running binaries, uncertain process
paths and versions without two newer valid replacements are retained. Failed partial
removals remain quarantined for retry. Cleanup never waits on the chat path and does not
remove conversations or the provider login home.

Project transcript mirrors and historical blank-card filling are described in
[data.md](data.md#background-fill-of-blank-archived-codex-chats).

## Tips

- **Not connected?** Open **Settings → Model → ChatGPT** and use the embedded connection flow.
- **Switching providers** — a Codex chat can switch to any other cloud provider (and back) in the same chat from the model selector; only Local needs a fresh chat. See Step 2.

**CLI updates.** Open **Settings → Model → ChatGPT → Updates**. **Update automatically** is off by default and installs a separate copy for Valo chats. Fresh Codex processes use the update without restarting Valo.
