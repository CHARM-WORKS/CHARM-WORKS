# How two Valo chats tracked down a 3,968-token discrepancy

A Codex request used **6,105 input tokens**. Our diagnostic log said **10,073**.

We spotted the difference while measuring [what Codex loads in a new chat](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md). One Valo chat had the measurements. Another, in a different project, worked on the log. The first sent the second the two counts, the code locations and a hunch. The second checked the code and fixed the calculation.

Can you find the error with just the numbers? We replayed the case across two projects on one computer, this time keeping the log total out of the question.

## Give each chat half the evidence

In [Valo](https://getvalo.dev/?ref=gh), open a Codex chat and a Claude Code chat. Both can work in one project or in separate projects. Name the Codex chat **Usage**, or substitute its actual name below. Use a unique name so Claude can find it.

**In the Codex chat**, send this first.

> Keep these two sample Codex requests in this chat. A used 3,962 input tokens with 3,840 cached. B used 6,105 input tokens with 3,968 cached. Each input count already includes its cached part. When another chat asks, reply with only the requested row and say whether its input includes the cached tokens. For now just say “Ready”.

**In the Claude Code chat**, once Codex is ready, send this on Valo Pro.

> My log reports 10,073 input tokens for request B. Use Cross-Chat to ask the chat named Usage for B’s input count, cached count and whether one includes the other. Leave the log total out of your question. Read the reply. How many input tokens were uncached? Why might the log be high? What would you check before calling it a bug?

Open Usage and check which request Claude asked about. [Cross-Chat](https://getvalo.dev/guide/cross-chat?ref=gh) on Valo Pro lets an assistant message another chat on this computer, even in a different project. When the other chat finishes, the sender gets a notification and can read the reply. Each chat keeps its own history.

On Valo Free, ask Usage for row B yourself. Paste the answer into the Claude Code chat with the log total and the last three questions above.

## Compare your result

| Request in the same turn | Input | Of which cached | Uncached |
| --- | ---: | ---: | ---: |
| A · before the tool lookup | 3,962 | 3,840 | 122 |
| B · after the lookup | 6,105 | 3,968 | 2,137 |

In our replay Claude asked for B. It subtracted 3,968 from 6,105 and got **2,137** uncached tokens. Then it spotted that adding the cached portion again gives **10,073**, exactly what the log showed.

Here's the trap. If a provider reports *uncached* input and cache reads in separate fields, adding them can be right. Check that both records refer to the same request, that the input field includes cache reads and that the log actually adds them again. We confirmed all three in the original investigation. This was a logging error. We did not measure billing.

## Run the numbers offline

Save [cross-chat.test.mjs](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/cross-chat.test.mjs) and run it with Node.js 22 or later.

```sh
node --test cross-chat.test.mjs
```

The six checks use the numbers above and two counterexamples. Try changing the cached count for B by one token. The test that tied the excess to cache reads should now fail. The file needs no Valo installation, account, network connection or private log.

## What if the other chat is on another computer?

Say a test only fails on Windows and you're on a Mac. [ValoLink](https://getvalo.dev/guide/valolink?ref=gh) lets the chat on the Mac ask the Windows chat to run that test and send back the result. Messaging between the two paired chats is included in **Valo Free**.

Set up Valo Mail and unlock the vault on both computers. In one chat, open **More → ValoLink → Create Link**. Share the one-time code privately with the other computer. In its chat, choose **More → ValoLink → Join with a code**, enter the code and choose **Connect**. The link stays with that pair of chats when you switch projects.

[Run Claude Code and Codex on the same project](https://getvalo.dev/blog/claude-code-and-codex-together?ref=gh) · [See concurrent session reports](https://getvalo.dev/proof?ref=gh#concurrentSessions) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

[Download Valo for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
