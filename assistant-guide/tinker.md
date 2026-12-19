# Tinker

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/tinker?ref=gh)

Tinker runs Thinking Machines' **Inkling 2 Small** model (`thinkingmachines/Inkling-2-Small:peft:262144`)
through the same Claude Code runtime GLM uses, pointed at Thinking Machines' Anthropic-compatible
endpoint. It is pay-per-message: Thinking Machines bills the person's own account (catalog price
when added: $0.30 per million input tokens, $1.00 per million output tokens). There is no
subscription, sign-in, or plan-usage meter.

## Connect

1. The person creates an API key at the Thinking Machines console
   (`https://tinker.thinkingmachines.ai/keys`) and sets up billing there
   (`https://tinker.thinkingmachines.ai/billing/`). Without billing, requests fail with a
   payment error even when the key is valid.
2. **Settings → Model → Tinker → Connection**: **Add Thinking Machines key…** opens Valo's own
   add-password dialog with the name already filled in, so the person only pastes the key.
   The key is saved in [Passwords](secrets.md) under **`thinkingmachines.ai`** (account `valo`).
   If they add it in Passwords by hand, that name must match exactly.
3. The row then reads **Thinking Machines API key saved**, and **Tinker connection** says
   **Connected**. **Replace key…** saves over the old key. **Unlock Passwords…** and **Set up
   Passwords…** appear when the vault is locked or missing, exactly as on the GLM tab.

You can open the same secure dialog for the person on request. Never ask for the key in chat
and never put it in a project file or provider configuration. Valo reads the key itself when a
Tinker chat starts and hands it only to that chat's process; this is Valo's own read, so no
password approval card appears.

**Key saved** confirms storage only. With no key saved, a Tinker chat says Tinker isn't connected
and offers **Connect Tinker**. If Thinking Machines refuses the key or the account has no billing,
the chat offers **Check Tinker**, and the key row opens with **Key was rejected**. Check billing
first, then use **Replace key…**.

## Use

Choose **Tinker** in the chat's model picker for a new chat, or ask for a Tinker mini. There is
one model, so the Tinker tab has no model choice; its **Model** row only names it. An existing
chat keeps its original provider.

The context gauge uses Inkling's fixed **262,144-token** window.

**Context Trim** and row **Delete** work in Tinker chats exactly as in GLM chats: Valo edits
the chat's own Claude Code transcript and continues from the edited file. Inkling's thinking is
unsigned, so edited history resumes cleanly.

## Not available yet

These are known gaps the owner accepted for the first release. Say so plainly rather than
working around them:

- The context gauge has no Tinker plan-usage section; spending is visible only in the Thinking
  Machines console.
- Tool use goes through Claude Code's tools like GLM; Inkling's tool-calling quality is still
  being learned in real use. Report odd behavior rather than assuming it is a Valo fault or a
  model fault.
- Helper agents always run on Inkling. Thinking Machines refuses Claude model names ("400
  Sampling is not supported for claude-…"), so when a helper asks for `sonnet`, `opus`, `haiku`
  or `fable`, Valo's proxy replaces that name with the chat's model (measured 2026-12-18).

Elsewhere in this guide, statements about GLM's runtime (permission modes, Guards, tool
loading without tool search, Context Control) apply to Tinker too, because both run the same
isolated Claude Code runtime. The gaps above are the exceptions.

Stop and resume follow the same isolated-runtime rules as [GLM](glm.md): the project's readable
chat card stays the authority, and Valo starts a fresh provider continuation when the native
history cannot be resumed safely.
