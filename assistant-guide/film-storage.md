# Film tab and video storage

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/film-storage?ref=gh)

The one-line explainer is "Videos the assistant makes with the Film skill go here."

**Save videos to** shows the folder Film uses as its home (`<Film-root>`: `workspaces` with timed
transcripts, `scripts` the assistant saved, and the videos it made), with **Change...**, **Open** and, for a chosen folder, **Use default**.
The default is `<data folder>\Film`, the same place Film always used; someone who never opens
this page sees no change. Stored as `filmRoot` (`''` = default) in settings.

- **Nothing moves.** Videos already made stay in the old folder. **Earlier videos** lists those
  folders with **Open** when reachable. The page shows five initially; **Show all** reveals the
  rest. All earlier folders remain saved. Moving them is a separate, deliberate job; never imply
  Valo did it.
- **Outside the data folder means outside an encrypted workspace.** The page says so; repeat it
  when someone is setting up encryption to carry their data folder.
- **A missing chosen folder stops Film.** An unplugged drive gives Film's error "Film cannot find
  the folder it saves videos to..." and the page shows a warning. Film never falls back to the
  data folder. The fix is to plug the drive back in or choose another folder here.
- **An invalid saved choice also stops Film.** A nonempty relative or malformed `filmRoot`
  remains visible with the folder warning; it never means the default. Choose another folder or
  deliberately select **Use default**. Invalid choices are not exported as `VALO_FILM_ROOT`;
  a separate invalid-setting flag lets Film report the error without preventing chat startup.
- **Unreachable is not missing.** Checks run asynchronously with a two-second timeout. While
  waiting, the page says **Checking folder...**; a timeout or access error says **could not check**.
  **Not found** means the check established that an earlier folder is absent or not a directory.
  Check the drive or network connection and reopen the Film page to try again.
- **Open chats may keep the old folder.** Film learns the folder from `VALO_FILM_ROOT`, set when a
  chat's processes start. A chat already running can keep saving to the old folder until Valo
  restarts.
- Covers Film only. Seedance clips from `generate_video` still save to `<data folder>\generated-video`.
