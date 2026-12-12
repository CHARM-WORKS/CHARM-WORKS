# Valo Toolkit for AI code review

Give two assistants the same file. Ask one what’s wrong today. Ask the other what would break if the file format changed tomorrow.

We use these five prompts and a [code quality guide](style-guide.md) to build [Valo, the workspace for AI](https://getvalo.dev?ref=gh). You can copy them into your own project for free. All you need is an assistant that can read Markdown.

## Try it on one file

Start with [the script we use to measure the first request in a Codex chat](../guides/codex-start.mjs). It reads a local session record and prints a few numbers. You can review the source without opening a real chat log.

1. Give one chat the script and [Code Reviewer](agents/code-reviewer.md).

   > Review this script without editing it. A request has 3,962 input tokens, of which 3,840 were cached. What will it report? Point to the code that decides. Could a parsing error print private chat text?

2. Give a second chat the same script and [Durability](agents/durability.md).

   > Review this script without editing it. What if the log ends halfway through a request? What if a later request has complete counts? Find one case worth testing and explain what the script does today.

3. Compare the answers. A good review shows where the numbers come from, which cases are handled and what’s still uncertain. Ask for a small test using invented data if the answer depends on a guess.

The cached tokens are already part of the 3,962. [The original experiment](https://getvalo.dev/blog/codex-starting-context?ref=gh) shows why we check the first request separately.

## Choose the review you need

| Prompt | Question it answers | Can it edit? |
|---|---|---|
| [Code Reviewer](agents/code-reviewer.md) | Does the change work with the code that calls it? | No |
| [Durability](agents/durability.md) | What might break after a restart, a delay or a later change? | No |
| [Organizer](agents/organizer.md) | Which part of the project should own this behavior? | Only if asked |
| [Tidier](agents/tidier.md) | What can we simplify without changing behavior? | Yes |
| [Validator](agents/validator.md) | What have we actually tested, and what remains unverified? | No |

These are instructions for the assistant. Set access and approval permissions in your workspace separately.

For a larger change, use the [five-agent workflow](quality-pipeline.md). Run the two read-only reviews together. Give editing tasks to one assistant at a time and check the finished change with Validator. Tell it which commands your project uses for tests and type checks.

## More from Valo

The [public Toolkit](https://getvalo.dev/blog/toolkit?ref=gh) also has examples for [prompt review](https://getvalo.dev/blog/toolkit?ref=gh#prompt-engineer), [web research](https://getvalo.dev/blog/toolkit?ref=gh#web-researcher) and [file-linked project notes](https://getvalo.dev/blog/toolkit?ref=gh#concept-pages).
