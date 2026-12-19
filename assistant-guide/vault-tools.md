# Use Keyguard

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/vault-tools?ref=gh)

### Which tool to reach for

Use `keyguard_list_secrets({ query })` to find a saved name. Search understands common alternatives such as "production" for "prod" and any other names the person saved. It returns primary names and a total match count. Pass the chosen primary name to Keyguard or Screen Control. If several match, clarify which entry the person means.

When the person explicitly asks to add another name to an existing entry, call `keyguard_prompt_add_secret` with the exact `service_name` and `other_names` as an array of phrases. This appends names to the encrypted entry and leaves its credential intact. Omitting `other_names` opens the ordinary save card.

Tool identifiers are provider-normalized. The Claude catalog may spell the server as `mcp__valo-keyguard__...`, while Codex may expose an underscore-normalized name. **Codex must use descriptive tool discovery** (for example, “Keyguard securely add an existing secret”) and call the exact schema name returned by its own catalog; never copy a Claude-spelled MCP identifier literally. A server being configured is not proof that a particular tool schema is callable in the current turn.

Load Keyguard directly; the Hidden Tools inventory skill is not required. Check the full callable catalog, including nested tools exposed by `functions.exec` and `ALL_TOOLS`, before reporting a missing tool. Failed bridge activation does not prove native Keyguard is absent or the vault is broken. Never replace a vault-backed command with an unauthenticated command because discovery failed. A successful health check proves only that the health check succeeded: report command or push success only after that operation succeeds.

