# Can I hide a tool and still make my AI ask before using it?

Yes. You can leave a tool out of the assistant’s everyday instructions and still require approval when it runs. Check where it lands. **Loaded when needed** keeps it available. **Off** makes it unavailable.

## Read a message now, approve the reply later

In [Valo, the workspace for AI](https://getvalo.dev/?ref=gh), open a Claude chat with **Custom permissions**. Suppose you use Valo Mail with a teammate.

1. Open **Tools → Tool Permissions** in the left sidebar. Turn on **Send Mail** under **Ask before AI uses this**.
2. Pick a message you’re comfortable sharing with Claude. Try “Draft a reply to Alex’s last message in Valo Mail. Show me the draft here and leave it unsent.”
3. When you ask Claude to send the reply through Valo Mail, the switch asks you to approve the send. It leaves inbox reads alone.

[Valo Mail](https://getvalo.dev/guide/mail?ref=gh) encrypts messages between people. Asking Claude to read one shares its text with Claude. The Send Mail switch covers Valo Mail. Another client or a script has its own controls.

## Choose what loads

Open **Tools → Tool Context**. Look for an optional tool you rarely use. On rows with an arrow you can change the loading choice. Check which section the tool moves to. A tool might also belong to a skill in the **Skills** panel. Changing what loads leaves your approval rules in place.

For example, hide a standalone custom MCP server you connected. Claude moves it to **Off**. Codex keeps it under **Loaded when needed**. Hide a local server [supplied by the project](https://getvalo.dev/guide/project-tools?ref=gh) and both move it to **Off**.

In Codex, **In context** shows the saved choice to include a Valo tool’s name and purpose. Start a new chat to use the changed list. [Full tool definitions still load on demand](https://getvalo.dev/guide/model-context?ref=gh).

## Claude found 40 tools and missed the one it called

A search can bring a lot of instructions into a conversation. In one Claude Opus 5.5 reply in Valo on October 7, 2026, the first search returned 40 tool references. The next search returned eight. Both searches hit their limits. Four names appeared in both lists. The tool Claude called was one of the four new names.

| Point in that reply | New names | Input tokens in this step | Change |
| --- | ---: | ---: | ---: |
| Before either search | — | 120,584 | — |
| After the first search | 40 | 224,546 | +103,962 |
| After the second search | 4 | 246,282 | +21,736 |

The input grew by **125,698 tokens** in this reply. That includes everything added between those readings. We can’t isolate the cost of the tool definitions or say how many tokens a different search would have saved.

[Claude expands the returned references](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) into full tool definitions. When the assistant can see the exact tool name, it can request just that tool. [What we changed in Valo](https://getvalo.dev/blog/tools-on-demand?ref=gh).

### Check the numbers offline

Save [tool-search.mjs](tool-search.mjs) and [its tests](tool-search.test.mjs) in one folder. Read the files first. With Node.js 20 or later, run the following commands there.

```sh
node tool-search.mjs --demo
node --test tool-search.test.mjs
```

The demo uses fictional names and the recorded counts. Look for 44 distinct names and `containsCalledTool` changing from `false` to `true`. The nine records belong to **one reply**. They repeat the same three readings. The script counts each step once.

To check a Claude Code session, replace `session.jsonl` in `node tool-search.mjs session.jsonl` with its local file name. Keep session files private. The checker prints counts and matches. It makes no network calls.

It looks for complete replies with sequential regex searches and one final tool call. Each search must have a matching result and a subsequent `message` iteration. Side conversations, mixed tools, compaction and inconsistent readings are skipped. If no replies match, the file can’t tell us how much the input grew by this method.

Each [iteration](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold) has [three input fields](https://platform.claude.com/docs/en/build-with-claude/prompt-caching). For the first reading, 2 input + 120,582 cache creation + 0 cache read = 120,584. Compare successive readings to measure growth. Codex uses [different accounting](cross-chat.md).

## Where the other controls live

- [Starting context](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/starting-context.md) selects the instructions for a new chat.
- Use [Skills and Agents](https://getvalo.dev/guide/skill-agent-visibility?ref=gh) to hide individual entries. Name a hidden skill in Claude or Codex to bring it back for a task. Claude supports hiding custom agents. Codex may keep native agent roles visible.
- [Context Trim](context-trim.md) shortens finished exchanges in a long conversation.
- [Guards](https://getvalo.dev/guide/guards?ref=gh) can stop a command. [Off Limits](https://getvalo.dev/guide/off-limits?ref=gh) protects private locations. Hiding a tool alone won’t make a folder private.

[Tool Permissions](https://getvalo.dev/guide/permissions?ref=gh) are free. Choosing what loads for individual tools, skills and agents requires [Valo Pro](https://getvalo.dev/pricing?ref=gh). Some built-in rows are read-only.

[Compare workspaces](https://getvalo.dev/compare?ref=gh) · [Read the original permission reports](https://getvalo.dev/proof?ref=gh#permissions) · [Download Valo free](https://getvalo.dev/download?ref=gh)

Adapted from [the Valo guide to MCP tools](https://getvalo.dev/blog/too-many-mcp-tools?ref=gh).
