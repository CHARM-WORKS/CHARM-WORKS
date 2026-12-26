# Video Generation

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/video-generation?ref=gh)

[Cost and timing](#set-expectations-first) · [Account](#gate-1--the-account) · [API key](#gate-2--the-key-under-the-exact-name) · [Activate model](#gate-3--model-activation) · [Funding](#gate-4--the-activation-threshold) · [Generate](#using-it) · [Troubleshoot](#reading-the-failure) · [Play a video](#playback)

Valo generates video through ByteDance's **Seedance** models on BytePlus ModelArk. One tool,
`generate_video`, takes a prompt plus optional reference images and returns a finished `.mp4`
saved under `<DATA_DIR>/generated-video/`, so clips travel with the user's data.

Film has a separate **Settings > Video > Film > Save videos to** control. Its explainer is
"Videos the assistant makes with the Film skill go here." That choice does not change
`generate_video` output or move earlier Film videos; see [Film storage](film-storage.md).
A Film folder outside the data folder is outside workspace encryption. Cursor's native
chats also remain outside that encryption under `%USERPROFILE%\.cursor`; do not describe
the encrypted data folder as covering every provider file.

For setup in **Settings → Video**, create or unlock Keyguard if prompted. **Get help from your assistant** offers **Copy to assistant** and **Send to assistant**. A setup request means
the person needs the connection walkthrough; a make-a-video request means they want help with
a clip. Briefly explain what you can do, then invite an idea, a feeling, or a reference picture
for a clip, or offer the first setup step. Ask one useful question and follow their answer;
do not dump the manual. Explain costs before paid setup or generation, and keep keys out of chat.

That tab is also where the key gets saved and where the defaults live, so it is the right place to
send someone who asks "where do I set this up". It states the cost of their current settings on
the page, so you do not have to quote a figure from memory.

### Settings → Video

The Connection group says **Key saved** when Passwords has a BytePlus key, with **Replace key…** and the compact
assistant hand-off pair. This does not confirm BytePlus has accepted the key. Setup uses the larger pair. Send starts the request in the current
regular chat without closing Settings. Use this page to answer setup, file-location,
placeholder, and billing questions.

**Once a key is saved, the tab also has its own prompt box** (Make a video or photo): the person types what
should happen, optionally adds pictures (the picture button above the words, or by dropping files
on the box; several at once, shown as thumbnails, each removable), and presses **Make video — $X**. It sends their words to Seedance
untouched, uses the Defaults below it, attaches every picture as a `reference_image` (so their
Shape setting wins over the pictures' shape unless Shape is **Match the picture**), and has an
**Open folder** button — the orange one once the clip lands — that reveals
the finished clip. It shares the same queue as `generate_video`.

#### Photos

**Make photo — $X**, beside Make video, turns the same words and pictures into one still picture
with **Seedream 5.5**, using the same BytePlus key. This is a button for the person: `generate_video`
cannot make photos.

- **Price:** $0.035 a photo plus $0.008 for each reference picture (BytePlus's price page,
  2026-12-25). The button includes the pictures. At most 10 pictures.
- **Size:** always BytePlus's 2K size, about 2816×1584 in widescreen. **Shape** under Defaults
  applies, including **Match the picture**; the other Defaults are for video only.
- **File:** a `seedream-….png` in the same folder as the videos. **Open folder** reveals it.
- The box makes one thing at a time, so a photo waits until a running video finishes.
- **Seedream has its own switch in the BytePlus console.** An account set up for video still gets
  `ModelNotOpen` until **Seedream 5.5** is activated under Model activation. The person presses
  Activate, because it accepts legal terms. Whether it needs a Savings Plan has not been checked.

#### Why the box exists

It exists because the owner found the assistant route got in the way (2026-09-23): describing
their creature in words made the model redraw it as a cat. So when someone asks you for a video
from a picture, **show the picture and say roughly what should happen — do not describe what the
subject looks like.** If they want to phrase it themselves, point them at the box rather than
insisting on doing it for them.

**Keep the settings tab sparse.** The owner removed its long explanation on 2026-09-21;
answer questions from this guide rather than adding that prose back to the UI.
For setup problems, check the four gates below in order.

> **Console links change.** The URLs below worked on 2026-09-20 and are given so you know what you
> are looking for and roughly where it lives. If one 404s, navigate the console rather than telling
> the user the feature is gone.

## Set expectations first

Real measurements against a live account, 2026-09-20:

| 5 seconds @ 480p | Cost | Time |
| - | - | - |
| **Seedance 2.0 mini** (the default) | **\~$0.18** | **77 seconds** |
| Seedance 2.5 | \~$0.52 | 143 seconds |

Each step up in quality or length roughly doubles the cost. The expensive end is **Seedance 2.5 at
30s @ 1080p, about $17** — the most a single call can cost.

**Mini is the default because it is \~3× cheaper and \~2× faster, and the owner preferred its output**
in a side-by-side on the same prompt. The difference between the two is in the bitrate rather than
the frame, so judge them on motion, not on a still. Do not talk someone into 2.5 for a first test.

**Generation genuinely takes minutes.** Say so before they start. Otherwise a normal one-to-three
minute wait reads as a hang and they interrupt a clip they have already paid for. Consumer apps
feel faster because they run their own capacity pool; the raw API makes you wait.

**Neither model returns exactly the resolution it was asked for.** A 480p/16:9 request came back
854×480 from 2.5 and 864×496 from mini. Treat quality and shape as targets, and do not promise an
exact pixel size.

**Valo does not cap quality or length, and that is deliberate** (owner, 2026-09-21). Anything the
chosen model offers is the user's to buy — up to 1080p and 30 seconds. Valo used to clamp both "to
limit cost" and hand back a smaller video than was asked for, which is the user paying for someone
else's mistake.

When **Generate Video** is set to ask first, the approval card shows the estimated price, length, quality
and model for that clip, on the computer and on the phone. **Make video** in Settings shows its price too.

**1080p is served only by Seedance 2.5 and full 2.0** — mini and fast have no 1080p tier at all, so
asking for it on those models has no price and no video. Pass `model: "seedance-2.5"` or
`"seedance-2.0"` with `resolution: "1080p"`, or drop to 720p. The approval card, the tool error and
**Settings → Video** all say so when the pair does not exist, and nothing is charged.

**There is also a $30 entry fee before the first clip** (gate 4 below), and it is *not* the same
money as the per-clip cost. Mention it early. Someone who expects to spend a dollar on a test clip
should hear the real number before they start signing up, not at the paywall.

## Gate 1 — the account

`https://console.byteplus.com/auth/signup`

Email and password. Google is offered but optional; **GitHub is not offered at all**.

- Choose **Personal**, not Enterprise. No company details, business licence, or national ID.
- **Country is permanent and cannot be changed later.** The **United States is absent** from their
  supported list; most of Europe, the UK, Canada and Israel are present. Get it right the first time.
- Card or PayPal registered in the same country. No crypto.
- Accept the **cross-service authorization** dialog (Object Storage, Private Network, Machine
  Learning Platform). It grants ModelArk access to services *inside their own account*, and Object
  Storage is where a finished clip is parked before download — refuse it and generation can fail at
  the last step.

## Gate 2 — the key, under the exact name

`https://console.byteplus.com/ark/region:ap-southeast-1/apiKey`

Do not send them to **key pair** or **Access Key** — that is IAM, a different credential for
managing cloud resources, and the naming genuinely misleads people.

Save it through **Passwords → Add a password** under exactly:

```
byteplus-ark-api-key
```

A key saved under any other name is indistinguishable from having no key. Valo reads
that one name; anything else and the tool silently drops to **stub mode**, returning a real
playable colour-bars clip and reporting only that it is a placeholder — never *why*. **If a user
insists they saved a key and still gets placeholders, check the name before anything else.**

Use `keyguard_prompt_add_secret` to place a Save a password card with the correct name, which
cannot be edited, rather than asking them to type it. Never read the key value yourself.
In **Settings → Video**, **I already have a key** → **Paste key…** opens the add-password dialog with the name
filled in and **read-only**, with a "Use a different name" link beside it for anyone who genuinely wants one —
so the exact-name trap above now only bites someone who adds the password from scratch, or who
takes that link deliberately.

## Gate 3 — model activation

**A valid key is not enough.** Until the model is switched on for the account, every request
returns:

```
404  ModelNotOpen: Your account ... has not activated the model dreamina-seedance-2-0-mini-...
```

Left nav → **Model activation** → the **Media** tab. The page opens on **Chat**, where Seedance
does not appear at all — this is where people give up. Then find **the model Valo named in the
error** and press **Activate**.

**Activate the model the clip used**: the `model` you passed, otherwise whatever **Settings → Video**
shows — mini by default, not 2.5. Valo puts the id in the error message for exactly this reason.
Activating a different row leaves them with the same 404 and the belief that they fixed it.

A dialog opens with the model pre-ticked. **Let the user press the confirm button themselves** — it
accepts the Customer Agreement, Service Specific Terms, and GenAI Acceptable Use Policy. Do not
accept legal terms on someone's behalf. The second checkbox, *Diagnostic Data Retention*, is
optional; leave it unchecked.

## Gate 4 — the activation threshold

**This is the one that confuses everyone.** Seedance 2.5 will not activate on account balance
alone. It requires an **AI Savings Plan of at least $30**, or a resource pack. Those are *different
products* from the credits a user tops up with, and nothing in the top-up flow says so.

So a user who has genuinely paid sees:

> You still do not meet the activation requirements. Please purchase an AI Savings Plan or
> resource pack before trying again.

…while holding plenty of credit. **The credit cannot be spent on the plan either** — buying one is
a fresh card charge, confirmed on a live account. So the honest answer to *"I already put money in,
why do I need $30 more?"* is yes, genuinely, on the card — and the $30 is the purchase that
actually pays for video, so the earlier top-up was the wasted one.

### Send them to the Savings Plan first, before any top-up

**Do not tell a new user to buy credits.** Route them to the plan and stop there.

The plan is not a permission slip — it is **prepaid quota that pays for the generation**. Verified
against a real invoice line, 2026-09-20: a 5s 480p clip billed `ModelArk_video_generation` at
$0.518276 and was deducted from the plan at a **100% deduction rate**, taking it from $30.000000 to
$29.481724. Nothing touched the account credit.

So the $30 is spendable value, not a fee — roughly **58 clips at 480p or 26 at 720p**. A user who
buys the plan needs no credits at all until it runs dry. Buying credits first and *then* finding
out a plan is also required is how our own account did it, and it is the expensive order.

**The product is `AI-SavingsPlans-pack-30-1m-total`: $30, one month, all upfront, and it does not
renew.** Not a subscription, no auto-charge, nothing to cancel.

> **Two things to say out loud anyway.** It **expires exactly one month after purchase** and unused
> quota in a final cycle does not roll over — so it is use-it-or-lose-it, and someone who buys it
> to try one clip wastes $29. And despite the name it carries a **1.000000 discount factor: 0% off**.
> At this size a "Savings Plan" saves nothing; it is a prepaid wallet that happens to be the only
> way to unlock the model. The real discount tiers start at $7,000/month and are 6- or 12-month
> non-refundable contracts — do not confuse the two, and do not let a user wander into one.

- **Check `Billing centre → Savings Plans` before they buy anything.** They may already hold an
  effective plan, in which case the answer is to retry activation, not to spend again. This is the
  one check that can save them a real payment.
- **Prefer an AI Savings Plan over a resource pack.** Packs expire in 90 days, are
  non-refundable, earn no promotional discount, and deduct roughly 1.7 tokens per 1 actually used
  on text-to-video.
- The **"reserve fund"** badge is a releasable deposit held as an operating guarantee while the
  model is active. It is not a charge.

### Free Credits Only Mode — tell them to leave it off

The toggle reads like cost protection, so users reasonably want it on. What it does is spend *only*
free quota and then **suspend the model** when that runs out, refusing to touch the balance they
paid for — a dead model beside unusable money.

Valo shows the estimated price when the user starts a clip from Settings or approves an assistant request.

## Using it

The user asks in plain words — *"animate this picture of my character bouncing, loop it for a
stream background"* — and you write the actual prompt. Seedance rewards specific motion and camera
direction, so they describe the mood and you do the wording.

### Three rules about being the translator

**Match the ambition of the request; do not inflate it.** Owner observation, 2026-09-21: *"you
tend to overdo the request and make a super duper prompt."* Asked for a simple rain loop, the
reflex is a cinematic paragraph with volumetric lighting and a slow dolly — and that is a
*different video* from the one they asked for, bought with their money. Add the specificity
Seedance needs to render the thing they described. Stop there. A short request deserves a short
prompt.

**Use their settings without asking.** **Settings → Video** holds the defaults on purpose, so someone
who always makes 9:16 clips never has to say so again. Do not open with a round of questions about
shape and length — read the tab and go. **Ask only when the request contradicts the defaults**
("make me a TikTok intro" while the default is 16:9), and then state what you are changing rather
than asking them to choose: *"I'll make this one 9:16 for TikTok — your default stays 16:9."*

**Test the wording cheaply before spending on the good one.** Pass `model: "seedance-2.0-mini"`,
`resolution: "480p"` and `duration_seconds: 5` yourself; nobody needs to open Settings. A prompt that does not work costs
the same as one that does. Seedance 2.0 mini at 480p/5s is \~$0.18 and \~77 seconds; 2.5 at
720p/10s is \~$2.31. When the user is unsure of the *description* rather than the quality, run it
small first, look at it together, then re-run the working wording at the settings they actually
want. Offer this — most people do not know it is an option, and it turns one $2.31 gamble into
two cheap tries and a confident spend.

- **Give a reference image as a path, not as bytes.** `images[].url` accepts the full path to a
  picture on the user's machine (`D:/pictures/cat.png`), a `file://` URL, a public `https` URL, or a
  `data:image` URI. For a local file Valo opens it, scales it to fit the video model, encodes it and
  logs both sizes. Do not read the picture and paste base64 into the call.
  That spends your context on bytes whose only destination is an HTTP request — a 2.6 MB source is
  3.5 MB of base64. Hand over the path.
- **Picture size and shape.** Ordinary pictures on this machine work as they are, including 9:16,
  16:9 and small ones. Valo sends a copy with a long edge of about 512px and a short edge of at
  least 320px, because BytePlus refuses anything under 300px. The long side can be at most 2.5 times
  the short side. Valo refuses a longer strip before anything is charged, so crop it first. An
  `https` or `data:image` picture is sent untouched, so it must already be 300 to 6000px on each side.
- **That path goes through the user's own guards**, the same ones `read_file` runs — so a folder
  they marked Off Limits is refused here by name, and nothing is sent. At most 30 images, and a
  network path (`\\server\share\...`) is refused outright rather than making Windows log in to
  whatever host it names.
- `first_frame` starts motion from that picture — the best-supported path for animating a still.
  `last_frame` ends on it; `reference_image` carries a subject through a generated scene.
- **Want a widescreen video from a square picture? Use `reference_image`, not
  `first_frame`.** This is the single most useful thing on this page for a repeat user and
  the owner hit it head-on (2026-09-21): they send a picture of a character and want a 16:9 clip
  for a TV or a stream background, and `first_frame` kept returning the source's shape. That is
  not a limitation to apologise for — a first frame *is* frame one, so a square first frame means
  a square video, necessarily. `reference_image` says "here is my character, compose a new scene
  around them", the ratio is sent normally, and the character survives into a widescreen shot.
  **Ask which one they mean** when someone attaches a picture: animate *this exact image*
  (`first_frame`), or *put this character in a scene* (`reference_image`). They are different
  products and the second is usually what "make a video of my mascot doing X" means.
- **Aspect ratio** is a parameter: `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16`. Use `9:16` for
  phone-shaped clips. **It is ignored with a `first_frame` or `last_frame`** — the output takes the
  shape of that picture, and Seedance rejects a ratio sent alongside one. A square source returns a
  square clip whatever you ask for.
- **Shape → "Match the picture"** can be the Settings default, or pass `ratio: "match-picture"` for one
  clip. Valo picks the offered ratio closest to the *first* image's shape
  (with `reference_image` too, not only frames). No image, or only an `https` one, falls back to
  16:9. A `ratio` you pass still wins.
- **Photographs of real human faces are refused.** Drawn characters, logos, products and scenery
  are fine — so animating someone's own character or mascot works well.
- Finished video URLs **expire after 24 hours**, so Valo downloads immediately rather than handing
  back a link that dies overnight.
- **`camera_fixed` no longer exists** and must not come back. Measured against the live API on every
  model and mode Valo offers, it is rejected with "must be empty" — text-to-video *and*
  image-to-video. An earlier fix gated it on "the request has an image", which was a reasonable read
  of a text-to-video error message and still wrong. One error message is not the shape of the
  constraint.

**You can choose every video setting yourself, for one clip**, without changing the saved defaults:

| Setting | `generate_video` option | Values |
| - | - | - |
| Model | `model` | `seedance-2.0-mini`, `seedance-2.0`, `seedance-2.5` |
| Shape | `ratio` | the ratios above, or `match-picture` |
| Quality | `resolution` | `480p`, `720p`, `1080p` |
| Length | `duration_seconds` | 4 to 30 |
| Sound | `generate_audio` | `true` or `false` |

Leave an option out to use the default from **Settings → Video**. The result names the model that was
used. There is no tool for changing the saved defaults: if they want every video square from now on,
the person changes that in **Settings → Video**; `settings_control` can open the page for them.

## Reading the failure

**The filename tells you which clips were real.** A stub is written as
`placeholder-<stamp>-…​.mp4` and a paid clip as `seedance-<stamp>-…​.mp4`, in the same folder.
The chat message saying "PLACEHOLDER" can scroll away while the file does not — when someone
says "I added my key and it still makes fake videos", the folder
listing answers it in one look, and shows the moment real generation started.

| What the user sees | What it actually is | Gate |
| - | - | - |
| Colour bars, "placeholder" | No key **under that exact name** | 2 |
| `404 ModelNotOpen` | Key is fine; model not switched on | 3 |
| "Requirements not met" while holding credit | Needs an AI Savings Plan, not balance | 4 |
| `404 InvalidEndpointOrModel.NotFound` | The model **id** is retired, not inactive. Activation cannot help — pick another model | — |
| `output ratio follows the first-frame image` | A ratio was sent alongside a frame image | — |
| Nothing for two to three minutes | Normal | — |

**The two 404s are different diagnoses wearing the same number.** `ModelNotOpen` means the model
exists and the account has not switched it on — send them to gate 3. `InvalidEndpointOrModel.NotFound`
means the id is dead, and no amount of activating will fix it. BytePlus retires model snapshots on
its own schedule and the activation console keeps listing retired rows, so a user can activate
something that will never serve a request. Check the id before sending anyone to the console.

Valo tells them apart for you now: it reads the error **code**, names the model that failed, and
sends someone to the console only for `ModelNotOpen`. A retired id gets "pick a different model in
Settings → Video" instead; for one clip, passing another `model` works too. Read the hint before overriding it with your own advice.

Valo logs every phase under the `[Seedance]` tag — entry with the cost estimate, stub path, queue
wait, submission, task acceptance, status changes, download. If a generation is behaving strangely,
that tag says which phase it reached.

## Playback

Call `show_preview` with the generated MP4's absolute path to open Valo's built-in player
in the right panel, with native playback controls and Save MP4. This is the default review
route; no HTML file is needed. Use an HTML review only when custom presentation or controls
are useful, such as buttons to replay particular joins.

Report the tool's actual outcome. A decoded frame confirms the video loaded for that
opening; it does not establish playback or sound. The person watches and listens before
approving the result. See [workspace.md](workspace.md) for supported media paths and
preview behavior.