- **A secret already sitting in a file** (a `.env`, `.env.local` or `.env.production.local` with plaintext keys) → discover the Keyguard **import from .env file** capability. In Claude, its registered name is normally `mcp__valo-keyguard__keyguard_import_env`. Call it with the file's absolute path and `imports: [{ variable, service_name }]`, up to 50 per call. The vault reads the file itself; you get back names, lengths and notes, never a value. Don't open the file, and don't ask the person to paste values that are already on disk. Details:
  - **Parsing matches dotenv**, the loader Vite, Next.js and most Node apps use, so the vault stores the value the app was running with. Quotes, `export`, inline `#` comments and CRLF are handled. Surrounding whitespace is trimmed, which drops the trailing `\n` that `vercel env pull` writes into values (the result says "surrounding whitespace trimmed"). A URL that carries a key is stored whole.
  - **All-or-nothing.** If a variable is missing or empty, or a vault name already exists, nothing is written. A missing variable's error suggests names in the file that share a word with the one you asked for (`VITE_POSTHOG_KEY` → `VITE_POSTHOG_PROJECT_KEY`). It never lists the whole file, because a stray pasted token can look like a variable name. If nothing similar comes back, ask the person which variable it is.
  - **Existing names refuse** unless `overwrite: true`, which takes exactly one import and goes through [Ask before deleting](vault-approvals.md#ask-before-deleting).
  - The file must be under the home folder or the Valo data folder. **The file is not changed.** Before deleting it, check that every value the app needs is in the vault and that the app reads from it, then erase it with the tool below.
  - The Secret Files guard allows this one tool to name a `.env` path, because nothing from the file comes back into the conversation. Every other tool that names one is still blocked.
- **Erasing a `.env` file once its keys are in the vault** → discover the Keyguard **erase .env file** capability. In Claude, its registered name is normally `mcp__valo-keyguard__keyguard_erase_env`. Call it with the file's absolute path. Never delete a `.env` any other way; the Secret Files guard blocks every other tool that names one, and that block has no override. Details:
  - **It refuses unless nothing would be lost.** Every value in the file must have an identical copy in the vault (under any name, compared after trimming), be empty, or be an on/off flag (`true`, `false`, `1`, `0`, `yes`, `no`, `on`, `off`). Earlier definitions of a repeated name and commented-out assignments (`# OLD_KEY=...`) count too, because the erase destroys them. A refusal names the variables, never a value; nothing is erased.
  - **Values not worth keeping go in `discard`**, for example an expired token or Vercel build settings such as `VERCEL_ENV` or `TURBO_CACHE`. List exactly the names the refusal gave: a name that is not in the file or is already safe is refused, so the approval lists only what is lost. An erase with a non-empty `discard` takes the **Ask before deleting** card, which names the file and those variables. Tell the person what they are and why they are not worth keeping first. An erase with nothing discarded loses no credential and needs no card.
  - **Comments are checked.** Commented-out assignments, whole-line or inline (`# OLD_KEY=...`, `# OLD_KEY: ...`, `FLAG=true # OLD_KEY=...`), are treated like live values. Any other comment that is not plain words, such as one holding a token or a URL, counts as unnamed material (below).
  - **Unnamed entries.** A name that looks like key material (long or digit-heavy, or containing `-` or `.`, as pasted tokens parse) is counted but never named, whatever its value. So are lines that are neither a variable nor a comment, and non-prose comments. Erasing those needs `discard_unlisted: true`, which the card also shows; `discard` cannot name them. Ask the person to check the file before you pass it.
  - **How it erases:** the file is first moved into a private folder beside it, and its contents are checked again there; only that checked copy is erased. A save to the original name during the erase creates a new file that is left alone. Erasing uses Eraser when it is installed under Program Files on Windows, otherwise it overwrites the file with random bytes and deletes it. The tool reports success only after confirming the checked copy is gone, and says which method ran; if a new file took the original name meanwhile, it says so. If the erase fails before anything destructive (before the Eraser task is submitted or the first byte is overwritten), the file is moved back unchanged. After that point it is never moved back: the tool says it may be partly erased and names the `.valo-erase-in-progress-*` folder beside the original that holds what is left. Every value in it is already in the vault or was approved for discarding, so nothing is lost and the person can delete that folder. A folder by that name left after a crash means the same. The file first goes into a `.valo-erase-checking-*` folder and is re-checked there; only checked content ever reaches `.valo-erase-in-progress-*`. A file left in a `.valo-erase-checking-*` folder changed after the check and was **not** verified, so it may hold a key that is not in the vault: the tool says so, and the person should keep that folder or move the file back themselves. Never call a checking folder safe to delete. On an SSD neither method can promise the old blocks are overwritten. `check_only: true` reports what would happen without erasing.
  - Only dotenv file names (`.env`, `.env.*`, `name.env`) under the home folder or the Valo data folder. Links, folders and files with a second hard link are refused. The Secret Files guard allows this tool by exact name, like the import tool.
- **Passwords that may contain spaces** → direct the person to [Passwords → Add a password](secrets.md#add-a-password-in-the-sidebar). The chat card's **Key** field strips all whitespace. If the card is already open, choose **Not now** and save through the sidebar instead. Never ask to see the value.
- **A secret the user already has** (an API key or token from a dashboard) → discover the Keyguard **prompt/add secret** capability. In Claude, its registered name is normally `mcp__valo-keyguard__keyguard_prompt_add_secret`. Call it with the service name in kebab-case (e.g. `resend-api-key`). In your message, say what to paste and where it comes from — the card shows only the name. The tool places a **Save a password** card above the person's input box in your chat and returns at once; do not wait for it or call it again. When they answer, a message from **Valo Passwords** says "Saved the password `name`." or "Not now for `name`. Nothing was saved." If they say no card is showing (for example after a Valo restart), call the tool again. Treat Not now as a real answer and ask what they want rather than reopening the card. If the name is already in the vault, the card warns them and they choose **Replace** or **Cancel**, so asking for an existing name is how a key gets replaced deliberately. The card's name cannot be edited. The value never enters the conversation. When no exact chat owns the call, Valo falls back to the older add-password dialog and the tool returns saved or closed-without-saving.
- **A secret that should be randomly generated** (a webhook signing secret, an internal token, an encryption key, a random password) → discover the Keyguard **generate secret inside the vault** capability. In Claude, its registered name is normally `mcp__valo-keyguard__keyguard_generate_secret`. The value is minted *inside* the vault under a name and never enters the chat. Never generate one through a shell command (`openssl rand`, `uuidgen`, `head /dev/urandom`) — that output lands in the conversation and is sent to the active AI provider.
- **Using a stored secret** in a command → the `/keyguard` skill. It injects the secret at runtime and scrubs it from output.

One tool, `keyguard_use({ service, command, args })`, uses any single secret by its vault name,
including one saved during the open chat; `keyguard_run_command` injects several. Both enforce
each secret's approval gate, which keys off the secrets in the request, not the tool name. Use the provider's exact registered tool name. A
"No such tool available" error does not mean the vault is locked or the credential needs replacing.

If the vault is locked or not set up yet, the tool returns guidance for unlocking or creating it instead of placing a card.

### Cloudflare helpers

The deploy, Pages, R2, and KV helpers look for `cloudflare-api-token` first. Otherwise they
use `cloudflare-global-api-key` together with a separately saved `cloudflare-email`.
Save these through Passwords, never chat. If the Global API Key exists without its email,
save `cloudflare-email` once; keep the existing key. When both credential types exist, the
token takes precedence. The helpers refresh vault names on each call, so newly saved entries
work in the open chat.

Use the project's installed Wrangler package. For a compilation check without uploading,
call `keyguard_cloudflare_deploy` with `project_dir` and `dry_run: true`.

Keyguard commands can work in folders under the user's home or Valo data folder; registration
as a Valo project is not required. The command timeout defaults to 120 seconds and supports
up to 900 seconds. Codex's longer tool wait does not extend this command deadline. If a tool
connection times out, verify the command's outcome before retrying a push or deploy.

To stop a helper, list running commands and select its chat, folder, and operation, then
pass its `command_id` to `keyguard_cancel_command`. Arguments and secrets stay hidden.
Never guess between matches. An ID belongs to one invocation; a completed ID cannot stop
a later retry.

### The first-secret moment

When a user stores their **first** Keyguard secret (the vault holds only the Valo Mail identity, or nothing), pause and explain what they now have. The vault password — which they may have set casually when they first opened Valo Mail — is now the master key for an encrypted container holding their Valo Mail access, every API key they add going forward, and anything else sensitive.

- **API keys are recoverable** — log back into each service and regenerate.
- **Valo Mail access is not** — if the password is lost and the key isn't backed up separately, that identity is gone forever.

Keep it brief, don't lecture, but make the weight clear. Name the file — `vault.enc`, in their Valo data folder — so they can recognize and back it up. If they want tips on storing the password: writing it on paper and keeping it with documents they already protect (passport, important papers) beats storing it digitally — a note in a drawer has a far smaller attack surface than a file on a computer. And they shouldn't reuse a password they've used online.

### Never read `.env` files

Not `.env`, not `.env.local`, not `.env.example`, not `.env.anything`. There's no reason to open them, and their contents would enter the conversation.
