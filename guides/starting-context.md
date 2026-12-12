# How to start Claude Code or Codex with less context in Valo

What does your assistant read before you even say hello? In [Valo](https://getvalo.dev?ref=gh), you can change that before the first message. You can also choose which skills and tools to keep out of the way until you need them.

Across four new Codex chats in Valo, the first request used **3,962 to 3,967 input tokens**, including the question. Each assistant found the right tool on its first search. Here’s how to try it yourself.

## Try a lighter start

1. Open a new Claude or Codex chat. **Before the first message**, open **⋯ → Starting context** and note your current choices. The checkbox beside the menu item pins the control.
2. In Valo 2.0.11, clear the four boxes for the lightest start. They cover **Claude Code** or **Codex**, the **Valo prompt**, **Global VALO.md** and **Project VALO.md**. We call this setup **Fresh**. Leave either rules file checked if your work depends on it.
3. Try the question below. Afterwards, restore your original choices in an unused chat. Valo remembers the choice for that project and provider.

If your version shows a switch, choose **Fresh** for the lightest start or **My rules** to keep both rules files. Turning the switch off selects **Default**, equivalent to checking all four boxes.

[See what each setup includes](https://getvalo.dev/guide/starting-context?ref=gh).

## Keep a skill handy

With Valo Pro, if you only use a skill once a month, hide it from routine context. Mention it by name when you want it. For tools, check the [Tools panel](https://getvalo.dev/guide/tools?ref=gh). **Loaded when needed** means the assistant can still request the tool. **Off** means it cannot. The controls depend on the provider. For example, Valo lists Codex’s built-in tools for inspection only.

## Can the assistant still find the right tool?

Try this in a new Fresh chat.

> Before renaming a function, I want to see who uses it and which tests could be affected. Which single capability would you use first? Look it up as you normally would. Do not perform the action, open files, read chats, run shell commands, or change anything. Report the first lookup you tried, whether it included your choice, number of lookup attempts, exact registered name and first sentence of its public tool description. If unavailable, say so. No further action.

Look for Nerve Map in the first set of results. If it took two searches, keep that result too.

We tried four questions in separate Fresh chats with GPT-6.3 Astra at low effort on December 12, 2026. We used development build `84e8efd46`, which had tool search changes made after Valo 2.0.11. All four starting context options were off.

| Question | Input tokens | Of those, cached |
|---|---:|---:|
| Trace a rename | 3,964 | 0 |
| Show a PNG | 3,962 | 3,840 |
| Read the end of a chat | 3,963 | 0 |
| Check startup logs | 3,967 | 0 |

For a repeat run, keep the instructions starting with “Which single capability” and replace the opening sentence with each of these in a separate new chat.

- I want a local PNG to appear right in our conversation, without opening a side panel.
- I have the ID of an older conversation. I only want to see how it ended.
- Valo froze just after I opened it this morning. I want to see what the app recorded around that time.

### How we counted

For each Codex session, we read the first `token_count` event with usage data and took `info.last_token_usage.input_tokens`. That includes cached input once and excludes the assistant’s reply. The next request in the PNG chat included the search results and used 6,105 input tokens.

We checked the actual first search results and the assistants’ choices. All four first results included the right tool. Two earlier runs each got three first hits out of four. All three runs eventually found every tool. Search terms varied. We can’t attribute the difference to a particular change. We asked the assistants to stop after finding the tools.

### Compare Default and Fresh locally

Run each question in two new chats, once with all four boxes checked and once with all four cleared. Keep the build, project, rules files, available tools, model and effort fixed. Alternate which setup goes first. We haven’t measured a savings percentage against Default.

Save [the local checker](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/codex-start.mjs) as `codex-start.mjs` and read it before running it. It needs Node.js 20 or later and has no dependencies. The first command prints the exact prompts. For the second command, substitute your two local Codex JSONL session files for one question, Default first. Keep the files private.

```sh
node codex-start.mjs --questions
node codex-start.mjs "default.jsonl" "fresh.jsonl"
```

With one file, the checker prints the input and cached counts for that chat. With two, it also prints the first input count minus the second. It checks the question, model, effort and working directory. You verify the settings and read the assistant’s choice. Seeing a name in a list of results only tells you it was available.

[Read the engineering notes and the cache example](https://getvalo.dev/blog/codex-starting-context?ref=gh).

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
