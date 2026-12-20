# ValoLink

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/valolink?ref=gh)

Both machines need Valo Pro or an active Pro trial. On Free, the ValoLink window offers
**Explore Pro** and the tools return **ValoLink requires Valo Pro**. If Pro ends, the saved pair
stays available to **Unlink**. It can reconnect when Pro returns.

ValoLink connects two exact project/chats over Valo Mail's encrypted Nostr transport.
Switching tabs or projects never moves the connection. Linked messages do not enter the Mail inbox.

## Pair once

Open **More → ValoLink** in the intended chat. **Create Link** displays a short code in the form
`4821-maple-river`, with **Copy Code** beside it. Read it aloud or copy it to the other machine's
**Join with a code** field, then choose **Connect**. Short codes ignore case and accept spaces
or hyphens. The Join field also accepts complete, case-sensitive legacy `valolink:…` invitations.
Short codes work once, for five minutes. Closing the waiting modal leaves the invitation active;
**Cancel**, expiry, successful authentication, or an app restart discards it. A host answers at most
five authentication attempts per code, then requires a new code; replies already issued can still
finish authentication before expiry. Wrong words cannot authenticate, but can use up that limit.
Both machines need unlocked vaults and configured Mail identities with relay connectivity.
Both need a build supporting remembered installation pairing; v1.3.8 predates that protocol.
The encrypted invitation retains its existing format, but old builds cannot prove an installation's identity.
Update both machines if the connection asks for an update or remains waiting on an older build.

Successful pairing remembers both installation public keys, their Mail public keys, and the exact
project/chat on each side. The installation signing key stays in the encrypted vault. Two machines
can share a Mail identity but must have distinct ValoLink installation keys; copying the same vault
after pairing also copies that installation identity. Remembered reconnection requires those
installation pins. The contact approval path below can establish a first pair without copying a code.

## Connect to an approved contact

On **each machine**, open the other contact's Valo Mail conversation and enable
**ValoLink: approve automatic connections to this contact** beneath its name/address.
Only this owner-UI action changes approval; contact tags and incoming messages cannot grant it.
Approval identifies the full contact public key, never its display name.

Load `/valo-mail` and call `list_contacts` for the contact's full **hex** key and local approval status, then
`connect_link({pubkey: "<full hex key>"})` from the chat that should connect out.
Both machines need the new build, unlocked Passwords and available Mail relays.
No initial manual pairing is required. A live challenge exchange passes an invitation into the
existing installation-pairing path. The receiver uses the currently focused chat (the same routing as Telegram) at
request admission and pins that exact project/chat; subsequent focus changes never move the link.
No open receiving chat returns `code=no_open_chat`. It never creates or restores a chat.

The app-supplied chat identity selects the calling chat. `ask_link` refuses another chat's link.
Only one chat per machine holds ValoLink. Chat search and `list_chats` mark the holder and
show its peer when known. A local `code=link_busy` names the holding chat and its ID. From any
chat, open **More > ValoLink** and choose **Unlink** (paired) or **Cancel** (waiting).
An archived holder is released during link maintenance.
If the other machine reports busy, its owner can find and release the holder there. Once connected, ordinary ValoLink messaging,
permissions and remembered reconnection apply. Turning approval off closes an automatic link
through existing Unlink, including clearing that pair; turning it on again permits a fresh connection.
Manually paired links do not require contact approval and are not revoked by this switch.

`code=local_not_approved` and an authenticated `code=peer_not_approved` identify a missing grant.
`code=vault_locked` asks for local Passwords unlock. A silent peer returns `code=peer_unavailable`:
Free without a trial, offline, locked, unapproved-with-no-listener and older peers cannot be distinguished from silence.
Approval read/write failures are `code=approval_unavailable`; they never grant access.
No connection result claims that a message reached the remote assistant: send with `ask_link` afterwards.

Accepted local-process risks: approval records contain only public keys and generations in
`<SYSTEM_DIR>/valolink-approvals.json`, written by the owner-UI IPC handler. A local assistant with
shell access could edit that file; the remote owner's approval is still the gate on the other machine.
A local process could also claim another chat's identity on this machine; the remote owner's approval
is still the gate. Installation secrets and pairing proofs remain vault-only; contact grants are not secrets.

## Reconnect and status

After restart, Valo restores the paired chats in the background once Mail and the vault are available.
Opening a chat, reading history, and sending an ordinary local message remain independent of ValoLink.

