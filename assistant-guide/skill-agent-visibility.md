# Skill and agent visibility

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/skill-agent-visibility?ref=gh)

If Pro lapses, personal skill and agent hides stop applying. Those skills and agents return to routine context on supported providers. Valo keeps the saved choices and reapplies them when Pro resumes. On Free the three featured skills stay in [More skills](add-ons.md), and only Chat Cleanup requires Pro to invoke.

## Hiding a Skill

The down arrow hides a skill from routine assistant context; the up arrow restores it.
The file stays installed and invocation by name still delivers its full instructions and
linked tool group in that turn. This works the same in Claude and in
Codex, for Valo's skills and the user's own.

Gemini and Cursor capture Valo's visible instruction catalog when a native ACP session starts.
That starter catalog stays in its conversation history. Gemini's request filter separately applies
current project choices for skills hidden from context to native skill advertisements on the next
request, including an existing session. Historical
starter catalogs and explicitly loaded skill bodies remain in conversation history.
Invoking a skill there does not load its tools as Claude/Codex's skill door does. In a chat
whose tool check is armed, a hidden group leaves the startup toolbox and its Valo tools are
called through `valo_use_tool` by exact name; otherwise hidden groups stay loaded. See
[tools.md](tools.md).

The lower provider section is absent when its inventory is empty; it has no empty-state
explanation. **Google skills** reads the installed Gemini CLI's `bundle/builtin` catalog
(0.64.0: `antigravity-support`, `skill-creator`). **Cursor skills** reads the provider-managed
`~/.cursor/skills-cursor` catalog and excludes skills whose `metadata.surfaces` omits `cli`.
These are downloaded managed skills, not skills embedded in the Cursor executable. The
2026.10.01-e373342 installation has 17 CLI skills. Five source-marked
`disable-model-invocation` skills appear under **Loaded when needed**, based on native
frontmatter rather than a saved Valo hide choice. Both Google skills default hidden from context.
Their arrows save choices by exact native path: Show restores advertisements on the next recognized
request, and Hide removes them again. The existing seed ledger keeps rediscovery from undoing Show.
Their files remain read-only and exact-name activation remains available.
Cursor rows have no hide arrow because native per-skill hiding from context is unavailable.
Rows stay in the panel when hidden from context; no folder or skill is renamed to hide it.

Gemini discovers active extension skills, user `~/.gemini/skills` and `~/.agents/skills`,
then trusted-project `.gemini/skills` and `.agents/skills`; the `.agents` alias wins within
each scope. Its `skills.disabled` setting excludes names from both native skill descriptions
and `activate_skill`. There is no equivalent launch flag or per-skill admin-policy exclusion.
On Windows 0.64.0, a Valo-written system settings override is skipped by Gemini's ownership
and directory security checks. Denying `activate_skill` only removes the tool; native skill
descriptions still reach the system prompt. Valo does not edit native Gemini settings or
skill files. Its native instruction adapter suppresses instruction-file discovery, not skills.
The process-owned loopback filter removes proven skill advertisements from the native system
catalog and activation-tool description together, opening its name argument so a skill hidden
from context still activates when explicitly named. It uses current scoped Valo choices and
exact native paths. A missing or ambiguous identity leaves that skill advertised; it does not
prevent other matched skills or the two bundled Google skills from being filtered. Native user,
project, and extension catalogs are not inventoried by this lower section. If preparation fails
or takes more than two seconds, Gemini starts unfiltered; unknown request formats also pass
through unchanged. Valo logs partial or unavailable filtering. In developer mode the notice is
**Some Gemini hiding choices could not be verified** or **Gemini skill filtering is unavailable**;
ordinary builds do not show that toast. Valo never replays a turn to repair filtering.

Cursor discovers project/user `.cursor/skills`, `.agents/skills`, compatibility
`.claude/skills`, `.codex/skills`, `.grok/skills`, enabled plugins and project rules. The
installed ACP agent exposes no individual skill exclusion. Editing native frontmatter is
Cursor's documented control; Valo preserves those files. Its broad
`--exclude-workspace-context` flag also removes rules, transcripts and notes and is not an
ACP per-skill control. Native user/project/plugin skills remain outside the managed lower
inventory and can bypass Valo's filtered instruction catalog. Record this as a provider
limitation; do not claim either provider has no native skills.

Hiding is about attention, not access. The catalog the assistant carries every turn is the
first thing it reads, so a shorter one keeps its focus on what the user actually works with
— the AI thinks sharper with a clear desk. That is the reason to hide anything, and the
reason the panels give.

Hiding a **global** skill can apply everywhere, or only in the current project
— right-click the row to choose. One saved choice covers every chat; switching
a chat's provider or model never changes it. Project-specific skill and agent visibility choices
travel with the folder. A choice made for every project stays with the owner's Valo setup.

Three details are worth stating plainly when they come up:

- **Codex-native skill files stay provider-owned.** Valo never edits or deletes
  genuine built-in, plugin, or hand-authored Codex skills. Their rows still have
  the same arrow control: hiding removes that exact row from Codex's routine catalog
  while leaving the skill enabled and invokable by name. Spoken requests use Valo's
  phonetic matcher to surface the hidden skill for recall. The row remains available
  under **Loaded when needed**. This changes routine context, not authorization.
