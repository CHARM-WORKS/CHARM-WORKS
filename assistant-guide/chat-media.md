# Files, pictures and diagrams

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/chat-media?ref=gh)

## Local file links in messages

Click a local MP4 link in chat to open the player in the right panel. To use the
system video player instead, right-click the link and choose **Open in Default App**.
If Preview cannot read the MP4, Valo suggests that option rather than launching it automatically.

Clicking a local Markdown file in a chat opens it in Valo Preview. This includes
`.md` and `.markdown` links with a trailing line reference such as `./SKILL.md:11`.
Preview opens the document without jumping to the cited line. Right-click and choose
**Open in Default App** for the external editor or **Open Containing Folder** to reveal the file.
Other supported local files open in their default app. Native `file:///` links and absolute native paths are supported.
Plain relative links such as `docs/x.md`, `./x.md`, and `../x.md` resolve from
the chat's first project folder, including in mini chats. Use forward slashes
and omit URL queries and heading fragments from relative links.
`../` can point outside the project folder. Clicking and the right-click menu use
the same location. If the chat has no project folder or the target is missing, Valo explains
why it could not open the link. Network and device paths remain refused.
Ordinary local folders also open directly in the system file manager.

Programs and scripts are refused for safety, because opening them runs them and a
chat link can disguise one as a document. The denylist (`RUNNABLE_FILE_EXTENSIONS`
in `src/main/ipc/open-link-target.ts`) covers Windows programs, installers, script
hosts, shortcuts, `.reg`, `.chm`, interpreter scripts such as `.py`, macro-enabled
Office files, and macOS/Linux launchers and packages. The refusal says so plainly
and offers **Show in Folder**, which reveals the linked item in the system file
manager. An assistant that wants the person to see a `.py` or `.js` source file
should link a copy with a viewable extension or use `show_preview` instead.

External opening is direct both inside and outside registered project folders; there is no
question or picker to re-select the linked item. **Open Containing Folder** and
**Show in Folder** open the system file manager with the linked item selected where
the OS supports it. A local link ending in one slash or backslash opens that folder
directly in the file manager, with its contents visible.
Folder names can contain dots; Valo checks the filesystem kind
rather than treating the suffix as proof that it is a file. Names ending in
program or package extensions remain refused. Link validation
still rejects symbolic links, Windows junctions/reparse points, and files that
change during checking. Hard-linked files open normally: a hard link is a second
name for the same ordinary file, not a redirect (older Film videos in
`Film\YOUR VIDEOS` are hard links). (Data-folder migration keeps its own stricter
hard-link refusal.) A refused link logs its reason code, such as
`[ChatLink] Failed to open local path (LINK_COMPONENT)` or `(ENOENT)`. Direct file/folder opening shows an explanation for a
missing or inaccessible target or OS opening failure. Revealing an item checks
its containing folder; the OS does not report whether the reveal completed.

The local menu also offers **Copy Path** (a decoded native path). For paths other than
Markdown and MP4, the action is labeled **Open File or Folder**. Browser links retain
**Copy Link** and **Open in Browser**. Markdown outside Preview's permitted folders
opens in its default app after Valo repeats its local-file checks.

## Attachments

Drop files or screenshots straight into the chat. Paste from clipboard with Ctrl+V (Cmd+V or Ctrl+V on macOS). Or use **Attach file** in the `⋯` menu to browse. Images get auto-compressed to fit the active provider's limits — drop a 4K screenshot and it just works.

A drop goes to exactly one place: the chat under the cursor. That includes a mini chat in the right panel or one panel of a split view; the other open chats receive nothing. A drop on the file tree copies the file into that folder, and a drop on the left sidebar's folder list adds the folder to the project. A drop on any other part of the window (tab bar, header) goes to the focused chat. Dropping a folder onto a chat opens that folder as a project, or switches to it if it already is one; the folder is not attached.

### Attached videos

Valo does not watch videos (retired 2026-12-03). A video attaches, from the desktop or Telegram,
as a plain file: the assistant receives its path and a note asking it to tell the person it
cannot watch it, then offer three things: the person describes what happens, the assistant
looks at a few key moments as screenshots, or the person says what to do with the file. Video
attachments have no frame-rate or deduplication controls.

The note also offers Gemini, which can watch a short clip and describe it, speech included,
on its free plan. Tested 2026-12-03 with free Gemini Flash-Lite in a fresh mini chat: a 5-second
1440p clip shrunk from 17 MB to 0.37 MB (720p, `ffmpeg -vf scale=-2:720 -crf 30`), placed inside
the project folder and named with `@path`, was described accurately. These failed: the unshrunk
17 MB file (read interrupted, no error), a path outside the project ("Path not in workspace"),
and Gemini's own `.valo/providers/gemini/.gemini/tmp` folder ("ignored by configured ignore
patterns"). Copy the clip into a non-ignored project folder and remove the copy afterwards.

