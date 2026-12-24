# Updates & Downloads

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/updates?ref=gh)

> For the assistant: read this when a user says the auto-updater failed, they can't update, or they need a direct download link. Fetch the latest version, then hand them the URL for their platform. Give raw URLs — many users aren't logged in on their default browser, so markdown links can go nowhere they can see.

Check the **Account → Updates → Automatic updates** switch before diagnosing an update failure.

## Update behavior

Valo looks for a new release about 45 seconds after opening, then every 5 minutes while it runs
(2.0.26 and earlier: once an hour). **Account → Updates → Check for updates** looks right away.
A failed download is retried by the hourly check, or at once with **Update**.

One switch, on by default (owner, 2026-10-11: "auto updates on or off, that's it"):

- **On:** download in the background and install during a normal quit once the download has
  finished, on Windows and macOS alike. Valo stays closed until the user opens it again. It
  never initiates an idle-time restart or quits an active chat to apply an update.
- **Off:** keep checking for releases, but wait for **Update** in Settings or the corner
  notification before downloading. After verification, **Install and restart** in Settings or
  the notification applies it (**Restart Now** and **Restart** in 2.0.26 and earlier).
  Normal quit does not install.

Builds before this change had a hidden third default: Windows downloaded but installed only on
**Restart**, which left users versions behind. Loading settings moves that value to On; only an
explicit Off (stored as `notify`) stays off. A Windows user still on an older build with that
default needs one **Restart** click (or a fresh download from below) to reach the new behavior.

**Later** snoozes an available, downloading, or ready notification for 24 hours, for that version
only; subsequent progress or a download failure does not bring the notification back.
Account → Updates still shows the available update during the snooze. The toast and
Settings both offer release notes before downloading. The notes cover published entries
from the installed version (exclusive) through the offered version (inclusive).
**Check for updates** clears the snooze. Restart remains available once a verified download
is ready in either mode. Switching updates off does not discard an already started download;
it prevents future automatic downloads and installation on quit.

Installing on quit needs a completed download, acknowledged draft saves, and a successful normal shutdown.

**Installing when Valo is opened (Windows, versions after 2.0.26):** if an update is already downloaded and
verified when Valo starts, for example after a force-close, a crash or **Later**, Valo installs it first,
showing the small update window below, then opens. It works offline. An update that still has to be
downloaded never delays opening. Each version gets one automatic try; if it fails, Valo opens as usual and
**Install and restart** or a normal quit can still install it. Valo opens normally, without installing, when:
automatic updates are off; Valo is installed for all users of the PC (those copies keep **Install and
restart** and install on quit); it was opened by a restart or with a file or option; the download is
damaged or over 14 days old; or less than 3 GB is free.

**Windows:** In-app updates require a registered installation matching the running copy.
Local swap builds check for releases on the usual schedule, like any other copy. An unpacked release or an installation
with two registrations pointing to different folders still gets update notices,
but Valo does not fetch setup or install on quit. **Download for Windows** in the notice or
Account → Updates opens getvalo.dev/download. Close Valo before running the downloaded installer.
That installs Valo, not an in-place update of an unpacked folder. Matching duplicate registrations
are fine. If they open Valo and see “Valo is finishing an update. It will be ready in a moment.” (a Windows popup, not a Valo window), ask them to open it again
in a moment. Quit-time setup does not reopen Valo. **Install and restart** requests a relaunch.

**The window during Install and restart (Windows, setup versions after 2.0.26):** Valo closes, and after a
moment a small **Valo Update** window with the creature appears: "Updating Valo". The setup
being installed shows it, so an older Valo updating to such a version gets it too. It closes by itself once
Valo's window is on screen. Its X closes only that window; the update carries on. There is no
percentage, because silent setup reports none. An update installed on quit shows it only when it stopped, to say why.

| It says | What is true |
| - | - |
| Updating Valo | Setup is running. |
| Still updating Valo | Over 3 minutes. Windows may be waiting for permission. |
| Valo is still updating | Over 15 minutes and setup is still running. Don't suggest restarting the PC or running another installer yet. |
| Update installed | Setup finished; Valo is starting. |
| Valo is taking longer to appear | Valo is running but has shown no window for 3 minutes. |
| Valo hasn't opened yet | Installed, but no Valo is running. **Open Valo** starts it. |
| Update didn't install | Setup ended without installing. The previous Valo normally reopens by itself within about 30 seconds; **Open Valo** appears if it hasn't. |
| Update didn't install, with a reason | Newer setups say why and stay open until closed: Valo was still in use (close Valo and its terminals), not enough free space (free about 2 GB), or a file that isn't part of Valo in its program folder (**Show the file**, move it elsewhere). Then try again. The current version still works. |
| Valo needs to be reinstalled | Setup ended and Valo's program file is missing. Chats are not stored there. |

