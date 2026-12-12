# How Valo helps Claude Code and Codex remember project decisions

Someone mentions a restaurant and suddenly you remember the whole evening. You didn't spend the last six months rehearsing what you ordered.

That was the idea behind [Valo Memory Code](https://getvalo.dev/guide/valo-memory-code?ref=gh). What would bring a project decision back to mind at the moment it could save you a mistake?

## The delivery date someone will eventually try to keep

Imagine a checkout page with a curious rule. Changing the delivery address clears the delivery date. A new assistant sees the reset, decides it's annoying and offers to keep the date.

You remember the week you spent fixing orders that arrived a day late. The delivery date depends on the warehouse. A different address can mean a different warehouse.

Here's a memory worth keeping.

> **Delivery dates depend on the address**<br>
> Read this when changing address selection or delivery estimates. Skip it for changes to printed labels.<br>
> Two addresses can use different warehouses. Reusing the old estimate once let customers choose dates we couldn't meet.

## What the next assistant sees

1. A supported action matches that memory. Valo offers the page's name, a short description with the conditions above, and its location.
2. The assistant checks those conditions against the job. A change to the delivery calculation warrants reading the whole page. A change to the printed label can pass by.

[Try a one-file checkout with two memory pages](checkout/README.md). In Valo 2.0.11, Claude Code’s native Read can offer both pages. Codex can get a different page for each small edit with `apply_patch`. Shell reads and `read_lines` alone won’t trigger this guidance.

See [how to inspect the pages attached to a file](https://getvalo.dev/guide/valo-memory-code?ref=gh#what-the-person-sees).

There's a second question here. Should checkout always clear the date, or could it keep the date if the new warehouse confirms it? The bug report alone can't answer that. You decide. The assistant drafts the rule, you approve the exact words, and the project's **Constitution** keeps the decision in one place.

That distinction matters when the code itself is wrong. Otherwise the next assistant might faithfully preserve the bug. Valo can copy the approved wording into the pages and code that need it. [Chat history and settings](https://getvalo.dev/guide/data?ref=gh) stay separate.

## Find the lesson without a filename

A parcel arrived without a gate number. You remember the incident. You have no idea where someone wrote down the cause.

We tried that question in [Valo Search](https://getvalo.dev/guide/search?ref=gh). We picked the note that should answer each question before running it. For each search we asked for the first five **Docs** results in a project containing the [checkout example](checkout/README.md) alongside our other work.

| What we asked | Note we wanted | Where it appeared |
| --- | --- | --- |
| Why does changing the shipping address wipe out the promised arrival day? | Delivery date | 1st |
| Why was the gate number missing from the parcel? | Printed label | Outside the first five |
| Can we keep Friday if the customer moves to South Pier? | Delivery date | 2nd |
| What goes wrong if a customer pastes a street address on two lines? | Printed label | 5th |

We shortened the missed question to **gate number**. This time the note came first. Read [Printed label](checkout/docs/concepts/printed-label.md). The printer treats a line break as the start of another sticker. The number printed on the second sticker. Only the first went on the parcel.

[Delivery date](checkout/docs/concepts/delivery-date.md) explains a different failure in the same file. South Pier ships from a warehouse that can deliver on Monday. The old address qualified for Friday.

### Try your own search

1. [Download the six practice files](https://getvalo.dev/experiments/checkout.zip), extract them and open just the **checkout** folder in Valo.
2. Open **Map** and index the sample. [Project indexing](https://getvalo.dev/guide/indexing?ref=gh) requires Pro and can send project code to your connected provider for summaries. The sample contains only fictional orders.
3. In a fresh chat, try the prompt below. Change only the question on your next attempt.

> Use Valo Search in this project only. Search Docs with the exact query “Why was the gate number missing from the parcel?” Show the first five results in order, or all of them if fewer. Include any warning about old or incomplete results. Leave the files alone.

Check the query in the tool call. Then try **gate number** and compare which note comes first. Open the note and check the cause. A high rank alone doesn’t answer the question.

We ran this on Windows on December 12, 2026, using a Valo development build with keyword and meaning search available. We also repeated the four questions in reverse order with a larger result list. The same three questions found the intended note in the first five. The exact ranks farther down varied. Keep the list size fixed when comparing prompts.

The download contains just four Markdown files. Expect a different order in a different project. This exercise tests finding the reason. Opening a matching file can also bring back a lesson through Memory Code without a search.

## Try it on your project

> Find one decision I've had to explain twice. Draft a short memory with an example of when to read it and when to skip it. Show me the wording and where it would appear before saving anything.

Memory Code and the Constitution are part of Valo's free core. For a long conversation you're still in, see [Context Trim](context-trim.md).

[Read public reports about forgotten decisions](https://getvalo.dev/proof?ref=gh#memory) · [Compare workspaces](https://getvalo.dev/compare?ref=gh)

Adapted from our essays [I Built Valo Memory to Work Like a Human Brain](https://getvalo.dev/blog/active-memory?ref=gh) and [I Wrote a Constitution So I'd Never Repeat Myself to AI Again](https://getvalo.dev/blog/ai-constitution?ref=gh).

[Download Valo free for Windows, macOS or Linux](https://getvalo.dev/download?ref=gh) · [See what’s included in Free and Pro](https://getvalo.dev/pricing?ref=gh)
