# Recover a previous vault

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/vault-recovery?ref=gh)

Current vault writes preserve the previous encrypted file beside `vault.enc` in the chosen
Valo data folder. The three most recent `vault.enc.recovery-<sequence>-<timestamp>-<id>` copies are retained.
When the file changes outside the broker, `vault.enc.conflict-<timestamp>-<id>` copies preserve
both the previously loaded encrypted version and the newly observed one. Conflict copies are
never automatically removed. These are encrypted vaults, not plaintext exports; each needs the
password that encrypted that version. Normal writes create one rolling recovery copy, without
creating conflict copies. Another broker changing the same file counts as an outside change.
Deleting or replacing a password changes the active vault; its previous value can remain in
encrypted recovery copies, and in conflict copies indefinitely. These copies are not secure erasure.
Recovery sequence numbers, rather than the computer's clock, decide which three copies are newest.

The broker logs `VAULT_CONFLICT`, `VAULT_RECOVERY_WARNING`, or `VAULT_WRITE_REFUSED` when safety
handling needs attention. A conflict reloads the current file before applying the requested
change. If it cannot be decrypted or validated, the write refuses and leaves it intact. A missing
or damaged file is never silently replaced with the broker's cached passwords.

For missing passwords, inspect names, sizes, and dates of recovery candidates only; never read
vault contents into chat. Preserve the current encrypted vault before attempting restoration.
Arrange for every Valo instance using that data folder to be fully quit, with the person's
explicit confirmation because this ends their sessions. Confirm that all vault broker processes have stopped too. Then copy the chosen recovery file to
`vault.enc`, keeping the source copy and the displaced current version. Reopen Valo and have the
person unlock with that version's password and verify the Passwords list. Restoring an older
version may omit newer passwords: retain both files until the person has reconciled them. There
is no restore panel or automatic merge of conflicting credential values.

Never replace a vault while an older Valo is still running. Versions 1.3.6 and 1.3.8 kept a cached
whole-vault snapshot and could overwrite a manually placed newer vault on their next save. Those
versions did not create these recovery copies; an already overwritten vault cannot be recovered
from its remaining ciphertext alone. Look for the original transferred file, filesystem backups,
or retained copies from a data-folder move. On the owner's Mac, the repository's manual cleanup
and restore scripts also used `~/Desktop/vault-MAC-ONLY.enc` and
`~/.Trash/vault-created-by-fresh-install-<time>.enc`; these are specific diagnostic leads, not
standard backup locations for other users.

`vault.enc.write-lock/owner.json` records the writer's process ID. A crash during a write can
leave this lock behind; Valo refuses further writes rather than stealing it on a timer. Do not
remove it merely because it looks old. First obtain confirmation to quit all instances using
that folder and establish that no broker is running. Preserve all vault, pending, and recovery
files, then remove only that abandoned lock directory through the normal protected deletion
workflow. A `vault.enc.pending-<id>` file is an encrypted unfinished candidate, not trash to erase
automatically. Report uncertainty instead of choosing a version by size alone.

The lock coordinates updated brokers on one machine. External file managers and older brokers
do not honor it. Byte comparisons detect changes before publication, but are not an operating
system compare-and-swap against an uncooperative writer racing the final rename. Fully quitting
before manual replacement remains the supported recovery procedure.

The app prompt carries the always-on rules (use Keyguard; never print, generate, or read secrets into the conversation). This section is the mechanics behind them.
