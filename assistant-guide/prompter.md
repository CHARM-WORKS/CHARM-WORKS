# Valo Streamer

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/prompter?ref=gh)

A teleprompter-style window for streamers. It shows a live transcript of what they say, the real YouTube
chat, and AI viewers who chat along. It doesn't scroll a prepared script. Called Valo Prompter until
Dec 25, 2026; its data folder keeps that name.

**Everyone has it after 2.5.1**, on Windows, Mac and Linux. If **Valo Streamer** isn't in the **View** menu, they
need to update Valo.

**Also asked for as:** Prompter, teleprompter, live transcript, captions while streaming, stream chat, YouTube
live chat, AI viewers, AI audience, fake chat.

**Not Streamer Mode.** The names are easy to mix up:

| They want to | It's |
| - | - |
| See their words live, read YouTube chat or have AI viewers | Valo Streamer, this page |
| Hide passwords, keys, emails or names on screen | [Streamer Mode](streamer-mode.md), which everyone has |

If "streamer" alone could mean either, ask which.

## Open, listen and close

- **Open:** **Streamer** at the right end of the Streamer Mode strip, or **View → Valo Streamer**. If it's
  already open, both bring the words window forward. The strip shows only while Streamer Mode is on or
  paused; the menu item is always there. Opening it doesn't start the microphone.
- **Listen** starts transcribing. **Pause** catches the last words, then closes the microphone. The clock
  counts from the first **Listen** and keeps running while paused.
- **End**, or closing the words window, saves and ends the session. It doesn't ask first. Opening it again
  starts a new session.

**The words** have their own window. **The chat** sits on Valo's right edge, with **Pop out chat** and
**Dock chat** to move it to its own window and back. Closing the chat's own window docks it; the session keeps
running. Both follow Valo's theme.

## What it hears

Choose **Mic**, **Mic + desktop** or **Desktop only** beside the waveform. Pause to change it. Desktop picks up
every app on the default sound output. On a Mac it needs macOS permission first. Mic and desktop words are labelled separately. It starts on **Mic**
each time.

Transcription is English only and runs on this computer. It uses Valo's English voice model: in Valo,
**Settings → Voice**, choose English under **Spoken language** and click **Install**. Then reopen Valo Streamer.

## AI viewers

They need a Claude sign-in in Valo (a Claude plan) and use that plan. An API key isn't enough. Only Claude
works for now: Codex and GLM can't join.

- **On or off:** the **AI viewers** switch in either window. Off stops their plan use; transcription and
  YouTube chat keep running. Pause isn't the same: a new YouTube message can still get a reply while paused.
- **They join on Listen.** They read text only and can't hear or see the stream. They may stay silent.
- **They chat only here.** They never post to YouTube.
- **Prompt**, in Streamer's settings under **General**, is what every AI viewer reads first. **Restore default**
  undoes changes.

The **Viewers** page has one of two versions:

| It shows | How it works |
| - | - |
| Named viewers such as `quietfern` | Claude plays them all. Add, describe, switch or remove up to 12. Names are one word. At least one must stay in. Talking to "chat" or asking a question invites replies. **Bring back the original viewers** replaces the list with the original eight |
| Claude, Codex and GLM | Imported setups. Only Claude can be switched on. Select a name to add its own prompt. Saying "Claude" invites a reply. **Slow mode**, above the chat, makes it wait two minutes after posting unless named |

## Settings

The gear in the words window. **General** also has:

- **Chat text:** size and weight.
- **YouTube chat:** shows or hides it once connected.
- **Laugh detection:** marks possible laughs in the saved session, from the microphone only. Clear laughs also
  give AI viewers a hint. On by default.
- **Desktop celebrations:** shows each new YouTube comment over the main monitor, including full-screen
  windows, for 20 seconds, or 10 with more waiting. **Next** or **Clear** dismisses it. Comments aren't
  moderated. On by default. **Preview on desktop** tries it. Off keeps comments in the chat, where **Read**
  dismisses them.
- **Storage:** where sessions are saved.

**Laugh review** rates clips prepared by hand. It's empty for most people, and Valo Streamer doesn't make clips.

