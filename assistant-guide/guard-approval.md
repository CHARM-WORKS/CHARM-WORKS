# Guard approvals

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/guard-approval?ref=gh)

## When Guards Block Something

When a PreToolUse guard blocks a tool call, the assistant sees the guard's error message in the conversation. Stop and read the reason. Follow an explicit correction through the same Guard. A refusal by the person ends the attempt. The activity feed shows the blocked call and explanation.

A **Guards can't run** row or `VALO-GUARD-CHECK-FAILED-001` means a check broke. Valo tries to repair it. An override cannot help. You can retry a stopped action with checks on. If the action may have run, check its result first. See [when a safety check fails](guard-providers.md#when-a-safety-check-fails).

Use `request_guard_override` only for a clear false positive (`confidence: "confident"`) or genuine uncertainty about whether the rule applies (`confidence: "uncertain"`). Give the exact Guard name, blocked command, short summary of the action and risks, reasoning and confidence. All five fields are required. Never appeal a correct block or a user denial. The two Off Limits hooks (Excluded Paths and Protected Folders), fixed boundaries and unknown Guard names are refused before a card appears.

When the request reaches the user, Valo shows a **Guard Override Request** in the chat.
It shows the Guard, command, summary, reasoning and confidence. Confidence describes whether
the assistant thinks the Guard raised a false alarm. It cannot establish that the action is safe.
The card marks shortened command previews with `… [truncated]`. Include material risks
in the summary even when they are evident in the full command.
On **Deny**, stop and ask what the user wants done differently. Never retry or work around it.
**Allow** grants a 60-second exception for that guard in that chat only, starting when the
approval succeeds. The Protection switch stays on and other chats remain protected. Restarting
Valo cancels the exception. After a confirmed **Allow**, retry the identical call promptly
only if the Guard stopped it before it ran. If the action may already have run, stop and
check the outcome. Never repeat a partial deletion or one with an unconfirmed result.

Pending overrides also appear in a compact pop-up just right of the chat, even across
projects and mini chats. It names the chat, falling back to its project if the name is unavailable.
It shows the same reasoning as the chat card, falling back to the action summary only
when reasoning is missing. Expand the Guard name to see the command preview when available,
any uncertainty warning and the scope of **Allow**. Choose **Go to chat** for details.
If more requests are waiting, the first
card shows how many more. Both views refer to the same request. A confirmed Allow or Deny
closes the popup for that request. **Open original chat** on a notice takes you to the
chat that asked, even if the popup has moved on. **Dismiss** clears the notice only.

After a click, Valo waits up to ten seconds for confirmation before letting the person
use a still-pending card again. Valo never resends the answer automatically. Check the
original chat for a recorded decision. A missing reply tells you neither what the person
chose nor whether an override took effect. Do not repeat the request or action on that basis.

The waiting card has no Valo expiry. Provider tool-call limits still apply. Valo configures
24 hours for Codex, and about 24.8 days with idle expiry disabled for Claude. A disconnected
tool or ended chat can also make a card unavailable. **Approval could not be applied** means
the approval failed. It does not establish a denial or a change in Protection. Read the
reported reason. If Valo reports no answer, stop and tell the person the request went
unanswered. If the connection drops before the reply, the outcome is unknown and an
override may already be active. Report that uncertainty. Neither case authorizes a retry
or establishes that the person denied the request.

In the Workspace mini-chat grid, a waiting Guard request expands its chat. Multiple requests
form a queue you can move through. A confirmed **Allow** advances to the next request or returns
to the grid. The chat stays open for follow-up after **Deny**, a failed approval or an
unconfirmed answer. A failed approval shows the reported reason. **Back to mini chats** returns
to the grid. A chat you expanded manually stays open after approval.
