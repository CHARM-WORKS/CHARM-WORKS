# Live mode

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/live-mode?ref=gh)

The person talks, and Claude works on their computer with them: apps, windows, websites, files and settings. It suits quick back-and-forth, such as finding a setting, arranging windows, learning a program or drawing something. Heavy coding belongs in an ordinary chat.

**Live** is in beta. It is in Claude chats on Windows, one chat at a time. On a Mac or Linux, in mini chats, and with Codex or another provider there is no Live button. Live needs no Pro plan. The work uses the person's Claude plan like any chat.

## What to try

- "Open Paint and draw a house with me."
- "Find the setting that does this" while pointing at something.
- "Put my browser on the left and my notes on the right."
- "Show me how the Map works." Claude can use Valo itself.

The assistant can use most Windows apps the person can see. An app that shows no named buttons, such as Blender, is worked from pictures and shortcuts. Off Limits, Guards and tool permissions still apply. The controls are the same ones [Screen Control](screen-control.md) uses outside Live.

## Whose mouse is it?

Claude has a pen of its own but no second mouse. It works beside the person when the app allows it, and borrows their mouse or keyboard when it doesn't.

| Claude can work beside them | Claude needs their mouse or keyboard |
| - | - |
| Pressing many named buttons in the background | Typing and shortcuts, which bring the window forward |
| Clicking and drawing with its own pen, in apps that support it | Double-clicks, right-clicks and scrolling |
| Arranging windows | Apps that ignore the pen |

When it needs theirs, the person should let go for a moment. Claude waits up to 5 seconds for typing, clicking or scrolling to pause. If it doesn't, that step is refused and Claude can try again.

**Painting together** works in the Paint app from the Microsoft Store, in English. The person holds their mouse button and draws while Claude draws too. The tool selected in Paint must be Brush, Calligraphy brush, Airbrush, Oil brush, Crayon, Marker, Natural pencil or Watercolor brush. Each of Claude's strokes must stay on the canvas and under about 470 pixels long. In other apps, take turns: Claude's pen won't start while the person holds a mouse button. In some older apps, moving the mouse also stops its stroke.

**Using Valo itself** works too. See [Valo's own window](screen-control.md#valos-own-window).

## What Claude sees and hears

- **Words:** speech becomes text on this computer, in the [spoken language](settings-voice.md#voice) chosen in Settings. The text goes to Claude like a typed message.
- **Pictures:** Live isn't a video feed. If **Ask before AI uses this** is off for Screen Control, Claude gets a picture of the active window or monitor at the start and may get another when Valo is first minimized. After that it takes screenshots as it works, each with approval if asking is on. An Off Limits window on that monitor blocks the picture.
- **Pointing:** resting the mouse on something and saying "this" or "here", or wiggling the mouse over it, tells Claude the spot and the names of the app, window and control.

**Quiet is normal.** Claude is told to work without narrating and speak only when it matters. It may open Notepad for a longer answer. A spoken request is permission to act. Claude is told to ask once before deleting, buying or sending something, and a spoken yes answers that. Valo's own approval cards still need the person's click.

## Start and end Live

The button is the small mark at the top right of the resting mic in the message box, growing into **Live** under the pointer or keyboard focus. When Live starts, the button floats across the screen and becomes the floating microphone, where the person last left it. Only its outline, with the word **Live**, stays behind. When Live ends, the microphone floats back and becomes the button again. If the button is out of sight or on another monitor, or animation effects are off in Windows, the microphone appears and disappears in place. Claude hears the person as they talk, also between its actions and while Valo is minimized. The chat stays busy while it listens. After about eight quiet minutes the turn ends, but Live stays on and the next words start a new one.

**The first time**, Live asks before it starts, because it can see the person's screen: **Live can see your screen.** Press **Start** to agree. Valo remembers that and doesn't ask again. If the voice model isn't installed yet, pressing Live downloads it and the mic shows the progress. Press **Live** again when it's done. If the pill says there is no sound, check the microphone and Windows' microphone privacy setting, then click the microphone in the pill.

**Live uses the chat as it is.** It doesn't change **Starting context**, thinking or the draft. For a snappier session, the person can open a new chat, pick **Fresh** and **Low** thinking, then press Live. If they pick one of the two just as Live starts, Live waits up to 1.5 seconds for it to be saved. Once a chat has been used, the button's tooltip reads **Computer control. Best in a new chat.**

## The floating pill

A small floating pill stays on top of other apps: a microphone, a word and a tiny waveform. **Listening** means the microphone is on and the assistant is waiting for the person. **Working** means the assistant is busy. It can still hear them while the microphone is on. A crossed-out microphone means they're muted, even when the word says Working. The waveform moves only with real sound from their microphone, in both states, and rests as still dots when they are quiet. With reduced motion on, the bars brighten instead of moving. **Muted** means the microphone is off. **Starting** means the microphone isn't on yet. **Planning** means the assistant is thinking, and **Step 2 of 6** counts through a list of screen actions. Press the microphone to turn listening off or on. Hover over it for the X that ends live mode and, while work is running, Stop. Stop interrupts the assistant and its Screen Control, but a command running in the background keeps going; ask the assistant to end it. With only a background command left and the assistant's turn over, there is no Stop, and the X says that work continues. A reply usually replaces the word for 6 to 15 seconds, also while Valo is in front, on up to two lines. Point at the pill to see the last one again and up to six lines of it; the chat has the rest. When Screen Control needs the spot under the words, they tuck away for a few seconds and only the microphone stays. The pill can be dragged anywhere, and it is meant to show in recordings and streams.

## Stop or leave

Press the outlined **Live** button in the chat that started it, or use the floating pill's X, to end Live. The button's tooltip changes to **End live mode** while Live is on in that chat. Words already spoken are still delivered, and running work continues. Saying just "stop" or pressing the square interrupts Screen Control and asks the assistant to pause. A command already running may still finish. Pressing the dictation shortcut ends Live and starts ordinary dictation.
