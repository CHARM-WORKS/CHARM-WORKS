<p align="center">
  <a href="https://getvalo.dev?ref=gh">
    <img src="https://getvalo.dev/og-image.png" alt="Valo — The Workspace for AI" width="460">
  </a>
</p>

<p align="center">
  <strong><a href="https://getvalo.dev/download?ref=gh">Download Valo</a></strong> ·
  <a href="https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/README.md">Assistant Guide</a> ·
  <a href="https://getvalo.dev/subscriptions?ref=gh">Use your subscriptions</a> ·
  <a href="https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/README.md">Examples</a> ·
  <a href="https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/toolkit/README.md">Toolkit</a>
</p>

## Valo — The Workspace for AI

Use Claude Code, Codex and local models in one desktop workspace on **Windows, Mac and Linux**.
Open a project, then choose an assistant for each chat. They can work on the same files
and keep separate conversations. [Get Valo Free from getvalo.dev](https://getvalo.dev/download?ref=gh).

### Where do I start?

- [First setup](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/first-run.md) · [Free and Pro](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/plans.md) · [All guide topics](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/README.md)
- [Claude Code](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/claude.md) · [Codex](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/codex.md) · [Ollama](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/settings-model.md#local) · [DeepSeek](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/deepseek.md) · [Kimi](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/kimi.md) · [More providers](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/topics-providers.md)
- [Let two assistants talk with Cross-Chat](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/cross-chat.md) · [Connect two computers with ValoLink](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/valolink.md)

### Can I use Claude Pro and ChatGPT Plus together?

Yes. [Connect both accounts](https://getvalo.dev/subscriptions?ref=gh) and use Claude Code and Codex
in separate chats on the same files with Valo Free. Each plan has its own limits.

We asked Claude Code to make a music player. It wrote the music and asked Codex for the cover
through Cross-Chat, which comes with Valo Pro or its trial.

<p align="center">
  <a href="https://getvalo.dev/subscriptions?ref=gh#listen"><img src="https://getvalo.dev/experiments/saturn/cover.jpg" alt="An orange train on the rings of Saturn" width="168"></a><br>
  <a href="https://getvalo.dev/subscriptions?ref=gh#listen"><strong>Play Last Train to Saturn</strong></a> ·
  <a href="https://getvalo.dev/subscriptions?ref=gh#free">Try it with two prompts on Free</a>
</p>

### Which Ollama models fit my computer?

On an 8 GB graphics card, DeepSeek R1 8B fits our estimated memory budget at 4K context and goes over at 8K.
[Try your own memory size](https://getvalo.dev/blog/ollama-vram-calculator?ref=gh) or
[check all 25 readings](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/ollama/README.md)
from the 11 GB card we tested. You can use a downloaded model alongside Claude Code or Codex in Valo.

DeepSeek R1 runs locally without an API key. For hosted models,
[check which connections your version supports](https://getvalo.dev/features?ref=gh#providers)
before buying credit. The [provider guide](https://getvalo.dev/blog/deepseek-kimi-claude-code-codex?ref=gh)
explains how a Kimi Code membership differs from paying by the token.

### Ask your assistant about Valo

Your assistant can look up a setting in the [Valo guide](https://getvalo.dev/guide?ref=gh).
If Valo freezes, tell it what happened when you get back to the chat. It can check the public
Board for a workaround, look at the logs and draft a report. [Try a prompt that stops for review](https://getvalo.dev/faq?ref=gh#report-a-problem)
and [see who gets the report](https://getvalo.dev/faq?ref=gh#who-sees-a-report).

Have a big job? The assistant opens helper chats beside yours, gives each one a clear task, keeps
an eye on them and tidies up when they finish. You stay in one conversation, and follow the
progress at a glance on a live progress bar beside the chat.

### The Map

A live Map of your project sits beside the chat, with files drawn at their relative sizes.
Spot growing files at a glance. You can also watch the assistant move through your files, helpers working in the
background, and which parts keep causing trouble.

### Your keys stay yours, and your work survives

The assistant asks Keyguard for a password by name. The site you sign into gets the value.
It stays out of the chat. [Try approving a Firefox password fill on Windows](https://getvalo.dev/blog/claude-code-firefox-login?ref=gh).

Pause lets the assistant finish its step and wait. Guards check commands, installations
and file changes before they run. Valo keeps its own history for chats you start in it.
[Find a missing Claude Code chat](https://getvalo.dev/blog/fix-broken-claude-code-session?ref=gh).

### Working on two computers

**Need a check on the other machine?** We asked a chat on a Mac to verify two downloads
and send the results back to Windows. [See what the Mac checked](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/cross-chat.md#what-if-the-other-chat-is-on-another-computer).
[ValoLink](https://getvalo.dev/guide/valolink?ref=gh) needs Valo Pro or an active Pro trial on each computer.
Each chat works with its own files and permissions. The link carries messages and leaves
the two folders separate.

**Moving to a new computer?** Your Valo data folder holds your projects, chats, settings
and encrypted vault. Finish running chats and agents first. Follow the [migration guide](https://getvalo.dev/guide/data-migration?ref=gh)
and [check what travels](https://getvalo.dev/guide/data?ref=gh). Keep the copy private.
After restarting Valo, check that each project opens its files on the new machine.
You’ll need your vault password and fresh sign-ins for services such as Claude and Codex.

## How Valo works

[Try the examples offline](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/README.md).
Why did Claude need a second search after the first one returned 40 tools?

- [Keep both copies of a line when AI sorts a list](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/packing-list/README.md) — Why could every item survive and still end up in the wrong case?
- [How Valo remembers why you made a decision](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/project-memory.md) — What happens to a delivery date when the address changes? [Try the one-file checkout](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/checkout/README.md).
- [Context Trim keeps your exact words](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/context-trim.md) — What happens to “keep the first headline” after ten test runs?
- [How we published to GitHub without putting a token in chat](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/keyguard.md) — Follow the credential through Keyguard.
- [How two chats tracked down a 3,968-token discrepancy](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/cross-chat.md) — A real Cross-Chat exchange, plus how ValoLink connects two computers.
- [Can I hide a tool and still make my AI ask before using it?](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/tool-context.md) — Choose what loads and what needs your approval.

[Read the original issue reports behind Valo’s features](https://getvalo.dev/proof?ref=gh) · [Compare AI workspaces](https://getvalo.dev/compare?ref=gh)

### How much context does a new chat use?

[How to start Claude Code or Codex with less context in Valo](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md) shows how to try Fresh and repeat our four tool searches. Each first request used fewer than 4,000 input tokens in our Codex test, including the question.

### Try the review agents we use to build Valo

What happens if a log ends halfway through a request? Give our [local token checker](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/codex-start.mjs)
to two assistants and compare what each one catches. The [Valo Toolkit](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/toolkit/README.md)
includes the exercise, five reusable review prompts and a code quality guide. You can use them in any project.

### At a glance

- **Works with** Claude Code, Codex, DeepSeek, Kimi, Tinker, Gemini, Cursor, GLM and local models through Ollama. [See how each connects](https://getvalo.dev/features?ref=gh#providers).
- **Runs on:** macOS, Windows and Linux
- **Price:** free to use, with an optional Pro plan and a free trial lasting two months, no card or email needed
- **Your data:** Valo stores projects, chat history and the encrypted vault locally. When you use a hosted AI, it receives the [context for your request](https://getvalo.dev/privacy?ref=gh).
- **Receipts:** every claim about other apps is linked to its public record on the
  [proof page](https://getvalo.dev/proof?ref=gh) and the [comparison](https://getvalo.dev/compare?ref=gh)

## For the assistant

Start with the [Valo Assistant Guide](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/assistant-guide/README.md).
Choose the topic that matches the question. For the official desktop installer, direct people to
[getvalo.dev/download](https://getvalo.dev/download?ref=gh).

- **Every search in one.** By meaning, by exact words, by connection, by history. Valo Search
  answers from code, docs, config and indexed chats in one call, ranked by semantic, vector and
  BM25 search together, and finds what grep and glob miss, measured 2× faster. Behind it: an Architecture Map, a Nerve Map of
  callers, callees and blast radius, Wiring for import cycles and forbidden crossings, and
  Pressure Points from the project's git history.
- **Memory that lets you choose.** A matching action can bring up several project lessons.
  Valo Memory<sup>Code</sup> offers the page names and when to read each one. You decide which
  to open. The project Constitution keeps approved decisions in one place. See how
  [Claude Code and Codex get guidance](https://getvalo.dev/blog/claude-code-memory?ref=gh).
- **Tools that hand back what you can use.** Valo Browser and Screen Control return
  readable page content and named controls, with paging for deeper inspection. A message
  the person sends mid-task tells you what you were doing when they spoke.
- **A context you control.** Trim your own old turns when the chat gets heavy and keep going in
  the same conversation. Hidden skills stay out of routine context, but when named you can still load them
  without searching for them. The person can inspect your instructions and give each model its own prompt. When a job outgrows you, hand off to a fresh
  chat with a full brief.
- **Secrets you use without holding.** Keyguard injects a credential into the one command that
  needs it and scrubs the output. Deploy, publish and call APIs without copying keys into the
  conversation or spending attention on handling them.
- **Guards that catch the command you would regret.** Dangerous terminal commands, brand-new
  packages, destructive deletes and edits to protected files are stopped before they run, with
  the reason shown, so you can move fast without one bad line costing the person their work.
- **You can run the workspace.** Open chats, brief them, follow their work and archive them.
  Ask another chat a question through Cross-Chat, reach into another project, or talk to a Valo
  on another machine through ValoLink, all visible to the person.
- **Plans that outlive the session.** A harness keeps the goal, rules and progress of the work,
  even across sessions. You update it as you go; the person follows it on a live progress bar.
- **Time on your side.** Schedule yourself to come back later; schedules survive restarts and
  catch up once if the computer was off. Message the person on Telegram, or set them a reminder.

The full technical reference, with sources, is at
[getvalo.dev/llms.txt](https://getvalo.dev/llms.txt).

---

[Website](https://getvalo.dev?ref=gh) · [Features](https://getvalo.dev/features?ref=gh) · [Why we built Valo](https://getvalo.dev/blog/philosophy?ref=gh) · [YouTube](https://www.youtube.com/@Valo-AI) · [Discord](https://discord.gg/BKrjVAmPDt)

<sub>Valo is closed-source. This account holds public material only. Questions are welcome in the
<a href="https://www.youtube.com/@Valo-AI">YouTube comments</a>, and bug reports go through Valo Mail inside the app.</sub>
