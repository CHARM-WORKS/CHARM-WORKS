# GLM

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/glm?ref=gh)

GLM is always visible in Settings; the chat's model picker lists it once its key is saved (or when the chat already uses GLM). A Z.AI Coding Plan key must be
saved in [Passwords](secrets.md) before a GLM chat can start. The easiest way in is
**Settings → Model → GLM → Connection**. It opens with a neutral **GLM connection** row:
“Z.ai plans connect with an API key.” The key section below says whether a key is saved, links to the Z.AI page
where the key is copied from, and its **Add Z.AI key…** button opens Valo's own add-password dialog
with the right name already filled in, so the user only pastes the key. The same section shows
**Replace key…** once a key is saved (it opens **Replace a password** and saves over the old key without a second warning), **Unlock Passwords…** when the vault is locked, and **Set up
Passwords…** when no vault exists yet (that button creates the vault, then opens the add-key
dialog). The assistant can open that same secure dialog on request. Choose
**GLM** for a new chat; an existing chat stays with its original provider. Never put the key in a
chat, a project file, or a provider configuration.

**Z.AI API key saved** confirms storage only. If GLM rejects the key in chat, the row
opens with **Key was rejected**. Use **Replace key…** with a current Coding Plan key.

**Settings → Model → GLM → Model → Default model** chooses the starting model for new GLM chats. The composer picker can then change
that individual chat without changing the default. The current choices are:

- **GLM 5.4** — the current flagship, the default for new GLM chats, and the best starting point
  for complex, multi-step work.
- **GLM 5.3** — the previous flagship, available for existing and new chats.
- **GLM 5.1** — a compatibility choice with a 200K context window.
- **GLM 5.3 Flash** — quick and capable, the fast side of the flagship. A chat that picked
  GLM 4.7 in the past shows this name now; it is the model the Coding Plan was already serving.
- **GLM 5 Turbo** — faster replies for everyday work.
- **GLM 4.5 Air** — the lightest and quickest choice for small errands.

GLM 5.4 and 5.3 support a **1M context window**. In **Settings → Model → Defaults → Context size**, each has its own window
from 200K to 1M. The setting takes effect when a chat starts or resumes. Other GLM models use **200K**. The context gauge follows that same effective window;
it is not a measure of Z.AI credits or a usage bill. Claude and GLM keep separate context settings.

Z.AI's Coding Plan applies both five-hour and weekly credit limits. Hovering the context gauge beside
the composer shows a **GLM** section with a **5-hour** and a **Weekly** bar, the plan tier, when
the numbers were last checked, and the reset time when Z.AI reports one (an idle five-hour window
has no reset to report, so that cell is blank). It sits alongside the Claude and Codex sections,
one line per limit; the refresh icon re-checks at most every five minutes. Replacing the key in
Passwords clears the cached numbers, so the next hover reflects the new key. When a limit is reached, the provider's message is shown as a GLM limit/error;
wait for the reset or check your Z.AI account before trying again. Re-sending immediately does not
create more quota.

Claude Code tells every model it hosts that it is Claude ("You are Claude Code…", a Claude model
list, "You are powered by the model …"). So GLM, DeepSeek, Kimi and Tinker chats get a short
**Who you are** note in their prompt instead of the Claude per-model prompt. It gives the chat's
model name, maker and model id, says those Claude Code lines describe the program, says Valo's
instructions apply, and says the tool list is complete (no ToolSearch; a skill's tools appear after
invoking it). Source: `src/main/sdk/isolated-runtime-identity.ts`. Top-level chats only; helper
agents don't get it yet.

Stop and resume are designed to be durable: Stop ends the active GLM process, preserves the
project's readable chat state, and records recovery information when needed. Sending again in the
same chat resumes its GLM identity when the provider runtime is available. If the runtime cannot
be resumed safely, Valo may start a fresh provider continuation rather than risking the wrong
conversation; the project chat card and readable messages remain.
