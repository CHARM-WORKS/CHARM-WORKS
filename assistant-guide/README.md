# Valo Assistant Guide

Valo 2.6.0 · [What Valo is](index.md) · [Guide on getvalo.dev](https://getvalo.dev/guide?ref=gh) · [Download Valo](https://getvalo.dev/download?ref=gh)

[Claude Code](claude.md) · [ChatGPT via Codex](codex.md) · [Ollama](settings-model.md#local) · [Cross-Chat](cross-chat.md)

## Getting started, settings and help

- [Getting started, settings and help](topics-settings.md) — Downloads, setup, Free and Pro pricing, updates and bug reports
- [First-run setup](first-run.md) — Choose a partner and data folder or open an existing project
- [Settings](settings.md) — Find a setting by category or show it beside the chat
- [Free and Pro](plans.md) — Compare prices and features, start a Pro trial or check subscriptions, Teams and referrals
- [Updates & Downloads](updates.md) — Windows, macOS and Linux downloads, installer checks and automatic updates
- [Tips for working with AI in Valo](tips.md) — The reply to give when someone asks for Valo help or AI tips
- [Find and show a setting](settings-navigation.md) — Search settings, explain an orange gear or use settings\_control
- [Appearance and layout settings](settings-appearance.md) — Theme, watermark, chat size, project tabs and workspace size
- [Video and Film settings](settings-video.md) — Set generation defaults, connect BytePlus or find Film output
- [Protection settings](settings-protection.md) — Folder access, guard switches, custom hooks, privacy and Sandbox
- [Workspace and developer settings](settings-workspace.md) — Data folder, workspace configuration and development options
- [Account, mobile and shortcut settings](settings-account.md) — Subscription, billing, mobile access and navigation shortcuts

## AI providers and models

- [AI providers and models](topics-providers.md) — Find the Valo setup guide for your AI provider, compare sign-in options and see how local chats work.
- [Model settings and Local models](settings-model.md) — Run local models with Ollama in Valo, check which models fit your computer and choose an AI for new chats.
- [Provider API keys](provider-connections.md) — Save a key in the vault or switch a Claude or Codex chat to API billing
- [Claude](claude.md) — Connect Claude Code to Valo, check whether a chat uses your Claude subscription or an API key, and see when your usage resets.
- [Codex](codex.md) — Connect Codex to Valo with ChatGPT, choose a model and reasoning effort, and resume work after a usage limit resets.
- [GLM](glm.md) — Connect a Z.AI Coding Plan, choose a GLM model and check usage
- [Tinker](tinker.md) — Connect Tinker in Valo with a Thinking Machines key. Check billing, choose Inkling 2 Small and see which tools it can use.
- [DeepSeek](deepseek.md) — Connect a DeepSeek API key in Valo. Check your prepaid balance, choose a hosted model and see where requests go.
- [Kimi](kimi.md) — Use Kimi in Valo with a Kimi Code membership or a pay-as-you-go platform key. Check which account pays for a chat and which models you can choose.
- [Gemini](gemini.md) — Gemini CLI setup, API key, available models and usage estimates
- [Cursor](cursor.md) — Install the CLI, connect by browser or API key and check usage limits
- [Reasoning](reasoning.md) — Thinking blocks, effort controls by provider and thinking highlights
- [Local Incognito chats](incognito.md) — Choose a local model before your first message in Valo’s Incognito preview. See what closing the tab discards and which files remain.

## Chat and context

- [Chat and context](topics-chat.md) — Messages, attachments, voice, Live mode, instructions and compaction
- [Chat](chat.md) — Choose an assistant, change local models between turns, send attachments, pause a reply or resume after a provider failure in Valo.
- [Files, pictures and diagrams](chat-media.md) — Attach files, link local paths and preview images, videos, diagrams or memes
- [Voice and notifications](settings-voice.md) — Dictation, speech cleanup, read aloud and reply sounds
- [Live mode](live-mode.md) — Talk while Claude works in apps on the screen, paint together or let it use Valo itself
- [Trim and Compact](trim-and-compact.md) — What survives compaction and when a trim takes effect
- [Starting context](starting-context.md) — Choose Default, Fresh, Valo only, My rules or Customize before a Claude or Codex chat starts
- [Shared instructions](context-control.md) — Find out which global, project and provider instructions reach Claude Code, Codex and other assistants in Valo.
- [What reaches the model](model-context.md) — How hidden skills, spoken requests and composer hints affect a turn
- [System Context](system-context.md) — Inspect captured instructions, tool definitions and token estimates

## Workspace and media

- [Workspace and media](topics-workspace.md) — Projects, files, terminals, map, appearance, video, Valo Streamer (Prompter, live transcript, AI viewers, YouTube chat)
- [Workspace](workspace.md) — Switch or restore projects, manage tabs and panels, browse files and edit code
- [Keyboard Shortcuts](shortcuts.md) — Check default keys and change bindings
- [Terminals](terminal.md) — Run commands in Valo’s terminals, keep a process running or regroup lines in a text file without retyping them.
- [Live Preview](live-preview.md) — Inspect pages, edit preview text or play a local MP4
- [Project Map](map.md) — Follow your assistant on the project map in Valo. Explore how files connect and adjust the layout, colors and labels.
- [Custom looks](appearance.md) — Change the look of your Valo workspace, check contrast or return to an earlier theme.
- [YouTube captions](youtube-captions.md) — Interpret a chat link hint and retrieve available captions
- [Valo Streamer](prompter.md) — Formerly Valo Prompter: teleprompter-style live transcript, YouTube chat and AI viewers. Setup, settings, saved sessions, privacy and fixes. Not Streamer Mode
- [Video Generation](video-generation.md) — Set up Seedance on BytePlus ModelArk, check activation costs and troubleshoot failed clips
- [Film tab and video storage](film-storage.md) — Choose where Film saves videos or find earlier work
- [Valo Memes](public-feed.md) — Share posts on the public feed, react to others and check identity and deletion limits

## Browser, apps and tools

- [Browser, apps and tools](topics-tools.md) — Screen Control and Live mode for apps, browsers and Valo, Dev Browser, connectors
- [Screen Control on Windows and macOS](screen-control.md) — Use desktop apps or the person’s browser, connect the add-on and choose a Firefox profile or container
- [Tools](tools.md) — Check provider tool lists and set visibility in Tool Context
- [Dev Browser](browser.md) — Test sites in a separate Playwright session with its own sign-ins
- [Project tools and approval](project-tools.md) — Review MCP servers, approve changed definitions and check connections
- [Connector sign-in](connector-sign-in.md) — Sign in to a project server or renew an expired connection
- [Tool loading and discovery](tool-loading.md) — Find a missing tool and check how the provider loads it
- [Codex direct tool manuals](codex-direct-tools.md) — Look up a Codex tool by name or task, including how to call nested tools

## Safety, privacy and passwords

- [Safety, privacy and passwords](topics-safety.md) — Permissions, Guards, Off Limits, Keyguard, and Streamer Mode (hide secrets on screen)
- [Permissions](permissions.md) — Choose when Claude Code and Codex should ask you, review tool approvals and keep private folders off limits in Valo.
- [Guards](guards.md) — Check why Valo stopped an action, where to review your Guards and which protections always apply.
- [Off Limits](off-limits.md) — Block a private folder or change a preset
- [Secrets & Passwords](secrets.md) — Save API keys, use Keyguard, set approvals or recover a vault
- [Deleting files and folders](delete-files.md) — Check Destructive Delete Protection, linked paths, recycle failures and permanent deletion
- [Passwords in web forms](password-form-filling.md) — Save payment cards and fill sign-in or checkout forms
- [Streamer Mode](streamer-mode.md) — Hide secrets, passwords, API keys, emails, paths and custom words while sharing the screen (screen redaction). Not Valo Streamer
- [Guard approvals](guard-approval.md) — Resolve a block or a waiting override
- [Provider coverage](guard-providers.md) — Register project hooks and check which provider runs them
- [Custom Guards](custom-guards.md) — Write and test a rule
- [Off Limits troubleshooting](off-limits-troubleshooting.md) — A switch and a block disagree, or terminal inspection fails
- [Passwords panel and approvals](vault-approvals.md) — Store entries, approve use or require approval for deletion
- [Use Keyguard](vault-tools.md) — Choose the appropriate tool for a saved credential
- [Recover a previous vault](vault-recovery.md) — Restore a verified copy after unlocking or recovery problems

## Search and project knowledge

- [Search and project knowledge](topics-search.md) — Find a file, understand what depends on it and bring back a project decision when a new chat needs it.
- [Valo Search](search.md) — Search project files, documents and past chats in Valo. See what the index covers, how results are ranked and what to try when a result is missing.
- [Project indexing](indexing.md) — Index a project in Valo, exclude private folders and check when search results need a refresh. See how your AI provider helps summarize code.
- [Valo Memory Code](valo-memory-code.md) — Save a project decision once in Valo Memory Code. Connect it to several files so your assistant can find it when the work calls for it.
- [The Nerve Map](nerve-map.md) — Trace callers, types and tests affected by a change
- [Wiring](wiring.md) — Find import cycles and imports that violate zone boundaries
- [Pressure Points](pressure-points.md) — Find files that are both complex and frequently changed in Git

## Skills and agents

- [Skills and agents](topics-skills.md) — Find, create, hide or archive them
- [Using skills and agents](skills-and-agents.md) — Run a skill or agent, archive it, back it up or delete it
- [More skills](add-ons.md) — Request featured skills by name or move items back to Skills or Agents
- [Skill and agent visibility](skill-agent-visibility.md) — Show, hide or discover skills and agents across providers
- [Create a skill or agent](skill-agent-authoring.md) — Choose project or global scope, write the files and check provider discovery

## Teamwork, schedules and phone access

- [Teamwork, schedules and phone access](topics-teamwork.md) — Mini chats, Cross-Chat, reminders, Telegram, ValoLink and Valo Mail
- [Mini chats and chat families](mini-chats.md) — Use mini chats in Valo to split a job between assistants. See which chat leads, how workers report back and how to restore a chat family.
- [Cross-Chat](cross-chat.md) — Ask another Valo chat a question, even across projects. Find the right chat, get a notification when it finishes and read the reply.
- [Schedules](schedules.md) — Set reminders, schedule chat work and check delivery after a restart
- [Telegram](telegram.md) — Connect Telegram to Valo, answer a request from your phone and pick up the same chat when you return to your computer.
- [Valo Mail](mail.md) — Set up encrypted Nostr mail, back up the identity key and message contacts
- [ValoLink](valolink.md) — Pair Valo chats on two computers, send a message or unlink a device. Each computer needs Valo Pro or an active trial.
- [Harnesses and Progress](harnesses.md) — Save a plan in Valo, track progress beside the project map and mark the decisions that need your attention.
- [Delivery and restart](schedule-delivery.md) — Missed runs, confirmation, failed delivery and restart behavior
- [Project groups](schedule-groups.md) — Group, move, cancel or recover timers and reminders
- [Schedule panel](schedule-panel.md) — Search, pause and open scheduled chats
- [Scheduled mini chats](schedule-minis.md) — Set a timer in a mini or restore it under its parent
- [Minis and schedules](minis-and-schedules.md) — Follow a reference from an older guide

## Data and chat recovery

- [Data and chat recovery](topics-storage.md) — Storage, backups, migration, encryption, missing chats and chats that open empty
- [Data & Storage](data.md) — Locate your Valo data folder, make a backup or find chats from a project you removed.
- [Move or reopen a data folder](data-migration.md) — Move data in Settings, resume an interrupted move or find chats missing after a move
- [Encrypted Workspace](encrypted-workspace.md) — Set up, unlock or leave an encrypted data folder and manage free space
- [Scratch and Project Shelf](scratch-and-shelf.md) — Clear disposable files or keep reusable work with a project
- [Logs and empty chats](logs.md) — Report a problem in Valo, check an empty chat alert and find the recovery steps for an older Claude conversation.
- [Manual migration on Windows](migration-windows.md) — PowerShell fallback when the built-in migrator cannot run
- [Manual migration on macOS or Linux](migration-posix.md) — Shell fallback when the built-in migrator cannot run
- [Manual migration verification](migration-verification.md) — Check copy exclusions, verify the destination and restart
