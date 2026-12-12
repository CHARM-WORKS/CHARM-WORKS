# Two identical batteries, eight source lines

The packing list has two spare batteries. Lines 3 and 6 say exactly the same thing. If an assistant uses line 3 twice, can a file comparison tell?

## Try the checks offline

Save [packing.txt](packing.txt) and [packing-list.test.mjs](packing-list.test.mjs) together. From that folder, use a [supported Node.js LTS release](https://nodejs.org/en/about/previous-releases).

```sh
node --test packing-list.test.mjs
```

The four tests read the sample, reconstruct the files in memory and compare SHA-256 digests recorded on Windows. They use Node’s built-in modules. You can run them without Valo or an AI account.

| Source lines under A-01 | Source lines under B-02 | What happens |
| --- | --- | --- |
| 1, 3, 5, 6 | 2, 4, 7, 8 | Every item is in the right case. |
| 1, 3, 5, 3 | 2, 4, 7, 8 | The output would be byte-for-byte identical. The list of source numbers reveals the missing 6. |
| 1, 3, 5, 2 | 6, 4, 7, 8 | All eight numbers appear once. The tripod and a spare battery are in the wrong cases. |
| 2, 4, 7, 8 | 1, 3, 5, 6 | All eight numbers appear once. Every item is in the wrong case. |

The tests pass when they **detect** the mistakes in the examples. To try a change, copy the whole folder. In the copy, edit line 6 of `packing.txt` to say `Spare charger — A-01`. Run the test there again. The correct plan now includes a charger. The plan that repeats line 3 still lists two batteries. All four tests fail because the sample and its digests have changed.

## Try the prompt in Valo

We're the people behind [Valo — The Workspace for AI](https://getvalo.dev/?ref=gh). To try the real tools, put a fresh copy of [packing.txt](packing.txt) in an empty project folder. In Valo, start a Claude Code or Codex chat in that project. A hosted AI receives the lines it reads. Keep this a fictional example.

> Group the lines in packing.txt by case in a new file called grouped.txt. Keep both spare batteries. Use read_lines and arrange_lines. Add only the headings Case A-01 and Case B-02, in that order. Keep the original order within each case. Leave packing.txt alone. Check every item against its heading and tell me what you checked.

Check the tool result and the new file separately. [Valo’s line tools](https://getvalo.dev/guide/terminal?ref=gh#regrouping-lines-without-retyping-them) rejected the repeated 3 in our test before creating a file. They accepted both plans with misplaced items. The tool accounts for the source lines. The case code at the end of each item lets you check the grouping.

## Why the same list can be 177 or 187 bytes

We used UTF-8 with Windows line endings (CRLF), including the final line break. In four fresh chats on a Windows development build of Valo 2.0.11, we tried the prompt once per assistant with the tool names and once without that sentence. All four lists had the right items in the right order. The assistants told us which tools they used. We checked the files ourselves.

| Prompt | Claude Code | Codex |
| --- | --- | --- |
| Without tool names | Read and Write, 177 bytes | Shell commands, 187 bytes |
| With tool names | Line tools, 187 bytes | Line tools, 187 bytes |

The 177-byte file used LF in place of CRLF on all ten lines, including the two headings. That’s the entire difference. Save the sample as UTF-8 without a byte order mark. The tests accept LF or CRLF and reconstruct both outputs. They check the example files against the recorded digests. They don’t run the assistants. One run per prompt and assistant can’t establish how often this happens.

[Try another offline example](../README.md)
