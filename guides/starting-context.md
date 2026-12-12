# How to start Claude Code or Codex with less context in Valo

What does your assistant read before you even say hello? In [Valo](https://getvalo.dev?ref=gh), you can change that before the first message. You can also choose which skills and tools to keep out of the way until you need them.

Across four new Codex chats in Valo, the first request used **3,962 to 3,967 input tokens**, including the question. Each assistant found the right tool on its first search. Here’s how to try it yourself.

## Try a lighter start

1. Open a new Claude or Codex chat. Open **⋯** and tick **Starting context** to put the switch beside the input.
2. Turn it on and select **Fresh**. This skips your global and project instructions too. If you want to keep both, choose **My rules** instead.
3. Try the question below. Afterwards, turn the switch off in a new chat to restore **Default**. Valo remembers your choice for that project and provider.

[See what each setup includes](https://getvalo.dev/guide/starting-context?ref=gh).

## Keep a skill handy

With Valo Pro, if you only use a skill once a month, hide it from routine context. Mention it by name when you want it. For tools, check the [Tools panel](https://getvalo.dev/guide/tools?ref=gh). **Loaded when needed** means the assistant can still request the tool. **Off** means it cannot. The controls depend on the provider. For example, Valo lists Codex’s built-in tools for inspection only.

## Can the assistant still find the right tool?

Try this in a new Fresh chat.

> Before renaming a function, I want to see who uses it and which tests could be affected. Which single capability would you use first? Look it up as you normally would. Do not perform the action, open files, read chats, run shell commands, or change anything. Report the first lookup you tried, whether it included your choice, number of lookup attempts, exact registered name and first sentence of its public tool description. If unavailable, say so. No further action.

Look for Nerve Map in the first set of results. If it took two searches, keep that result too.

We tried four questions in separate Fresh chats with GPT-6.3 Astra at low effort on December 12, 2026. All four starting context options were off. Here’s what Codex reported for the first request in each chat.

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

For each Codex session, we read the first token_count event with usage data and took info.last_token_usage.input_tokens. That includes cached input once and excludes the assistant’s reply. Later requests include search results and can be much larger. Your project, tools, model and build can all change the count. These measurements cover Codex on one setup. We haven’t measured a savings percentage against Default.

On build 84e8efd46, the right tool appeared in the first search for all four questions. Two earlier runs each got three first hits out of four. All three runs eventually found every tool. We checked the reported searches against the catalog. The assistants sometimes searched differently, so these few trials cannot tell us why the results changed. We only tested finding the tools. We didn’t ask the assistants to run them.

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