- **Existing Codex chats keep their catalog.** A visibility change takes effect in
  the next chat. It does not restart or replace the current chat's thread.
- **Codex still fails open when needed.** If a capability probe cannot confirm
  support, Valo leaves skills visible rather than risk hiding the only way back
  in. The saved choice remains and reactivates once the runtime confirms it.

The generated `/hidden-tools` skill is the inventory of what is currently
hidden and how to bring each row back.

### Always in context, Archived, and More skills

For rows with visibility controls, the arrows are a ladder: in context → **Loaded when needed** → one step
further away. What that last step is depends on who owns the skill.

Every arrow move, in Skills, Agents, and Tools, lights the moved row where it lands, and the panel
scrolls only if the row would otherwise be out of sight. Where the row goes depends on where it lands:

- **Into a drawer** (hidden or archived): first in that drawer, right under its header. The drawer
  opens and its header glows too.
- **Back from Archived or More skills** (restore, add back): first in the **Loaded when needed** drawer,
  which opens.
- **Shown:** its usual sorted place, never the top of the list. Skills keep Pro skills, then Valo
  skills, then project skills, so a project skill usually lands near the bottom, close to the drawer
  (owner, 2026-11-05). In Tools, the header of the group it lands in glows as well.

The glows keep their colour under reduced motion. The drawer's moved-first order is not saved: rows
return to their usual order when the person leaves the panel for another sidebar tab and comes back.

- **Keyguard and Hidden Tools are always in context.** Their down arrow is
  grayed out and says why, and Valo refuses to hide them. Asking by name finds a
  hidden skill without help. Hidden Tools is the assistant's map to everything
  hidden, for when it works on its own and needs a hidden tool: some hidden tool
  groups have no by-name door, and this list names the skill or panel that brings
  each back. Nothing requires the assistant to consult it — do not promise that
  it will. Keyguard is how Valo passwords work:
  hiding it would remove its tools outright, and spoken recall matches only
  skill names, so a person asking to "deploy the site" would silently lose
  passwords. Keeping it costs one line of description; its tools stay deferred
  until the skill loads. Its expanded row shows **N passwords** instead of a tool
  list and points to the **Passwords** tab. Every password goes through one
  `keyguard_use` tool (since 2026-10-10), so a tool count would say nothing
  about how many passwords are available.
- **The user's own skills can be archived.** A hidden row's second down arrow
  moves the skill folder into an archive room, under **Archived**. An archived
  skill cannot be asked for by name. **Restore** brings it back into **Loaded when needed**;
  archived rows can also be deleted from there.
- **Valo's own skills go back to More skills.** A hidden Valo skill cannot leave
  the app, so its second arrow points right, to the **More skills** catalog in the
  right panel. For a featured skill, an exact-name request still loads it. See [More skills](add-ons.md). For other skills moved here, Valo stops pointing assistants to them: the
  Hidden Tools inventory, spoken recall for every provider, and the composer
  all skip it. If an assistant still loads it through its own Skill tool, it
  gets a note that the user put it in More skills: go ahead and say so if the user
  clearly asked for it, otherwise check with them first. A typed `/slug` still
  runs it. **Add back** in the More skills catalog returns it to Loaded when needed.

## Hiding an Agent

The Agents panel has two parts for supported agent providers. The upper list is the user's own
agents. Cursor supports native delivery; Gemini keeps definitions visible with delivery
controls disabled because custom-agent execution over ACP remains unavailable.
The lower section belongs to whichever provider the chat is using: in a Claude chat
it is **Anthropic agents**, the agents Claude ships with, and in a Codex chat **OpenAI agents** says Codex brings its own
without listing them, because Codex does not publish a complete list Valo can show.

Valo delivers custom agent definitions to Codex before a new Codex process starts.
An existing Codex chat can keep its earlier loaded role until it starts a new process.

Hiding an agent serves the same purpose as hiding a skill: a shorter everyday catalog keeps
the assistant's attention on what the user actually uses.

Valo can enforce this for custom agents delivered to Claude. Native Codex agent-role
hiding has no complete supported boundary yet: Valo cannot safely remove a role from
routine context while proving that exact invocation still works, so it fails open and
does not pretend the role was hidden.

Hiding one takes it out of the catalog Claude carries every turn, and the user can
still ask for it by name. That exact-name door is why hiding works at all: Valo removes
the routine catalog line and deliberately leaves the definition installed.

Hiding is not deletion: Valo leaves the agent file installed and the choice applies immediately.
Do not delete, move, or rewrite an agent file just to hide it — that destroys the door too.

Hiding a global agent applies in every project. Hiding a project or built-in agent applies only
in the current project; another project with an agent of the same name is unaffected.

## Discovery

Valo watches the global `Global Skills` and `Global Agents` rooms, the generated-skills room,
the Codex compatibility roots,
and the legacy global Claude-agent directory. A global item appears in the panel
automatically without an app restart.

The focused project's `Project Skills` and `Project Agents` rooms and Codex compatibility roots are watched once
the Skills panel loads them. Legacy project `.claude/agents` is the only unwatched
room. If a row is stale, refresh its panel; if a provider still advertises an old
catalog, start a new chat and send a message.

Skills show in the `/` menu. Custom Valo agents appear in Claude's available
`subagent_type` catalog and in Codex's native role catalog after a new process starts.