Opening Valo by hand meanwhile brings that window forward. Without it, Windows shows the
"finishing an update" popup above. If neither window nor popup appears, the update itself is
unaffected: the window is decoration, and Valo still reopens.

**Linux** cannot update in-app. Valo checks on the same schedule (and on **Check for updates**) and shows a
notice naming the new version and getvalo.dev/download; the user installs the new package
over the old one. Use the download guidance below when needed.

## Restart and quit while work is running

Person-triggered Restart (buttons, Settings, update installation and `/restart`) and normal close/quit check all
chats, including minis and other projects, before stopping work. The warning lists each
project/chat and its work kinds: replies, Terminal commands, background shells, monitors,
still-running provider commands, agents known to main and voice messages in progress. It never includes commands or
agent prompts. A sleeping assistant can still own a live Terminal command; an idle shell
or a future schedule alone does not count.

The in-app question offers **Keep Working** and **Restart Anyway** / **Close Anyway**,
with Keep Working focused. A hidden, minimized or loading window uses the native dialog.
Another open confirmation also uses native; if the renderer stops answering, main falls
back after five seconds. That deadline watches the renderer, not the person's reading time.
Normal quit asks before provider shutdown; restart asks before draft settlement or build staging.

A queued `restart_app` receipt names a fallback wake-up for the calling chat about one minute after reopening.
If another reminder is due in that first minute, it runs with its own prompt and Valo drops the fallback.
Leave later schedules in place. They keep their usual timing.

`restart_app` never waits for a click. Its first call queues nothing when other live work
exists and returns the project/chat names and work kinds. A repeat from the same project/chat
within 60 seconds confirms interruption of the work just listed. New work requires another
warning. The calling assistant's own turn is excluded from that list because the existing queue
waits for that turn to finish; its background work still counts. An accepted call returns the
existing **queued** receipt, not proof of a successful restart. End the response then. If new
work appears during the turn drain, admission refuses and Valo stays open.

Active voice is a hard restart refusal: starting, recording, transcription and cleanup in
any window block `restart_app`, person-triggered Restart and update installation. Repeating
the request cannot override it. Finish the voice message, then retry. Ordinary Quit can still
proceed after confirmation; recognized speech is checkpointed separately from typed drafts
and interrupted speech returns to its chat draft on load. Raw audio and unrecognized speech
are not durably recovered. A forced crash can retain only completed checkpoint writes.

## Windows installation

The simplified Windows installer shows progress and opens Valo without asking for an
installation scope, program folder, or Finish click. New installs use Windows' per-user
program location; existing installs keep their location and scope. An older all-users
install can still need Windows administrator approval to update. The personal-data
folder choice belongs to Valo's first-run setup, not the installer. Older installers
may still show the previous questions; do not assume a downloaded release contains this
flow without checking its version against the release notes.

The installer's window is reduced to its own progress bar, with an animated Valo creature
above it. A details panel sits beneath the bar, open from the start (owner,
2026-11-05). A small chevron beside the bar folds the panel away and back; clicking the bar
does the same. A folded panel stays folded, including when Valo is slow to appear.

The panel lists, in order:

- the install folder;
- while files are going in, the name alone of the last file Windows reported. That is the
  app package (app-64.7z) being copied out, or a name in the unpacking or install folder; no
  label says which. It is the last name seen, not necessarily the file being handled at that
  moment;
- **Preparing files: N** (for example "Preparing files: 6,910"), a running count of
  distinct file names seen in the unpacking or install folder, each counted once. A name
  leaves the count once Windows has reported it removed from every folder it was seen in, so
  the count can go down, as during an update that replaces the old install folder;
- each finished step, such as "Unpacked Valo" and "Installed Valo".

The count is not a target or a total, and there is no "N of M": the installer knows neither
how many files the package holds nor which writes finished. A number seen is not proof a
file was completely written; only the named steps say what finished. If file monitoring
reports an error, the count simply stays at what was seen (the installer log records the
loss; the panel no longer says so, owner 2026-12-21). Before the first file appears, only the
folder shows.

The panel's headline names the step with a count (from builds after 2026-12-21): **Step N of
3** (Unpacking Valo, Installing Valo, Opening Valo). Setups up to 2.5.0 show **of 4** on an update,
with "Removing old version" first. Setup's brief preparation counts as Unpacking, and
adding shortcuts and registering Valo counts as Installing. Unpacking and Installing
are recognised from the files Windows reports, so the headline moves on when those files
appear and never goes back. Node and Git ship inside Valo's package, so they are unpacked and
installed in those same steps, not as separate ones. The creature changes mood with the step.

