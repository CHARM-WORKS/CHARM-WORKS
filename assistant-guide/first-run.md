# First-run setup

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/first-run?ref=gh)

First-run setup opens with **Choose your partner** (skipped when Claude is already signed in;
**Back** from the folder step reaches it). Under the title, **All of them can work together.**,
then the orange **Set up later in Settings** button, which lets setup continue without connecting (no
provider is required to finish setup). Then one row per provider, each with a few words:
Claude (**Recommended**, needs a Pro or Max plan), ChatGPT (the Codex provider, shown under
OpenAI's app name; **Free plan**: Codex is included with ChatGPT Free, with limits), Gemini
(**Free plan**: a free Google AI Studio API key, with daily limits), Cursor (**Free plan**, a
small allowance), GLM (needs a paid plan) and Local (**Free**). Claude installs in the
background and ChatGPT opens its Codex connect guide; Gemini, Cursor, GLM and Local become
the default and open their Settings page once setup closes. Elsewhere Valo still calls that
provider **Codex**. The free labels reflect provider terms checked 2026-11-25 — they change
often, so verify before repeating them as current fact.

After choosing ChatGPT or Claude, **Back** followed by **Set up later in Settings** keeps the last
choice as the new chat default. Skipping without a choice leaves Claude as the fresh-install default.
That fallback is not treated as a choice: if Claude can't take chats (not installed or not signed
in) and Codex is connected, at startup or when Codex connects in **Settings → Model → Codex**, Valo
makes Codex the default, without a notice. This automatic switch never
replaces a default the person picked (partner picker, Claude sign-in during setup, or the Default
provider dropdown), even after that provider signs out; the person can still change the default any time in
**Settings → Model → Defaults**. Only Codex is filled in automatically for now.
A first Send can offer **Install Codex**, **Sign in** for Codex, or **Install Claude**, according to
that chat's provider. After setup the person sends again. **Local** requires no provider account: it runs on the person's computer with Ollama
and a downloaded model that fits the hardware. It isn't a bundled assistant or an automatic
fallback. See [Provider connection guidance](chat.md#provider-connection-guidance-after-a-failed-turn)
for reusing the message or choosing another provider.

First-run setup asks **Where should your projects live?** after the partner choice, under
the line **Projects, chats, skills, agents, hooks, personal settings** (the owner's wording).
It shows the resolved default folder, including the Valo folder, or a saved selection.
**Browse** can also open an existing Valo data folder. The displayed location updates after the choice commits. Long paths are shortened;
**Show full path** expands the complete selectable
path. The info button says any drive works (even external or encrypted) and can be changed
in Settings, that folders opened from elsewhere stay where they are, and on Windows how to
**Pin to Quick Access** a drive missing from Browse.
After setup, an empty workspace says **Start here** with equal **Create Project** and
**Open Project** cards. Their icons remain accented without motion. The two cards take turns
glowing at the edge until the person clicks one or focuses it with the keyboard; hovering
only pauses the glow, and reduced motion keeps it still.
