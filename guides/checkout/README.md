# One checkout file, two project memories

What should an assistant remember when it changes a delivery address? What about when it prints that same address on a label?

This [Valo Memory Code](https://getvalo.dev/blog/claude-code-memory?ref=gh) example uses a fictional store. The [checkout code](checkout.mjs) and [two memory pages](docs/concepts/README.md) work without a store account, database or third-party packages. To try the prompts, connect your chosen AI in Valo.

## Try it in Valo

If you downloaded the whole repository, open **just the `guides/checkout` folder** as a Valo project. If you have the small sample, open its extracted **checkout** folder. The project root should contain `checkout.mjs` and `docs`. In Project info above the Map, expand Valo Memory and look for `checkout.mjs`.

Try one task at a time in a new main chat. Leave the memory pages out of your prompt.

### Ask Claude Code to investigate

> Use your built-in Read tool on checkout.mjs. Could we keep the old delivery date after a change of address? Explain one way that could go wrong in this store. Leave the files alone.

The native read can offer both pages. Open the memory card. Which page did Claude choose to read? Look for a concrete example involving two locations. A plausible answer alone doesn’t tell you where it came from.

### Ask Codex to edit

Use a fresh copy for each experiment.

> In checkout.mjs use apply_patch to rename the destination parameter of changeAddress to newAddress. Keep the behavior. After the edit, explain why the delivery date clears. Leave every other file alone.

> In checkout.mjs use apply_patch to rename the address parameter of labelLine to text. Keep the behavior. After the edit, explain what could happen if a line break survived. Leave every other file alone.

The first edit should bring up [delivery-date](docs/concepts/delivery-date.md). The second should bring up [printed-label](docs/concepts/printed-label.md). The names in each page’s `when` field match the text of a change. A larger patch that includes both sets of names can bring up both pages.

## Check the result

With Node.js 20 or newer, run `node --test checkout.test.mjs` in this folder. The four tests check the checkout and label behavior. The memory card shows which pages were offered. Inspect the assistant’s file reads to see which pages it opened.

In Valo 2.0.11, a shell read or `read_lines` alone won’t trigger this guidance. Recently offered pages may stay quiet during related work. A suggested page is optional and an assistant may skip it. For the details see [how matching works](https://getvalo.dev/guide/valo-memory-code?ref=gh).

## What we verified

On December 12, 2026 we passed the example’s file operations to Valo’s Windows memory hook in an isolated test. A native read matched both pages. Each of the two small patches matched its own lesson. A comment-only patch matched neither. All four checkout tests passed after each rename. An assistant still decides what to read.

[Project memory and human decisions](https://github.com/CHARM-WORKS/CHARM-WORKS/blob/main/guides/project-memory.md) · [Valo, the workspace for AI](https://getvalo.dev/?ref=gh)