**X while installing** (from builds after 2026-12-21): on a new install it asks **Stop
installing Valo?** with **Keep installing** (the default; Esc and Enter choose it) and
**Stop**. Stop shows "Stopping…"; setup finishes the step it is in (unpacking can take a
while), removes the program folder, shortcuts, registry and uninstall entries it created and
its own setup logs, and closes. Anything that existed before, including Valo's data folder,
is left alone. On an update, or when an interrupted update left a `Valo.update` folder beside the
program folder, X instead explains that setup needs to finish. Once Valo is
opening, X just closes the installer window. Earlier builds greyed X out while files were
going in, and Windows could play its error sound when it was clicked.
**Waiting for Valo…** means no qualifying main window has been observed; it
does not prove the app is still starting. Closing that waiting display does not stop Valo.

If the installation itself stops with an error, the ordinary installer window returns with
Windows' **Installation Aborted** header (in the installer's language) and a single enabled
**Close**, which is also the
default button. Enter and Esc choose it too; Tab and Shift+Tab only move focus. A greyed
**< Back** can remain beside it; it does nothing and needs no action. That Close and the
standard installer wording follow the language the installer picked from Windows. Valo's
own installer wording ("Installing Valo", "Valo is taking longer to appear", the creature,
and its Close while waiting) is English in every language.
Clicking the installer again while one is already open brings the open one forward rather
than starting a second.

An installer that closes by itself within about a second of being clicked, before any
progress shows, may have crashed. Windows logs that as an application error for the setup
exe in `System.dll`. One cause was found and fixed on 2026-11-05: on a new per-user install,
the installer read past the end of the Windows per-user Programs folder name. Released
installers through 1.3.5 do not have the fix (unreleased test builds can carry the same
version number). Assume a later release has it only when its release notes say so.
The owner confirmed one first-click install of a fixed test build. That does not prove every
earlier crash had this cause, so don't promise a fix to a user whose current installer still
closes this way; collect the Windows error details instead.
An all-users uninstall keeps personal data and does not offer a profile-deletion choice.
The per-user uninstaller retains its explicit data-removal question; silent removal
defaults to keeping data. Do not infer these changes are in an older downloaded installer.

## Find the latest version

There is one current manifest per platform. On Mac, ask the macOS version before offering an installer. Fetch the one that matches the user's machine — the `version:` field holds the latest version number:

- **Windows:** `https://updates.getvalo.dev/latest.yml`
- **Mac (Apple Silicon):** `https://updates.getvalo.dev/compatible-mac.yml`
- **Mac (Intel):** `https://updates.getvalo.dev/compatible-x64-mac.yml`
- **Linux:** `https://updates.getvalo.dev/latest-linux.yml`. If the feed is missing, check the live download page before concluding a package is unavailable.

Before the compatibility bridge is published, the new Mac manifests may return 404; use
`https://updates.getvalo.dev/latest-mac.yml` or `https://updates.getvalo.dev/x64-mac.yml`
respectively. Those legacy feeds remain on the last compatible Electron 42 bridge after the move.
For macOS below 13, use that legacy feed and explain that newer Valo versions need macOS 13 or
newer. Do not recommend manually installing the incompatible newer build. `minimumSystemVersion`
is the Darwin kernel version (22.0.0 means macOS 13), not the macOS version number.

Windows and Mac release independently. Using the Windows manifest for a Mac can produce a download URL for a version that does not exist.

If the domain is unreachable, swap the base for the fallback CDN: `https://pub-75bef32bca624ea08d19c8267b3a4642.r2.dev/`

## Download URLs

Replace `{version}` with the number from the user's platform manifest. A search result
can show an older release. Check the current filename at `https://getvalo.dev/download`.
For a legacy release, check the file on the CDN directly. On Mac, use Apple menu →
About This Mac to identify the chip or processor. Both Linux packages require x86\_64.
Offer the AppImage only when the file is available.

- **Mac (Apple Silicon):** `https://updates.getvalo.dev/Valo-{version}-arm64.dmg`
- **Mac (Intel):** `https://updates.getvalo.dev/Valo-{version}-x64.dmg`
- **Windows:** `https://updates.getvalo.dev/Valo-Setup-{version}.exe`
- **Linux, Debian/Ubuntu:** `https://updates.getvalo.dev/valo_{version}_amd64.deb` (install with `sudo apt install ./<file>`)
- **Linux, Fedora and other distributions:** `https://updates.getvalo.dev/Valo-{version}.AppImage` (mark it executable, then run it). Valo ships no `.rpm`.

If the main domain is blocked (including by ISP DNS filters), use the same fallback CDN above.

So a blocked Windows user gets `https://pub-75bef32bca624ea08d19c8267b3a4642.r2.dev/Valo-Setup-{version}.exe`.

## Verify a download

At `https://getvalo.dev/download`, choose the platform and, where needed, the chip or package.
The buttons point to installers on `updates.getvalo.dev`. Open **Installation help → Verify download**
and use the command for that exact file. Compare all 128 hexadecimal digits of the
SHA-512 checksum. If they differ, tell the user to leave the file unopened.

The updater feeds use Base64. On Mac the feed covers the updater ZIP, which has a different
checksum from the DMG. If the page has no checksum for the user's file and version, say so.
