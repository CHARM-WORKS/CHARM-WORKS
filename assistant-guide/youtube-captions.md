# YouTube captions

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/youtube-captions?ref=gh)

When a person sends a YouTube video link from a cloud chat's composer, Valo adds a
short awareness reminder pointing here. The bubble displays **YouTube link · Captions
can be retrieved**. This means retrieval is available as a workflow, not that captions
have already been fetched. The assistant can offer retrieval or use it when the request
calls for the video's contents. Local chats and messages from other assistants or
schedules do not receive this composer hint. Slash invocations and goal-command turns
also skip it.

## Caption workflow

Use `yt-dlp` when available on the machine. Find it through the shell's command lookup;
Python user installations may put it in their Scripts/bin directory outside PATH.
Download caption tracks without downloading the video:

```text
yt-dlp --write-subs --write-auto-subs --sub-langs en --skip-download --sub-format json3 -o "<project caption folder>/%(id)s" "<video URL>"
```

Choose the caption language appropriate to the request. JSON3 captions contain `events`;
each event has `tStartMs` and `segs`, whose `utf8` strings form the caption text. Keep
timestamps when the person needs references to particular moments.

If using `--print` for metadata in the same command, add `--no-simulate` so caption files
are actually written. No YouTube login or API key is normally needed for public captions.
Availability depends on the video and the machine's installed tools; an unavailable track
does not mean the assistant has read the video.
