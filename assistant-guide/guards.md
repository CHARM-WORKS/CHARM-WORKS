# Guards

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/guards?ref=gh)

Guards are shell scripts that run automatically when an assistant uses a tool. They fire before or after specific tool calls — blocking dangerous commands, protecting critical files, or running cleanup.

| Page | Topic |
| - | - |
| [Off Limits](off-limits.md) | Block private folders and system locations |
| [Guard approvals](guard-approval.md) | Resolve a block or a waiting override |
| [Destructive Delete Protection](delete-files.md) | Understand recycling, permanent deletes and linked paths |
| [Provider coverage](guard-providers.md) | Register project hooks and check which provider runs them |
| [Custom Guards](custom-guards.md) | Write and test a rule |

## Where to Find Them

A Settings request names the Guard whose rules the person is looking at. Explain briefly
what you can help with, then ask what they want protected or which rule surprised them.
Offer a plain explanation or a supported rule change; read the limits below before promising
one. Fixed built-in boundaries refuse individual overrides. Keep the conversation
on the person's need, and never turn a help request into permission to weaken protection.

Open **Settings → Protection**, then select the **Protection** inner tab. The sidebar opens **Off Limits** first. The **Protection** inner tab lists the shipped guards with their switches and rule lists; workflow hooks and Valo MemoryCode live in the **Automation** tab at the top of Protection. The left panel's Tools entry has two sub-tabs: **Tool Permissions** for each tool group's switch under **Ask before AI uses this.**, and **Tool Context** for the tool catalog and context controls.

**Automation** lists discovered shared and project hooks, including custom filenames; security switches stay on Protection. Its switches manage Claude registrations: turn a project hook on to add its command to `<project>/.claude/settings.json`, off to remove it. A script in `<project>/.claude/hooks/` does nothing in Claude until registered. Start a new Claude chat after changing registrations. Discovery requires the current platform's extension and [Guard metadata](custom-guards.md); use **Refresh hooks** after adding a script.

## Install and data folder protection

**Untrusted Install Protection** checks release age for npm and pip. For the other supported package managers, Valo asks because it cannot check a publish date. The guard checks direct installs, excluding local-source installs, searches, package queries and system upgrades without named packages. Commands quoted in a search or commit message are text. An install inside a script, application or shell wrapper falls outside this check.

For a version flagged as too new, **Try Older Version** asks the assistant to find a compatible version old enough to pass the age check. Normal install checks still apply. The settled card reads **Asked for an older version**, and nothing in the original command ran. **Deny and Ask** followed by the assistant name means explain the warning and wait. **Install Anyway** approves the requested install at this check. Without approval or a specific alternative choice, stop. Never treat an unanswered card as permission to try a different version or as proof the person declined.

**Valo Data Folder Protection** checks for loose JSON files directly under the data folder. A block directs the assistant to use the folder named by `VALO_SCRATCH_DIR` for temporary files and the project for finished work. The Guard never redirects writes. There is no Scratch switch under Automation. Its seven built-in JSON files remain writable. Other extensions and subfolders, including projects and Valo System, are outside its scope. The check does not cover writes from scripts, application code, wrapped or nested shells, PowerShell Set-Content or Keyguard. It disables itself if Valo cannot identify the data folder.

## Fixed Built-In Boundaries

The **Protection** inner tab has six Guard switches. Five pause for 60 seconds unless the person selects **Keep off**. **Untrusted Install Protection** requires Pro and stays off until re-enabled. A [chat override](guard-approval.md) leaves these settings unchanged.

**Pause safety checks** pauses every Valo Guard and hook, including fixed checks, until Valo restarts. The Guard switches appear off and disabled during the pause. See [Protection settings](settings-protection.md#protection).

**Secret Files** stays locked in Automation. The **Off Limits** switch on the Protection inner tab controls both **Excluded Paths** and **Protected Folders**. All three hooks refuse chat overrides.
Their scripts inspect supported tool requests, including Terminal commands. This is command
inspection, not an operating-system sandbox: indirect scripts and missing path context can
fall outside what a hook can establish. Do not promise that an enabled switch proves every
possible way of accessing a file is covered.

You can change what Excluded Paths and Protected Folders cover in Settings → Protection → Off Limits.

## Protected Folders — privacy and per-folder control

[Set Off Limits for private folders and system locations](off-limits.md).
