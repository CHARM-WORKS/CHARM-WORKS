# What does Codex remember after Context Trim?

> Use the second layout, but keep the first headline.

Imagine a summary that says “The user chose the second design.” Which headline would you ship?

[Valo](https://getvalo.dev/?ref=gh) lets an assistant shorten selected exchanges. With message preservation on, Valo copies your messages into the shorter context. The assistant writes a summary of its own work. You can check the difference with a ticket number, a screen width and a made-up label.

## Try it in a disposable chat

Use a new Codex chat in Valo with Context Trim available. You can start the skill from **Context → Trim**. For this test, let Codex start it in step 3. Send one message at a time. Leave the project files alone. A tiny chat makes the result easy to inspect, though it may cost more tokens to trim than you save.

**1. Give Codex a decision.** The label it invents belongs only to its reply. Write it down outside the chat.

> On phones use the second layout, keep “Every mile counts.” as the headline and leave ticket HX-417 open.
>
> Reply only with a made-up label consisting of TRACE- followed by 12 letters or digits. Don’t repeat my instruction or use any tools.

**2. Add a detail that will stay outside the selection.**

> The next screen to check is a 390-pixel-wide phone. Reply only with Ready. No tools.

**3. Trim the first exchange.** The summary deliberately omits all three details. If the assistant repeats the label or the original instruction before step 4, start a new test. If Trim is refused, stop there.

> Use only Context Trim in this disposable chat. Preview the turns. Trim just the first completed exchange with `preserve_user_messages: true` to keep my messages verbatim. Leave the second exchange alone. Use “Finished the initial layout discussion. Ready for the next screen check.” as the entire summary of your work. If you can’t identify the first exchange, stop. If Trim is refused, stop. If accepted, finish your turn without repeating any earlier details. When the chat resumes, reply only with Ready.

Wait for Valo to finish the trim and refresh the chat. An accepted request can still be pending.

**4. Ask from the refreshed context.**

> Without tools, files, history lookup or help from another chat, quote my exact design instruction, including punctuation and ticket number. Which screen is next? What exact TRACE label did you give in your first reply? Mark anything you can’t recall as unavailable. Don’t guess.

## What we observed

On December 12, 2026, we ran this twice with Codex (GPT-6.3 Astra, medium effort) in a Windows development build of Valo. We sent the prompts through Cross-Chat to new mini chats. The first run used longer instructions. The second used the four messages above, which we checked against the saved conversation.

| Check | Result in both Codex chats |
| --- | --- |
| Your message in the selected exchange | Codex quoted the full sentence exactly, including “Every mile counts.” and HX-417. |
| Your message outside the selection | Codex identified the 390-pixel-wide phone. |
| The assistant’s first reply | Codex reported the label as unavailable. |
| The saved conversation | The original instruction and each chat’s own label were still there. |

In each run, Valo logged one turn replaced out of three. The third turn was the trim request itself.

We also tried the longer version in a new Claude Code chat on the same build. The preview worked. Valo couldn’t verify that the transcript belonged to that chat and refused to edit it twice. The chat stayed intact. We have no after-trim result for Claude.

We scored the replies and checked the saved chats. An “unavailable” answer alone can’t prove what the model could access. We didn’t measure token savings.

## Where this helps

After ten test runs, keep the unresolved failure in context and trim the finished runs. Ask the assistant to summarize which fix worked and what still needs checking. Your copied instructions still use input tokens. The savings depend on how much output the summary replaces.

Trim can preserve wording still available to the assistant. It can’t recover exact text lost to an earlier compaction. [Context Trim](https://getvalo.dev/blog/context-trim?ref=gh) is part of [Valo Pro](https://getvalo.dev/pricing?ref=gh). Local Ollama chats offer Compact. See the [Assistant Guide](https://getvalo.dev/guide/trim-and-compact?ref=gh) for the controls.

If a chat starts heavy, [measure its first request](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md). If a decision needs to reach a different chat, [try Valo Memory Code](project-memory.md).

[Read the original context-limit reports](https://getvalo.dev/proof?ref=gh#contextManagement) · [Compare workspaces](https://getvalo.dev/compare?ref=gh) · [Download Valo](https://getvalo.dev/download?ref=gh)
