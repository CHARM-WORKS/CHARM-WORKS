# Context Trim in Valo keeps your exact words

> Use the second layout, but keep the first headline.

Ten test runs later, an assistant could shorten that to “The user chose the second design.” It's an entirely plausible summary. It's also how you lose the headline.

## Who gets to shorten whose words?

With Context Trim, the assistant picks completed exchanges and writes a short account of its own work. **Valo copies your messages from those exchanges word for word.** The assistant never has to reconstruct your side from memory.

Here's an example of what the next request could carry after trimming the test runs.

| Source | What travels forward |
| --- | --- |
| Your original message | “Use the second layout, but keep the first headline.” |
| Assistant's summary | “Layout two passed on desktop. Check the narrow mobile view next.” |
| Ten runs of test output | The summary carries the result. The original output stays in the readable chat history. |

Exchanges outside the selection stay in working context. You can scroll up to the original conversation in the same chat. Your copied words still cost input tokens. The space comes from dropping the bulky work around them.

## Try it after a long debugging session

> Trim the finished test runs. Keep the unresolved failure in context. In your summary, tell me which fix worked and which browser you still need to check.

The best time to do this is while the original messages are still in the assistant's working context. Once a provider has compacted earlier turns, Trim can't promise to reconstruct their exact contents from that summary.

Context Trim is a Valo Pro feature. [The Assistant Guide](https://getvalo.dev/guide/trim-and-compact?ref=gh) explains how trimming works across providers.

**Which problem are you solving?** If the chat starts heavy, try [Fresh](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md). If a decision needs to survive into another project session, see [Valo Memory Code](project-memory.md).

[Read reports about full context windows](https://getvalo.dev/proof?ref=gh#contextManagement) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

Adapted from [Context Trim keeps your words in the room](https://getvalo.dev/blog/context-trim?ref=gh).

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