Gemini and Cursor carry folder context, text attachments and stopped-reply context into ACP
prompts. Images are sent only when the agent advertises image support; otherwise Send fails
visibly, including for a queued image message. Live Gemini/Cursor image acceptance is still
unmeasured; do not promise image support from the provider name alone.

## Pictures the assistant shows

`show_image` puts a picture straight into the chat, under the tool row that showed it: a
screenshot of Valo, a generated image, or a picture from a project. The person sees it without
opening anything. Clicking it opens it full size; a caption, if given, sits underneath.

- **Accepts:** PNG, JPEG, GIF and WebP, proven by the file's own bytes (not its name). SVG and
  other files are refused. Up to 32 MB and 8192 px per side.
- **Reads from:** the same places `show_preview` reads pictures from — open project folders, the
  Valo data folder (screenshots included), temp, and Desktop, Downloads, Pictures and Documents.
  Codex's `CODEX_HOME/generated_images` output folder is also eligible; this does not admit
  the rest of its login/configuration home. Sources use bounded, same-handle reads.
  Never `~/.ssh`, `~/.gnupg` or `~/.claude`.
- **Keeps its own copy:** in the chat's chats folder under `.chat-images/`, named by content
  hash. The original may change or be deleted; the picture stays, after reload and when the
  project folder moves. Screenshot cleanup never touches these copies.
- **Live and after reload:** the row shows while it runs; the picture appears once the tool
  answers and its picture has been read and copied successfully. It is never folded into a group of tool calls or hidden by the "earlier items" limit
  on long turns. A helper agent's `show_image` row draws its picture inside the agent's list
  when that row carries the tool's answer (not yet confirmed in a real chat).
- **Streamer Mode:** the caption is redacted like other text. The picture's address holds only a
  content hash, so it never reveals a username or folder name. The picture itself is shown as
  is — if it contains private content, Streamer Mode cannot hide it.
- **"This picture is no longer on disk."** The copy was removed (for example the chats folder was
  cleaned by hand), or the chat was imported without its `.chat-images/` folder.

Click a chat picture to enlarge it. **Save picture** below it writes the displayed image file to the Desktop and shows its filename. **Sketch it** opens the picture in Sketch in the right panel, ready to draw on. A drawing already in Sketch is saved to the Desktop first, and Sketch names the file; if that save fails, the drawing stays and the picture is not opened. **Share to Valo Memes** opens it in a new post. All three use the picture the viewer holds: for a very large PNG or JPEG the person attached, that is the chat's smaller copy, not the file on disk. Generated pictures and image attachments share this viewer.

Prefer `show_image` over writing a local path into a Markdown image: it works from more places,
survives cleanup, and keeps paths out of the chat.

Native Codex `imageGeneration` completions also create these picture cards automatically,
using bounded inline image bytes or `savedPath`. Generation failure, an unavailable image, or
a failed copy produces an error row instead of claiming the picture was displayed. A file ID
alone is not image bytes and cannot be displayed. The owner confirmed native image display in
the restarted built app on 2026-11-17, without a manual `show_image` fallback. On 2026-11-18,
the owner confirmed that new picture remained visible after a subsequent restart.

## Diagrams

A ` ```mermaid ` block draws as a diagram once the reply finishes (while streaming it shows
as code). In the chat it is shrunk to the column width, so a wide one can be hard to read.
Clicking it (an expand icon appears on hover) opens it over the chat at full size:

- **Zoom:** scroll wheel (at the cursor), the − / + buttons, or the + / -
  keys. **Fit** (or 0) shows the whole diagram; drag to move around. Esc closes.
- **Save picture** in the toolbar beneath the diagram writes a PNG to the person's Desktop as `diagram-<date>-<time>.png`, at twice
  the diagram's size, with the chat's background and font; it never overwrites an older file.
  The viewer then names the file it wrote.

So there is no need to make a separate picture file just so a diagram can be enlarged or kept.

## Memes

With memes enabled in Settings → Appearance, assistants can use pictures to
summarize a situation or mark a decision. Valo matches picture descriptions
against its bundled library and also accepts known memegen template IDs such
as `ds` (the two-buttons picture). Run-together names such as `expandingbrain`
find the same template as `expanding-brain`. Rendering works locally without checking
memegen's template API.

The desktop app draws memes only from its bundled pictures, so it never loads a
web image from memegen's `custom` template or `?background=`. For those, and for
a template name it doesn't know, Valo picks a bundled meme that fits the captions
("then we COOK" gets Salt Bae). If nothing fits, it shows the captions as text.
Cosmetic options after the extension (`?width=`, `?font=`) are ignored and never
become caption text. Telegram sends the URL to memegen itself, so a custom
background does appear there.
Captions fit the available space; if that would make them too small to read,
Valo shows a text card instead. A failed image also keeps its captions visible.
