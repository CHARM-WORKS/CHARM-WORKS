# First-run setup

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/first-run?ref=gh)

First-run setup opens with **Choose your partner** (skipped when Claude is already signed in;
**Back** from the folder step reaches it). Under the title, **All of them can work together.**,
then the orange **Set up later in Settings** button, which lets setup continue without connecting (no
provider is required to finish setup). The picker follows the order of **Settings → Model**:
Claude, ChatGPT (Codex), Gemini, DeepSeek, Kimi, GLM, Tinker and Cursor, then Local under
**On your computer**. ChatGPT, Gemini and Cursor say **Free to try** for limited no-cost
access. Local says **Free**.

Claude installs in the background. ChatGPT opens the Codex connect guide. Each other choice
becomes the default for new chats and opens its own page under **Settings → Model** after setup closes.
Pricing was checked on 2026-12-20. The header of `src/components/setup/ChoosePartner.tsx` records the provider sources.

After choosing ChatGPT or Claude, **Back** followed by **Set up later in Settings** keeps the last
choice as the new chat default. Skipping without a choice leaves Claude as the fresh-install default.
That fallback is not treated as a choice: if Claude can't take chats (not installed or not signed
in) and Codex is connected, at startup or when Codex connects in **Settings → Model → ChatGPT**, Valo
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
**Finish setup.** After **Set up later in Settings**, while no AI is connected, the sidebar shows
**Finish setup** above Settings and the empty chat area shows **Connect an AI to start** with a
**Finish setup** button. Either reopens **Choose your partner**; picking a provider or setting up
later again closes it (the folder question is not asked again). It disappears once any provider
clearly reports connected. It stays hidden in Private mode, and whenever a check is unsure (a
locked Passwords vault or a failed status check), so it never nags someone who may be connected.

**First project.** When first-run setup closes and there are still no projects, Valo creates
**My project** itself and opens a new chat in it with the typing box focused, so the
person can type straight away. The folder goes where every new project goes: the `projects`
folder inside the data folder chosen in setup. If that folder name is taken, Valo tries
**My project 2**, then **3**. It never runs for someone who already has a project
(including a Valo data folder they already had). If a new data folder is waiting for restart,
it runs after the restart instead, so the project lands in the new location. It is tried once:
if it fails, **Start here** says Valo couldn't set up the first project automatically, gives
the reason, and points to the cards below. The project can be renamed or removed like any other.

When there is no project, an empty workspace says **Start here** with equal **Create Project** and
**Open Project** cards. Their icons remain accented without motion. The two cards take turns
glowing at the edge until the person clicks one or focuses it with the keyboard; hovering
only pauses the glow, and reduced motion keeps it still.
