# Model settings and Local models

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-model?ref=gh)

## Model

Clicking **Model** lands on Defaults. Each provider has its own tab at the top of the Model page. All are available in every build.

Claude, ChatGPT, Gemini, DeepSeek, Kimi, GLM, Tinker, and Cursor put **Connection** first, followed by **Model** where
the provider already offers model settings. Claude, Codex and Gemini show a pulsing dot on **Updates** when a newer version is available.
The CLI row shows the installed version and offers **Update** when one is available. For a Codex desktop, Homebrew or standalone installation, **Update for Valo** installs a separate official copy for Valo chats. The Codex desktop app still updates itself. **Update automatically** is off by default for each CLI. See [Claude CLI updates and recovery](claude.md#cli-updates-and-recovery) for automatic updates and the previous executable. Codex uses its own copy for automatic updates, including when the existing installation came from npm, the desktop app, Homebrew, or a standalone installer. Gemini keeps using the release tested with Valo for its managed installation. Fresh processes use the updated CLI without restarting Valo. An open Settings window briefly shows the installed version in its header. A running CLI update, its result,
and its recovery action stay visible even while **Updates** is closed. The **Claude connection**, **Codex
connection**, and **Cursor connection** rows show **Connected** for a ready account sign-in
with no outstanding warning, not for an API key. Expand the row for the active route and
CLI version when available. **Sign-in saved** means Valo found a ChatGPT sign-in but
hasn't confirmed it. A failed sign-in can reopen the connection controls.

GLM, DeepSeek, Kimi and Tinker show [guided key setup](provider-connections.md#guided-key-setup) before the usual rows. [Gemini](gemini.md) includes installation.

Each saved API-key block shows a named link to the provider's key page, **Get a key at Anthropic Console**, **Get a key at OpenAI**, **Get a key at Z.AI**, **Get a key at Thinking Machines**, **Get a key at DeepSeek**, **Get a key at Kimi Code**, **Get a key at Kimi platform**, **Get a key at Google AI Studio** or **Get a key at Cursor**, including
while checking or repairing Passwords. **saved** means stored, not accepted. After a chat reports
a rejection, look for **Key was rejected** (Gemini, GLM, Tinker, DeepSeek or Kimi) or **Key didn't work** (Claude, Codex or Cursor). Use **Replace key…**
in the open row. Account and key warnings are separate. Saving a replacement clears the warning but doesn't verify the new key.
Claude, Codex, and Cursor show the key switch, with an info hint, once the key is ready or while the
switch is already on, so the person can turn it off even if Passwords is locked.

After its first Send, a chat can switch between any cloud providers from its **Model selector**
between turns; the next Send carries the chat's history to the new provider (details in
[chat.md](chat.md), **Switching provider mid-chat**). Local stays fixed in both directions and
needs a new chat. The model within a provider can change between turns.

### Defaults

Open **New chats** for **Default provider**, **Model** (except Cursor), and **Permission mode**. Claude, GLM and Codex chats can change modes from their toolbar. Claude and GLM honor the shared mode. Codex uses Custom permissions unless Ask for everything is selected. Gemini and Cursor use Custom permissions, and Local has no permission mode.

In **Defaults → Context size**, open a model row to change its window in 50K steps from 200K to 1M. **Older models** holds earlier large-window models. Choosing a row edits only its size. Claude and GLM show when automatic compaction starts, leaving room for a reply. Codex controls its own trigger. **Defaults → Trim reminder** is one size for every Claude, Codex and GLM chat, from Off to 950K in 50K steps (Off by default). A chat that summarizes sooner is reminded at its last 50K step before the summary. Past that size, Valo sends the working assistant a visible message asking it to load the context-trim skill at the next natural stopping point. It repeats only after another 50K of growth, never wakes an idle chat, and needs Valo Pro. A change applies to open chats at once. These are defaults: one chat can have its own sizes in the context gauge popup (see [Trim and compact](trim-and-compact.md)). Existing provider settings carry over to each eligible model. In Codex and GLM, **Model** opens the starting-model picker. Codex also has rows for **Memory**, **Permissions** and **Usage resets**. Expand a provider's connection row for account details and its API key row for key management. Missing required keys, install steps and sign-in recovery appear directly. While connected, every provider's connection row offers **Sign out**; switching accounts never requires it. Claude, Codex and Cursor sign out with their own CLI (Claude and Codex ask first, because those logins are shared with other apps on the computer). For GLM, Tinker, DeepSeek, Kimi and Gemini, Sign out makes Valo stop using the saved key: chats treat the provider as not connected, the key stays in Passwords, and **Sign in** on the same row uses it again. Sign out never deletes a key, and it never changes the default provider the person chose.

In **Model > Defaults > Usage defaults**, **Ask the assistant to wrap up at 95% usage** is on by default
and applies to Claude and Codex subscriptions. The 95% warning still appears when the switch is off.
**Resume after reset** is off by default and applies to Codex subscriptions. Both switches also
apply to existing chats. The info icons explain provider coverage.

The plan meters shown when hovering the context gauge are also available to every assistant through
the `provider_usage` tool: used share, reset time and how far each window has run, per connected
provider. A person who balances providers can write the split they want in their shared VALO.md
(for example "use Codex and Claude about 60/40"); the Orchestrator skill checks `provider_usage`
before routing work and honors that split. The tool reads the same five-minute cache as the meters.

### Claude

Claude (Anthropic). Connection and billing, **Model → Default model** for new Claude chats, thinking, memory, usage resets and CLI updates.

In Model’s Claude tab, expand **Model** to choose the default for new Claude chats, **Thinking** for Default depth and thinking blocks, **Usage resets** for grants and redemption, or **Memory** for cross-chat memories. The closed rows show current values.

See [Claude connection status](claude.md#connection-status) for sign-in and billing routes.

See [Claude (Anthropic)](claude.md) for connection, model and usage details.

### ChatGPT

**ChatGPT** (OpenAI Codex). ChatGPT sign-in, an optional OpenAI key in Passwords with **Use the API key for Codex chats** to choose the billing route, the starting model for new Codex chats (also available in **Defaults**). The default assistant is selected in **Defaults**. Each chat has separate model and thinking pickers.

Under **Model → ChatGPT**, open [Maximum background agents](codex.md#maximum-background-agents). The default is 8 per chat. The person can use the slider for 1–100 or type a higher number beside it and press Enter. The assistant can show the page with `settings_control` using `action: "show"` and `page: "model-codex"`.

See [Codex (OpenAI)](codex.md) for connection, model and usage details.

### GLM

GLM (Z.AI). Choose the model new GLM chats use, and check whether the Z.AI Coding Plan key is saved in Passwords.

See [GLM (Z.AI)](glm.md) for connection, model and usage details.

### Tinker

Tinker (Thinking Machines). Check whether the Thinking Machines key is saved in Passwords. **Model** names the single model, Inkling 2 Small, and its current gaps.

See [Tinker (Inkling 2 Small)](tinker.md) for connection, billing and limits.

### DeepSeek

DeepSeek. Pay-as-you-go from a prepaid DeepSeek balance; check whether the DeepSeek key is saved in
Passwords. **Privacy** keeps the notice that DeepSeek processes and stores data on servers in China.
Each chat picks DeepSeek V4 Pro or DeepSeek Flash in the chat's model menu. DeepSeek is never the
default for new chats.

See [DeepSeek](deepseek.md) for the key, balance, privacy notice and models.

### Kimi

Kimi (Moonshot). Two keys in Passwords: **Kimi Code API key** (membership, used first) and
**Kimi platform API key** (pay-as-you-go), with **Use the pay-as-you-go key** deciding whether the
second is spent. **Kimi connection** says which key Kimi chats will use. **Model** names the model
new Kimi chats use; each chat picks its own in the chat's model menu.

See [Kimi (Moonshot)](kimi.md) for keys, billing and models.

### Gemini

Gemini (Google). Installation, updates to the CLI version tested with Valo, automatic managed updates and whether a Gemini API key is saved in Passwords.

See [Gemini (Google)](gemini.md) for connection, model and usage details.

### Cursor

Cursor CLI installation, account sign-in, and an optional key in Passwords with **Use the API key for Cursor chats** to choose the connection route.

See [Cursor](cursor.md) for connection, model and usage details.

### Local

On Windows, **Ollama updates** checks the official GitHub release for a registered installation. While Local is idle, Valo checks in the background even with Settings closed. The Settings dot points to a pending update. An assistant opening the page beside chat only reads existing status.

**Download updates automatically** starts off. Click **Download** for the version shown or turn the switch on to get installers in the background. **Cancel download** stops the transfer. If the Ollama desktop app may be updating, Valo waits. Check the Ollama taskbar menu first. Valo can reuse a matching installer from Ollama after it checks the checksum and Windows publisher.

Choose **Show installer in folder** when Local tasks finish. Save work before double-clicking `OllamaSetup.exe`. The installer can stop other local AI apps. Returning to Valo rechecks the version. An update failure leaves Local chat available. This setting is separate from Valo app updates and model downloads.

Run downloaded models via Ollama and choose the default for new Local chats. Open **Ollama** for Local and Incognito chat details. **Start** and **Download Ollama (free)** appear directly when needed. Open **Hardware** for **What can I run?** or **Rescan**. If the installed list fails to load, Valo keeps your choice. Click **Try again** to refresh the list. When Ollama is running with no models, opening Local normally reveals **What can I run?** or, after a saved scan, **Recommendations**. It won’t scan or download anything on its own. After a failed scan, the scan button remains beside the error even when Hardware is closed. Under **Recommendations**, expand a model to see its memory estimate, available tools and install action. For models that fit on the GPU, Settings and the picker show memory at the suggested context size. On Apple Silicon, **unified memory** is shared by the CPU and GPU. The 4K advice for file edits also appears under **Installed models** when the model fits on the graphics card with only 2K of context. It stays selectable. Reopen the chat’s picker after a scan to refresh its estimates. **More options** includes slower models that use regular memory. When only those fit, choose the button showing the number of slower models. **Installed models** shows the default and lets you select or delete a model. The hardware scan recommends suitable models; its saved result feeds Settings and the chat's Local model list. **Rescan** checks again after a hardware change. Moving the data folder to another computer prompts a fresh scan. Regular Local chats are saved and searchable; their own model pickers change only that chat. See [Local model changes](chat.md#local-model-changes) for switching and context fitting. See [Local Incognito chats and private file organization](incognito.md).
