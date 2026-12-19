# Valo guides for Claude Code, Codex and Ollama

Claude’s first search returned 40 tools. The one it used was missing. What did the second search find?

You can replay the search, check a Codex log, test a tiny checkout and see how two identical lines can hide a mistake. These examples come from building [Valo — The Workspace for AI](https://getvalo.dev/?ref=gh). They run offline. You don’t need Valo, an AI account or access to anyone’s chats.

## What can the next chat pick up?

Claude wrote the music for [Last Train to Saturn](https://getvalo.dev/subscriptions?ref=gh#listen).
Codex drew the cover. Imagine that the music and `cover.png` are in your folder, but the player is missing.
How would you tell another chat where to start?

Fill in [NEXT.md](NEXT.md) with the goal, the files, what you checked and what to do next.
Keep private details out. You can use the note if [one subscription hits its limit](https://getvalo.dev/subscriptions?ref=gh#limits).

## Did DeepSeek R1 fit on the GPU?

The card had 641 MiB free. [Check the Ollama readings](ollama/README.md) and see where the model actually ran. You can check all 25 readings in a spreadsheet or [try the memory calculator](https://getvalo.dev/blog/ollama-vram-calculator?ref=gh) for your computer.

## Replay the two searches

Use a [supported Node.js LTS release](https://nodejs.org/en/about/previous-releases). Download or clone [this repository](https://github.com/CHARM-WORKS/CHARM-WORKS), open its `guides` folder and read [tool-search.mjs](tool-search.mjs). Run this command in that folder.

```sh
node tool-search.mjs --demo
```

Look at `containsCalledTool` in the two results. It changes from `false` to `true`. The second search returned **eight** names. Four had appeared in the first search. One of the four new names was the tool Claude used.

The demo reconstructs one reply with invented tool names. [See the original counts](tool-context.md#claude-found-40-tools-and-missed-the-one-it-called) and why they can’t tell us how many tokens a different search would have saved.

## Run all the examples

From the same folder, run the tests. They use Node’s built-in modules and the sample files in this repository.

```sh
node --test checkout/checkout.test.mjs cross-chat.test.mjs packing-list/packing-list.test.mjs tool-search.test.mjs
```

| Test | What to watch for |
| --- | --- |
| [Packing list](packing-list/README.md) | Using line 3 twice instead of line 6 would produce exactly the same file. What catches it? |
| [Checkout](checkout/checkout.test.mjs) | Changing the address clears the old delivery date. Printing the label keeps the gate number on the same line. |
| [Codex log](cross-chat.test.mjs) | One request used 6,105 input tokens. Counting cached tokens twice made the log say 10,073. |
| [Tool search](tool-search.test.mjs) | The script keeps two replies separate and skips incomplete searches. |

These tests check the examples. To see what an assistant actually does, try a walkthrough below.

## Try it in Valo

| Your question | What to try |
| --- | --- |
| [How does AI remember a project decision?](project-memory.md) | Open [just the checkout project](checkout/README.md). Try each edit on a fresh copy and see which memory it brings up. |
| [What survives Context Trim?](context-trim.md) | Compare the words you wrote with a label Codex made up in a disposable chat. |
| [Who sees my GitHub token?](keyguard.md) | Follow a guide from the chat to GitHub and see when Keyguard supplies the credential. |
| [Can Claude Code ask Codex for a second opinion?](cross-chat.md) | Give each chat half the evidence. For two computers, see [what the Mac reported back to Windows](cross-chat.md#what-if-the-other-chat-is-on-another-computer). |
| [Can I keep a tool out of context and still approve its use?](tool-context.md) | Check whether the tool loads on demand or turns off. Then check its permission separately. |
| [How much context does a fresh chat use?](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md) | Run `node codex-start.mjs --questions` to print four prompts. Keep any real session files private. |

[Review an example with two assistants](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/toolkit/README.md) · [Valo Assistant Guide](https://getvalo.dev/guide?ref=gh) · [Free and Pro features](https://getvalo.dev/pricing?ref=gh)