## Saved sessions

Everything is saved as it happens in `Valo Prompter/sessions`, inside Valo's data folder. Each session has a
readable `.txt` with times for editing and a `.jsonl` with the same records, both named for when Valo Streamer
opened. They hold the words, the chat and possible laughs. No audio is saved. A session with nothing in it
leaves no file.

These are private. Read them only when the person asks.

## Privacy

- **Sound** stays on this computer and isn't saved.
- **While AI viewers are on, Claude gets** the transcribed words (desktop too, if chosen), YouTube messages with
  their authors' names, and the prompts and viewer descriptions. The viewers have no tools and can't reach files,
  projects or passwords.
- **Email addresses** written in chat show as `[email hidden]`, and are saved and sent to Claude that way.
  Ones spoken aloud stay in the transcript. Nothing else is hidden: Streamer Mode doesn't cover these windows.
- **YouTube** access is read-only. The sign-in stays in Valo's Passwords.

## Connect YouTube chat

The person brings their own Google app, once. Valo Streamer can't post, upload or delete.

1. In [Google Cloud Console](https://console.cloud.google.com/), they create a project and enable
   **YouTube Data API v3**.
2. They set up the OAuth consent screen. While the app is in testing, they add their own Google account
   as a test user.
3. They create an OAuth client of type **Desktop app** and download its JSON.
4. Open a **Save a password** card with `keyguard_prompt_add_secret`, with `service_name` set to
   `youtube-oauth-client`. They paste the contents of that JSON, then delete the downloaded file. Never read
   the file yourself.
5. Run `keyguard_oauth_reauth` with exactly these values:
   - `client_service`: `youtube-oauth-client`
   - `store_as`: `teleprompter-youtube-readonly`
   - `scopes`: `["https://www.googleapis.com/auth/youtube.readonly"]`
6. Their browser opens. They choose the channel they stream from and allow access.

A first connection is noticed within a minute. **YouTube: not live yet** then means it's connected and waiting
for the stream.

## When something goes wrong

| What they see | What to do |
| - | - |
| **YouTube access has expired** | Repeat steps 5 and 6 with exactly that scope; a sign-in with any other scope shows this too. Then switch **YouTube chat** off and on, or wait up to five minutes. Google ends the sign-in of an app in testing after seven days; publishing the app in the console prevents that |
| **Valo's passwords are locked** | They unlock Passwords. Chat joins within a minute |
| **YouTube chat reached its daily limit** | Wait until the time shown. Google gives each app 10,000 points a day, shared by everything using that app |
| **YouTube live · slower updates** | Nothing to fix. It's saving the daily limit, so messages arrive later |
| **Couldn't load YouTube chat** | It retries by itself. If it stays, check that YouTube Data API v3 is enabled |
| **The voice model isn't on this computer** | Install the English voice model, then reopen Valo Streamer |
| **Valo Streamer can't hear your microphone** | Check that it's connected and that the computer lets Valo use it (on a Mac: macOS **System Settings**, then **Privacy & Security**, then **Microphone**) |
| **Could not hear desktop audio** | On Windows, check the output device. On a Mac, allow Valo under macOS **System Settings**, then **Privacy & Security**, then **Screen & System Audio Recording**, in the **System Audio Recording Only** list, and reopen Valo. Or choose **Mic** |
| **Transcription stopped** | Press **Try again** |
| **Transcript isn't saving** | Check disk space and that the data folder is reachable. Keep it open: unsaved words are retried with the next ones |
| **Sign in to Claude in Valo** | They sign in, then press **Listen** |
| **Claude says the plan's limit is used up for now**, or **Claude unavailable** | Check the Claude plan's usage and sign-in. Transcription and YouTube chat keep working without AI viewers |

For anything else, `Valo Prompter/logs/main.log` in the data folder has errors.

## Restarting Valo

Valo refuses to restart or install an update while Valo Streamer is listening, while the YouTube stream is
live (even when paused, because viewers still see its chat), or while words aren't saved. Don't work around it:
wait, or ask the person to pause and end the stream, or press **End**.

Otherwise a restart saves and closes it. The person opens it again afterwards, which starts a new session.
