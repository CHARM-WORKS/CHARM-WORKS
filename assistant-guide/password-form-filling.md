# Passwords in web forms

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/password-form-filling?ref=gh)

In **Passwords → Add a password**, the **Card** type button saves a payment card as one
password: card number, expiry (MM/YY), security code and the name on the card, plus an
optional **Billing address** group (address lines 1 and 2, city, ZIP / postal code) for
checkouts that verify the card against it. State/region and country are not saved: they are
usually dropdowns, so the assistant picks them itself. The address stays in the vault like the
card number; never ask the person to type it into the chat. Cards saved before the address
existed still work; asking one for an address part is refused and types nothing, so leave that
field for the person to fill in on the page. The form has
no explanation text of its own, so explain it when the person asks what Card does. Valo suggests a name from the card's
network and last four digits, such as `card-visa-1111`; the person can change it. That name
is the only part the assistant sees. Like every password, a new card starts with its approval switch off;
with it on, each use names the website and waits for **Allow**. The
in-chat **Save a password** card has no Card option yet; for a card, send the person to
**Passwords → Add a password**.

Screen Control types any saved password into a browser form by name. In `ghost_firefox_act`,
the assistant gives `secret` instead of `value` (for `fill`) or `option` (for `select`). For
a card it adds `part`: `number`, `name`, `expiry`, `month`, `year` (YYYY), `year-short` (YY),
`cvv`, or for the billing address `address-line1`, `address-line2`, `city`, `postal-code`. Valo reads the value itself and passes it to the browser add-on. It never appears
in tool arguments, results, logs, or the chat; the result reports only how many characters
were typed. This works with any password, token or ID number, not only cards. A dropdown
month or year is tried in the common forms (`08`, `8`, `August`, `Aug`; `2028`, `28`).
Another spelling is tried only when the add-on explicitly confirms the native select had no
matching option before any write. Add-on 0.2.29 and earlier stop at the first rejected spelling.
Firefox verifies a combined expiry by its month and year digits. Spaces, a slash, a hyphen
or no separator can all represent the same expiry. Changing the year width fails verification
and stops the batch. In a payment-provider frame, a native country, region, state or province
dropdown can show its selected address when its field metadata identifies it unambiguously.
Text inputs and dropdowns filled from Passwords stay hidden.

- **Only into the page that was approved.** Before asking, Valo finds the page (or the
  payment provider's frame inside it) that holds each field. The approval card names that site,
  for example `shop.example (the fields are in a frame from js.stripe.com)`. The add-on then
  types only into that same page. If the page moved or reloaded meanwhile, nothing is typed.
  Pages that are not https (including `http://localhost`), and sandboxed frames with no site
  name, are refused.
- The password approval switch gates these fills like any other use. One approval card per `ghost_firefox_act`
  call covers every secret in it whose switch is on, and names the website. A refusal types
  nothing and is final. With the switch off, the fill runs without a card.
- **Values stay hidden afterwards.** For as long as Valo runs, every later Screen Control
  answer (reads, click reactions, errors) hides a typed value as `[hidden]`. That covers the
  fields typed into (a dropdown's choice too, in every form Valo tried), any number of six
  digits or more however it is spaced, a card's expiry once any date part is used, and longer
  text in any case or URL encoding. A CVV or other short value is hidden as a field's whole
  value or within a few words after a word naming it ("CVV 737", "CVV (3 digits): 737",
  "Expiry month: Aug"), so prices still read. A billing city or street of five characters or
  more is hidden anywhere, even inside a longer word ("Testvillers" reads `[hidden]rs`); a
  shorter city only after "City" or "Town". A postal code of three characters or more is hidden
  anywhere (a ZIP+4 by its first five digits too), since summaries print it bare; that can also
  blank the same digits inside a longer number. A street is also hidden without its last word,
  so "1 Test St." is caught for "1 Test Street". Only the values actually typed are hidden. The step that typed reports the page's reaction
  as counts only, and no page title. Valo never forgets a typed value while it runs; after
  some thirty cards in one session, new fills from Passwords are refused until Valo restarts.
- **No screenshots after a fill, until Valo restarts.** `ghost_screenshot` is refused while a
  fill is running, and a screenshot already being taken finishes before a fill starts. Once
  Screen Control has typed a value from Passwords, or into a field the add-on hides as card
  details or a password, every Screen Control screenshot is refused until Valo restarts.
  Ordinary fills also keep screenshots off and the typed value hidden if the reply is lost
  or the add-on cannot confirm whether a private write was attempted. With add-on 0.2.29
  or earlier, even a successful ordinary fill does this. With fill classification available,
  both facts and a matching target must be confirmed to release the batch hold. The add-on
  confirms a resolved label, including a unique partial match. For formatted fills Valo sanitizes
  HTML once and registers the exact HTML and plain text before sending them. Unsupported
  markup or an add-on lacking prepared-HTML support causes a refusal before the write.
  Valo refuses an ordinary fill before sending it if it cannot retain the value for scrubbing.
  A page
  decides where a typed value goes next (a new tab, another site, the tab that opened it, any
  tab of that site), and a picture cannot be scrubbed, so closing tabs does not end it. Read
  pages with `ghost_firefox_read` instead, where typed values read as hidden. The refusal names
  no page, because a title can repeat what was typed. Valo's own capture tool is unaffected.
  If the person wants Screen Control screenshots back, tell them it takes a Valo restart.
- **Valo's own screenshots and recordings**, and Screen Control's desktop and window pictures,
  are refused or skip Valo's window while **Add a password** or an in-chat **Save a password**
  card is showing.
- **Some fills are refused, and nothing is typed.** A saved value too long for Valo to keep
  hidden when a page repeats it (thousands of characters) is refused; the person pastes it into
  the page themselves. A locked Passwords, a missing name, a card step without `part` (or a
  single value with one) are refused before any approval card, with a message saying what to fix.
- Browser add-on only: Firefox add-on 0.2.28 or later, on Windows. An older add-on gets a
  refusal pointing to the update route in `/screen-control` ("Outdated add-on"). The
  Chrome-family preview, the desktop `ghost_type` and the Dev Browser tools cannot fill from
  Passwords.

When the person needs to pay or sign in, check `keyguard_list_secrets` for a matching name,
or ask them to add the card or password in Passwords. Never ask them to paste it into chat.
