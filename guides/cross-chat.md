# How two Valo chats tracked down a 3,968-token discrepancy

One assistant was preparing [a GitHub guide about starting context](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md). Another worked on Valo's diagnostic logs. A number in a test run connected the two jobs.

The final request in one Codex trial showed **6,105 input tokens** in the provider record. Valo's diagnostic log printed **10,073**.

Where did the extra 3,968 come from?

## The message that crossed projects

The chat writing the guide used **Cross-Chat** to send the logging chat the two counts, the relevant code locations and a hypothesis. Here is the question in plain English.

> Codex says 3,968 of the 6,105 input tokens came from cache. Is the log adding them a second time?

It was. Claude reports cached reads separately. Codex includes them in the input count. The logging code had added them again for Codex.

| What the log counted | Tokens |
| --- | ---: |
| Codex input, including cache reads | 6,105 |
| Cached portion added again | 3,968 |
| Incorrect logged total | 10,073 |

The logging chat corrected the calculation and reported passing tests. The discrepancy was in the log. We measured what the log displayed. We did not test billing.

The guide used the provider's **first** request, which had 3,962 input tokens in this trial. The larger numbers above came from the **last** request, after the assistant had looked up a tool.

## Try it with Claude and Codex

Open a chat for each in Valo. Give one a question that depends on work the other has already done.

> Ask the chat that ran the tests which case failed and what it expected. Read its answer, then explain whether we need a code change or a better test.

Cross-Chat can reach a chat in another project. The sender can keep working and get notified when the recipient finishes. You can open either conversation and see what happened. You choose what to share, so send the smallest example that explains the issue.

## When the other chat is on another computer

Our logging example stayed on one computer. Imagine instead that a bug only shows up on a Windows machine while you work on a Mac. The chat on the Mac can ask the chat on Windows to check the failing case and send back the result.

[ValoLink](https://getvalo.dev/guide/valolink?ref=gh) connects those two specific chats over the internet. With Valo Mail set up and both vaults unlocked, open **More → ValoLink** in one chat and choose **Create Link**. Enter the one-time code on the other machine. The messages are encrypted. Switching projects leaves the link attached to the two chats you paired.

ValoLink and running Claude and Codex in separate chats are included in Valo Free. Sending messages between them uses [Cross-Chat](https://getvalo.dev/guide/cross-chat?ref=gh), part of Valo Pro.

[Read reports about concurrent sessions](https://getvalo.dev/proof?ref=gh#concurrentSessions) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

Adapted from [Run Claude Code and Codex on the Same Project](https://getvalo.dev/blog/claude-code-and-codex-together?ref=gh), with a case from our own work.

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
