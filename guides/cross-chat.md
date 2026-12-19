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

Save [cross-chat.test.mjs](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/cross-chat.test.mjs) and run it with a [supported Node.js LTS release](https://nodejs.org/en/about/previous-releases).

```sh
node --test cross-chat.test.mjs
```

All six checks should pass. For request B, change `cached: 3968` to `cached: 3969` and run the tests again. **Two checks fail.**

- If input includes cache reads, uncached input drops from 2,137 to 2,136. The log is still 3,968 tokens high, one short of the new cached count.
- If the counts are separate, they now add up to 10,074. That’s one more than the log.

Restore `3968` to get six passes again. To find out *why* a real log is high, you still need to check how it calculated its total.

The file runs offline. You don’t need Valo, an account or a private log.

## What if the other chat is on another computer?

We ran into this while checking the two [Valo 2.0.11](https://getvalo.dev/releases?ref=gh#v2-0-11) disk images for Mac. The Windows chat had a SHA-512 value for each ZIP in the update feeds. The people visiting the download page get DMGs. The Windows chat asked the Mac release chat for the final DMG hashes over [ValoLink](https://getvalo.dev/guide/valolink?ref=gh).

The first reply changed the test. The Mac had the release logs and file sizes, but the original DMGs were gone.

**Did the Windows download match the file macOS accepted?**

1. The Mac fetched each DMG from the fallback host, checked its Developer ID team, validated the attached notarization ticket and ran Gatekeeper’s disk image assessment.
2. Windows read the files from the main download host. When a transfer stopped, it retried in byte ranges, checking the ETag and offsets before hashing the bytes in order.
3. The Mac sent its results back through the link. We compared each file by name. Both sizes matched the release logs. Both SHA-256 and SHA-512 matched across hosts for each architecture.

Neither chat opened or installed the app. The Apple Silicon image was 285,121,826 bytes. The Intel image was 296,899,809 bytes.

<details>
<summary>Full SHA-512 checksums for the two Valo 2.0.11 disk images</summary>

```text
df3c7d51033d186cae30e02c8bcd2755117571fcf43a7f8cbf09cf84b8f8ac7dd545731caf8f008c6d8b47836c054177d13739f42c5d7cf2b21f9763eb2d7d70  Valo-2.0.11-arm64.dmg
cce245d0cb23738bd0481e38023a7fe08fb37cc7c663f0faae552b11e43708e6df02afce5ca5c6ce33194430e400b698b97ebebef5699050d90a80f9c0177610  Valo-2.0.11-x64.dmg
```

On a Mac, open Terminal in the folder containing your download and run `shasum -a 512` followed by the filename. Compare all 128 characters for that exact file. For other versions, look under [Installation help → Verify download](https://getvalo.dev/download?ref=gh) for your installer.

</details>

**Wait for the actual reply.** Both results came back. Later, we couldn’t send a follow-up question. Even when a relay accepts a message, you still need the other chat’s reply to know what it did.

Each computer needs **Valo Pro or an active Pro trial** for ValoLink. We used a contact already approved on both computers. To pair with a code, set up Valo Mail and unlock the vault on both. Choose **More → ValoLink → Create Link** in one chat. Share the one-time code privately, then choose **Join with a code** and **Connect** in the other.

Pairing connects two chats. Each keeps its [own permissions](https://getvalo.dev/guide/permissions?ref=gh#keeping-the-assistant-out-of-private-folders). Check those on each computer before you ask the other chat to open a file.

[Run Claude Code and Codex on the same project](https://getvalo.dev/blog/claude-code-and-codex-together?ref=gh) · [See concurrent session reports](https://getvalo.dev/proof?ref=gh#concurrentSessions) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

[Download Valo for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