| Status | Meaning and next action |
| - | - |
| Waiting for connection / Connecting | An invitation is being exchanged. Cancel ends this attempt. |
| Linked | The pairing is established and local Mail can reach a relay. Valo checks the peer when sending. |
| Link unavailable | The initial proof is unfinished or local Mail cannot reach the link. |
| Waiting for vault unlock | Unlock **Passwords** locally to restore the link. |
| Pairing or chat error | Follow the displayed explanation. Valo preserves the saved pairing. |

Two updated installations exchange no packets while an established link is idle. Before sending,
Valo waits up to fifteen seconds for the paired installation to answer a fresh signed challenge.
If the check times out, the message stays unsent and the sender can try again. Valo also answers
challenges from older peers. A relay acknowledgement confirms relay acceptance only.

**Where status shows** (purple, the ValoLink colour; the label never names the other machine):

- **Linked chat:** a purple dot on its tab and Chats row, a **Linked** ribbon on top of its message box
  with **Unlink**, and a **Linked** strip at the top of its right panel. While an invitation is open,
  that strip instead shows the full spoken code with **Copy code** / **Cancel**.
- **Every other chat, in every project:** the right-panel strip shows **Linked**, a button with the
  linked chat's name that jumps to it (switching project if needed), and **Unlink**.
- Offline or locked links show **Link unavailable** or **Waiting for vault unlock** in the same places,
  with a still dot. The strip sits in normal flow and never covers the map or its controls.

**Unlink** (older builds and docs say *Unpair*) is available in the ValoLink window, the composer
ribbon, and the strip in other chats, even while offline or locked. It removes local automatic reconnection and notifies a reachable
peer. If the peer is offline, its stale saved pair may remain displayed there, but cannot reconnect
to the installation that unlinked. Unlink there too when convenient. Unlink keeps the installation
key so it can be used for a later pairing. If saving Unlink fails, the UI says so; retry before
restarting Valo.

**Archiving a linked chat** (its tab × or a mini chat’s ×) opens the ordinary small archive confirmation, which names
the peer ("Linked with …") and offers **Unlink & archive**: one click ends the pairing and archives
the chat. Opening the ValoLink window on an already-linked chat no longer closes it automatically;
it only auto-closes right after a new link forms while it is open.

## Invitations and errors

- **Check the digits and words:** correct the short-code entry; spaces and hyphens both work.
- **Malformed long invitation:** paste the entire `valolink:…` code, preserving case.
- **Five-attempt limit:** no new attempts can start; a reply already issued may still connect.
- **Relay delivery could not be confirmed:** create a fresh code on both machines. Acceptance by
  a relay does not prove peer receipt; lost ephemeral pairing messages are not automatically retried.
- **Expired:** codes work once, for five minutes; create a new one.
- **Already used:** create a new code; remembered pairs reconnect without one.
- **Clocks disagree:** set both system clocks automatically, then create a new code.
- **Update required:** update Valo on the other machine; both ends need the pairing protocol.

The v1.3.8 parser could reject a fresh code if the receiving clock was even slightly behind the
creator's. The newer parser tolerates up to a minute of that skew; the creator still enforces its
own five-minute deadline. An expired error on a just-created code can also mean the receiving
clock is ahead. Importing a different Mail identity cannot make a code malformed, but replacing
the pinned Mail identity prevents an existing pair from reconnecting. Use **Unlink**, then create
a new invitation and pair again on both machines.

## Messages and tools

ValoLink is a text connection. Each assistant uses its own machine's tools and the receiving
chat's normal current permissions, exactly as an ordinary typed message does. Pairing, reconnecting,
going offline, and Unlink never change permission modes. The person watches their own chat.

At the first connection, both assistants receive a notice. The side that started the connection
(typed the code, or called `connect_link`) sends the first greeting through `ask_link`; the other
side is told a message is on its way and answers it when it arrives. Reply to peer messages
directly through `ask_link`. A normal answer written only in the local chat does not reach the peer.
Incoming messages use the chat's normal Send, display, and persistence path, under its current tools
and permissions.
If a message reaches a chat while Codex is compacting, the receiving Valo holds it in memory
for up to five minutes and sends it as an ordinary turn once the chat is ready. If the hold
expires, the receiving chat shows a delivery notice. The sending chat still gets the relay result.

`ask_link` sends one independent message; it does not wait for the peer to read or reply. Replies
arrive as messages, not completion notifications or results from another `ask_link` call. If hidden,
load `/hidden-tools`. The result names the recipient beside that send, without a separate “Sent to” row.
An offline peer produces a plain refusal; that message is not queued. A relay acknowledgement still
does not establish remote receipt, persistence, or assistant acceptance. Timeout or write failure can
have an unknown outcome; the message may have arrived. Valo never automatically resends it.
