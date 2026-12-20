# Off Limits

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/off-limits?ref=gh)

To show the controls beside the chat, call `settings_control` with action `show` and page `protection-offlimits`. The person chooses what to block.

- **Pause the folder hooks.** Open **Settings → Protection → Protection** and switch **Off Limits** off. It starts on and comes back after 60 seconds unless the person selects **Keep off**. This removes both folder hooks from Claude and Codex. Running Codex chats refresh when idle. Turning it back on restores the saved custom locations and preset choices. Secret Files stays active. Disk search and desktop inspection also have their own path checks.
- **Add a private folder.** Open **Settings → Protection → Off Limits**. Under **Custom locations**, choose **+ Add folder** and select the folder. Excluded Paths protects those locations during supported file operations. With Off Limits on, a location in both lists stays blocked.
- **Change a preset.** Each folder has its own switch. **OS-sensitive** folders start on. **Privacy extras** start off because people often keep projects there. Optional presets include Kubernetes, Docker and Azure CLI folders. Check the rows shown on this computer.
- While safety checks are paused, or the **Off Limits** switch is off, the Off Limits page reads **Off Limits is off. Your folder choices are saved.** The person can still edit them; they apply when Off Limits is active again. See [Protection settings](settings-protection.md#protection).
- **Explain a block.** Protected Folders blocks recognized access. On macOS this can prevent permission popups. On Windows, defaults include Chrome, Edge and Firefox profile data. Valo’s own data folder has an automatic exception under a protected parent. Windows Program Files permits structured Read, Grep and Glob operations. Writes and shell commands have no such exemption.

Turning off a preset removes this guard’s restriction for that folder. Secret Files still applies to credential files such as `.env`. A shell path shortcut like `$env:NAME` is a separate mechanism. These guards inspect supported operations. They cannot guarantee isolation from arbitrary programs.

| Page | Topic |
| - | - |
| [Off Limits troubleshooting](off-limits-troubleshooting.md) | A switch and a block disagree, or terminal inspection fails |
| [Allowed Folders and permission modes](permissions.md#keeping-the-assistant-out-of-private-folders) | Limit the assistant to selected folders or protect selected private ones |
