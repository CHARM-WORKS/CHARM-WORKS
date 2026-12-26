# Live Preview

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/live-preview?ref=gh)

The preview opens automatically when the assistant writes or reads a previewable file (`.tsx`, `.jsx`, `.html`, `.htm`, and Markdown). The user sees the rendered output live in the right panel as the assistant streams — no clicking required. Two exceptions: a partial read (one with an offset or line limit) never triggers the preview, and Markdown won't auto-render if the user has set files to open as source.

The preview persists between turns. When the assistant finishes responding, the last rendered
preview stays available. Without minis, **◀ Code** (or **Edit** / **Source** for Markdown)
leaves preview mode; **Map** goes straight to the map. A different previewable selection can
replace an automatic preview; an explicit `show_preview` request pins its content until dismissed.
The assistant dismisses it with `set_panel_view`: `code` returns to mini chats, the open file or
activity, `map` goes to the map — the same as **◀ Code** and **Map**. That tool sets the view and
opens the panel; asking for the view already showing never closes it.

A mini under the focused parent can call `show_preview` to display a file in the parent workspace. Calls from other chats leave the visible workspace alone.

With mini chats open, the same panel's slider is labelled **Agents** and **Preview**. Click
**Agents** to return to the minis and **Preview** to see their output again; these switches keep
both views mounted. Valo remembers where the person left the slider: a preview you show after
they moved to **Agents** or **Code** loads behind that view and does not pull them away. Tell
them to click **Preview**, the file's link or its **Used show preview** row to see it.
Without minis, the slider's left side is **Code**. A linked parent's
**Progress** checklist stays beside both sides of this switch. If it was closed with **×**,
the orange **Progress** button beside the slider brings it back.

While the right panel stays open in the single-chat layout, switching projects or chats retains
each project's chat preview and restores it on return. Leaving preview mode keeps it closed for that chat.
This retention is local to the mounted panel; it does not restore previews after restarting Valo.

For completed activities (after streaming), click any Read or Write activity block in the chat to view it in the right panel. The Preview toggle button appears in the header when the file is previewable.

Clicking a successful **Used show preview** row reopens that file in the right panel the same
way a Pages pick does — rendered when it can be, an image as an image, plain source in the
viewer. It reads the file as it is now, not as it was when the tool ran. A file that has since
been moved or deleted shows a short "could not be opened" notice instead. A failed show\_preview
row still opens its technical details, which say why nothing appeared.

Clicking that row, a page, or a local MP4 or Markdown link in chat brings the file to the front.
It opens the panel, returns to Workspace, leaves Sketch, and moves the slider off **Agents**,
**Code** or **Map**, even when the same file is already loaded there. A picture or plain source
opened this way closes a rendered preview that would cover it.

The `show_preview` result also says where the file is. **At the front** means nothing in the
right panel covers it. **Out of sight** means it is ready behind the mini chats, code, the map or
another preview: say so, and tell the person to click the **Used show preview** row. If Valo
**couldn't tell**, don't say it's visible. This covers the panel only, not a minimised window.

For an HTML page, `show_preview` says what Valo knows. **Basic visibility checks passed** means the
page has a size, its body isn't empty and no displayed canvas has zero width or height. It doesn't
mean the page looks right. **May be invisible** names what the check found; other parts may be fine.
**Visibility is unknown** means the page never answered, often because its own security policy
blocks the check. In the last two cases, ask the person what they see before saying it's visible.

An explicit `show_preview` request for a non-empty `.md` or `.markdown` file opens the
formatted document even when ordinary files default to source. In a writable Markdown
file preview, **Edit** in the panel header opens the existing text editor; Ctrl+S
(Cmd+S on macOS) saves. This edits Markdown source, not words on the formatted page.
Pictures the document names relative to itself (`pictures/a.webp`) show when they are PNG, JPEG,
GIF or WebP files in a folder Valo may read. Otherwise the page says the picture could not be shown.
Read-only documents have **Source** instead. HTML previews have **Code** to reach the
source editor and no **Edit text** control.

In JSX/TSX previews, choose **Edit text**, then click supported text once to start typing.
**Save** and **Cancel** appear right beside the words being edited — those two buttons are
Valo's own controls, not part of the page. Save updates the source file; no assistant turn is
needed. Button labels next to an icon ("Download Valo") are editable. Text from variables,
shared component instances, and HTML text editing are not supported yet.
If the file changes while you edit, the save is refused and a small panel keeps the draft copyable.
Closing and reopening Preview in the same app window offers unsaved text for recovery;
this recovery does not survive restarting Valo. The existing Code/Preview slider still works.
The mode button reads **Done** while editing is on; press it to return to ordinary page
interaction. Links in a previewed page never navigate the preview away.

### Pages

The top of the **Folders** panel lists the project's website pages by name — Home, Pricing,
About — instead of their code paths. Clicking one opens it straight into Preview, ready for
**Edit text**. The list fills itself: Valo finds the pages, and a page the assistant adds
appears on its own. Hovering a page shows its web address. Clicking the **Pages** heading
folds the list away, and Valo remembers that. Projects without pages show no Pages section.

Today it recognises Next.js sites that use the `app` folder (`app/` or `src/app/`, with a
root `layout`). It lists `.tsx`/`.jsx` pages only, and leaves out pages Preview cannot draw on
its own: pages that need a value in the address (a single blog post, `blog/[slug]`) and
server-only `async` pages. Sample and test apps (`examples/`, `fixtures/`, `test/`…) are not
listed. A site built another way, or a plain `.html` page, still opens from the file tree below.

A listed page can still fail to draw — for example, one that reads files from disk while
rendering. Preview then closes and the page's code appears instead. If someone asks why they
are looking at code after clicking a page, that is what happened; the page itself is fine
and will work on the real website.

Works with: React components, plain HTML, Tailwind CSS, and popular npm packages (Recharts, Lucide icons, Framer Motion, etc.).

Clicking a local MP4 link in chat opens the right-panel player. Right-click the link
and choose **Open in Default App** to use the system player instead.

`show_preview` accepts a local MP4's absolute path directly and opens Valo's built-in
player with native video controls and Save MP4 in the right panel. The video may remain
outside the project, such as in Film's folder (Settings -> Video -> Film, by default inside the
Valo data folder); existing
media-access checks still apply and the tool reports a refusal. Use that direct path when delivering a
video for review, unless the person requests another method. No HTML file is needed.
Other video formats remain unsupported. The player uses the same isolated origin,
file-access checks and byte-range streaming as HTML review media.

Plain HTML previews can play local MP4s with native `<video controls>` and save them through
`<a download>` links. Use relative media/poster/link URLs (including relative paths to an
allowed folder outside the project), not `file:///`: the isolated preview cannot load that
scheme. Valo serves MP4s through its checked preview route with byte ranges for seeking.
The HTML frame permits downloads; it still cannot open popups or navigate the app itself.
For a direct MP4, `show_preview` waits until a frame from that preview request has decoded;
document load alone cannot confirm it. A timeout reports uncertainty and a media error
reports failure. A decoded frame or rendered HTML page does not confirm playback—check duration,
playback, sound, seeking, and saving in the actual app.
