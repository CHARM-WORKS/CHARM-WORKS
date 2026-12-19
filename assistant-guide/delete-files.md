# Deleting files and folders

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/delete-files?ref=gh)

Use `delete_files` for all authorized file and folder deletions, including build output.

**Destructive Delete Protection** controls the assistant's `delete_files` tool.
When ON, it blocks deletion. When OFF, the assistant can delete exact files and
folders anywhere on the machine, including outside Valo projects. There is no
separate project, home-folder, or skill-catalog allowlist and no confirmation card.
Protection is checked again after the path Guards finish and before each path's removal.
If Protection turns on or a lookup fails during a batch, all remaining paths stay refused
for that request, even if the next lookup would succeed. An OS removal already in progress
cannot be recalled. A local path error, such as a missing file, does not stop other paths.
If Valo cannot verify Protection, stop. Check the individual results and report what was
removed, what remains and any unknown outcomes. Ask how to proceed. Never switch to a
shell command or permanent deletion to get past a failed check.

The terminal check is narrower than the delete tool gate. It recognizes direct recursive folder deletes in Unix shells, PowerShell and Windows Command Prompt. Shell wrappers (including sudo, xargs and timeout), nested shells, script files, application code and Keyguard commands are outside this check. Recognized build-output folder names such as node\_modules, out, dist and .vite are exempt based on the name alone. These exceptions apply to the terminal check.

Files and folders default to the operating system's **Recycle Bin / Trash** (`mode: "recycle"`).
Directly named junctions, volume mount points and file/directory symlinks are unlinked instead,
including dangling links. Only Windows reparse tags with the name-surrogate bit (`0x20000000`)
count as links. Cloud placeholders, WOF-compressed, deduplicated and HSM items are ordinary
files/folders and retain the selected recycle/permanent mode. Link targets are untouched. This preserves the
existing Protection and tool approval rules. Each success says `REMOVED LINK`, names the destination,
and says `target untouched`.
Use `mode: "permanent"` only with the owner's explicit approval for irreversible deletion.
`permanent: true` is not a valid parameter: unknown keys are refused with the valid
parameter names before any deletion runs.

If recycling fails, read each path's reason. The result preserves the OS error and
explains a known too-large, disabled-bin, or path-too-long error. On Windows, a resolved
path over 260 characters is reported as a possible recycling limitation, including paths
found inside the folder without following links, even when
Electron returns only a generic error. A generic error alone does not prove the bin is
disabled or full. Known sharing errors say the item or a file inside is open in another
program; ambiguous errors mention this only as a possibility. The tool never switches to permanent deletion; obtain explicit owner
approval before a new call with `mode: "permanent"`.

Each call accepts 1 to 200 exact, fully qualified paths. Non-empty folders require
`recursive: true`. The tool refuses a filesystem root, such as `C:\` or a whole
network share. Recursive folder deletion removes nested links along with the folder
(recycling them with it in recycle mode), without following them into their targets.
Recycling scans asynchronously and refuses contained name-surrogate reparse points that Node
does not recognize as symlinks, including volume mount points; name the link directly to remove
only it. Permanent recursion verifies the root ancestor chain, then asynchronously checks each
entry and its containing directory's identity and reparse status before removal, one entry
at a time. It removes links without traversing them and does not perform a separate full pre-scan.
One linked ancestor anywhere in the path is allowed: deletion within its resolved real tree
is allowed. Crossing a second linked ancestor is refused, naming
the link, its destination and the real path. Short names, case and drive aliases alone are
not links. Windows short names expand to the final entry's long name without following a final
link. Windows entry inspection requires listing permission on the parent, even when traversal
permission is available; an inspection failure refuses deletion and explains that requirement.
For Claude and GLM, Valo runs its full fail-closed Guard pass on typed paths independently of
the CLI's hooks. Codex covers selected bundled global Guards when its running-process proof
is available; only those proven scripts are skipped. Custom Codex Guards retain Valo's typed-path
pass. A resolved-path pass runs whenever the strings differ, including case alone.
Protected Folders always gets a per-path pass because its native batch allowlist can accept a
mixed batch. The final link's destination is not a deletion target. Independent Guard launches
are capped at four in parallel; duplicate advisory notes in the tool result appear once.
Timed-out Guards are killed as a process tree on Windows. Unconfirmed retirement blocks new
Guard launches, including Terminal command/input checks, until kill completion, process exit,
or a grace period of twice the Guard timeout (currently 30 seconds). After grace, other scripts can run, but another
copy of the same stuck script is refused until its process exits or is successfully killed.
The failed request remains refused; a later request must pass fresh checks. Terminal's
`interrupt` action sends only Ctrl+C (ETX), retains its ownership checks, and skips Guard
execution so a stuck Guard cannot prevent stopping a command. Delivery does not prove termination.
If the Destructive Delete Protection setting cannot be read, deletion is refused with a
lookup-error message; this does not claim the setting is ON. A successful lookup that finds
no installed Guard still means OFF.
Batch order is preserved. A file can precede its containing folder, and a repeated or
already-removed target reports `not-found`. If the reply is incomplete or inconsistent,
report any individual results and which paths are uncertain. Do not repeat the deletion.
Check what remains and ask how to proceed.
The target and parents are rechecked for identity and reparse status immediately before deletion.
These are path-based operations, not an atomic filesystem guarantee: a concurrent replacement
between a check and the following OS operation can still redirect access. In recycle mode,
contents may also change after the scan or during the OS's traversal. A failed permanent walk
can leave a partially deleted tree. The summary counts requested paths, not their contents.
If a permanent folder removal fails, report possible partial deletion and check what remains.
Avoid concurrent changes to a tree being deleted.
The Valo MCP socket adds no deletion timeout; provider call limits still apply. A disconnected
client does not establish that an in-flight deletion stopped.
For example, if `D:\Data` is a junction to `E:\Data`, deleting `D:\Data\old.txt` acts on
`E:\Data\old.txt`. If `D:\Data\outside` is another junction, deleting an item through
`D:\Data\outside` is refused; naming `D:\Data\outside` itself removes only that link.
