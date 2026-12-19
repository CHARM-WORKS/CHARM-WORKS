# Dev Browser

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/browser?ref=gh)

Use Dev Browser for development, testing and browsing in a separate, visible Playwright session. Its Valo-managed profile keeps its own cookies, site storage and sign-ins across restarts. For work in a browser the person already uses, see [Screen Control](screen-control.md).

Load `/valo-browser` for its tools for browsing, inspection and interaction. Page snapshots identify controls for navigation, form filling and uploads. Screenshots, console messages and network inspection support visual checks and debugging. The browser can also save a page as a PDF.

Use `screenshot({ save: true })` for a uniquely named PNG in Valo Scratch. To keep a render in the project, pass `path` with a new absolute .png, .jpg or .jpeg filename in an existing folder. Both return a text confirmation with the full path, byte count and pixel dimensions. Add `fullPage: true` to capture the whole page. Omit both save options for an inline JPEG.

Valo can launch installed Chrome and, on Windows, fall back to Edge. A sign-in in the person's everyday browser does not sign the Dev Browser profile in.
