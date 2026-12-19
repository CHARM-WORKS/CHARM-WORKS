# Streamer Mode

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/streamer-mode?ref=gh)

Open **Settings → Protection → Privacy**.

Before sharing your screen, check that the Streamer Mode strip or pill is active and masking is running. You can enable it manually before the share.

**Turn on when streaming software is running** defaults on for Windows and macOS. A local check runs about every 15 seconds for OBS Studio and Streamlabs Desktop on both platforms, plus XSplit on Windows. For a Zoom, Teams or Meet screen share, turn masking on manually. Opening a supported streaming app can enable redaction before going live. Turning streamer mode on manually or automatically opens a strip above chat. **Pause 30s** briefly suspends masking. **Resume now** ends a pause early. Early resume and timer expiry preserve automatic ownership while the recorder stays open. If a check finds all recorders closed during a pause, automatic ownership ends. The original pause deadline still holds if another recorder starts.

**Your custom words** opens the word editor. **Minimize** leaves a pill beside Schedule, or in chat when Workspace is hidden. Click it to reopen the strip. A paused pill shows the time remaining.

**Turn off** ends masking and cancels any pause. With no streaming app running, the next detected start may turn masking on again. During a detected session, it stays off until a check finds every supported app closed. After relaunch, the first successful check rearms detection if all previously observed app instances have been replaced. Switching off automatic detection stops the checks. Closing the apps restores the previous mode only when detection enabled it.

Streamer mode redacts 85 sensitive patterns on screen while the assistant still receives the underlying text. **Custom words** shows the saved word count. With Streamer mode off, opening it explains how to enable editing. To hide a project name, enable Streamer mode and add the name under **Custom words**. See [Projects](workspace.md#projects).
