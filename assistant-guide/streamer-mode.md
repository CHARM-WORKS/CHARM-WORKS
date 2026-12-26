# Streamer Mode

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/streamer-mode?ref=gh)

Streamer Mode hides secrets on screen. **Also asked for as:** hide secrets, screen redaction, blur or mask
passwords, API keys and emails, privacy while screen sharing.

Not [Valo Streamer](prompter.md), a live transcript with YouTube chat and AI viewers.

Open **Settings → Protection → Privacy**.

Before sharing your screen, check that the Streamer Mode strip is showing and masking is running. You can enable it manually before the share.

**Turn on when streaming software is running** defaults on. A local check runs about every 15 seconds for OBS Studio and Streamlabs Desktop on Windows and macOS, plus XSplit on Windows. On Linux it checks for OBS Studio. For a Zoom, Teams or Meet screen share, turn masking on manually. Opening a supported streaming app can enable redaction before going live. Turning streamer mode on manually or automatically opens a strip above chat. It reads **Hiding secrets** while masking runs; hover that label for what it hides. **Pause 30s** briefly suspends masking. **Resume now** takes its place and ends a pause early; the countdown shows beside **Keep off**. **Streamer** at the right end opens Valo Streamer (see [prompter](prompter.md)). Early resume and timer expiry preserve automatic ownership while the recorder stays open. If a check finds all recorders closed during a pause, automatic ownership ends. The original pause deadline still holds if another recorder starts.

**Custom words** opens the word editor.

To turn masking off from the strip, click **Pause 30s**, then **Keep off**, which cancels the countdown. With no streaming app running, the next detected start may turn masking on again. During a detected session, it stays off until a check finds every supported app closed. After relaunch, the first successful check rearms detection if all previously observed app instances have been replaced. Switching off automatic detection stops the checks. Closing the apps restores the previous mode only when detection enabled it.

Streamer mode redacts 85 sensitive patterns on screen while the assistant still receives the underlying text. It covers text shown inside Valo, not other apps, pictures or Valo Streamer's words and chat. A password is recognised by its format or a label such as `password:`. A plain word used as a password isn't, so add it under **Custom words**. **Custom words** shows the saved word count. With Streamer mode off, opening it explains how to enable editing. To hide a project name, enable Streamer mode and add the name under **Custom words**. See [Projects](workspace.md#projects).
