# Voice and notifications

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-voice?ref=gh)

## Notifications

**Notification sound** holds **Play sound when response completes**, **Only notify after**, **Volume**, and **Sound** when more than one sound is available.

## Voice

The **Voice** inner tab opens with **Speech-to-text**. Transcription runs locally. Under **Dictation**, open **Hotwords**, **Shortcut** or **Sounds** to change dictation preferences.

**Spoken language** defaults to English. The picker lists English, Spanish, French, Portuguese, Russian, German, Italian, Dutch and Hebrew, in that order. The field and options show only language names. Open the list and hover over an option or move to it with Up or Down to see its mode. Screen readers can read the mode as the option description. Typing the start of a language name moves focus to it. Enter or Space selects the highlighted language. Escape closes the list.

- **Live words** appear while the person speaks. English uses Banafo Kroko, Dutch uses Banafo Kroko Community 64 (156 MB), Russian uses Alpha Cephei Vosk Small (29 MB), and Hebrew uses Yakov Kolani's streaming Zipformer.
- **Text after pauses** applies to Spanish, French, Portuguese, German and Italian. All five share one 161 MB Whisper Base download. During continuous speech, Whisper also displays completed sections. It finishes the last section on release.

Dictated words land at the cursor in the message box, with or without Cleanup. If the box hasn't been clicked into, they go at the end of the draft. Selected text is kept, and the words go after it.

Finish the current recording before changing languages. Switching during dictation can interrupt the take. Choose the language for the next recording, then use **Install** or press the mic for first-use setup. The **Voice** row shows the selected model's installation status. Existing Russian and Dutch selections use their streaming models on first use. An installed Base is available to all five languages that share it.

First-run setup shows **Preparing voice** while working, including one automatic retry if a download stalls. It doesn't start recording on its own. If setup still fails, use **Retry voice** on the mic or **Retry voice setup** in Voice settings. **Copy to assistant** in Voice settings copies a troubleshooting request with the selected language, model and broad reason, without sending it to any chat or including logs. A timeout doesn't establish why the download stalled; the relevant `[Voice]` and `[Sherpa]` log entries may help investigate.

Valo downloads the original Hebrew int8 model files and uses them without modification. The benchmark used read-aloud Hebrew. In a separate microphone trial, the owner reported that Hebrew displayed words live and handled slang. [Yakov Kolani's model](https://huggingface.co/thewh1teagle/zipformer2-66m-streaming-he/tree/6c07526ebfdfc71d12ed4ce6aaebe32774a2613a) and [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).

The **Input device** list updates while Voice settings are open. The mic button and recording shortcut try the selected input on each recording attempt. If the input was unplugged, reconnect it and retry, or select another input. Blocked access shows privacy-settings guidance when recording is attempted.

Telegram voice notes use the English Kroko model. To install it, choose English under **Spoken language**, click **Install**, then return to the preferred desktop language. Forward the original note again after setup.

### Live mode

**Live** is in beta. It is in Claude chats on Windows. On a Mac or Linux, in mini chats, and with Codex or another provider there is no Live button. It's free, like the rest of Voice.

It is the small mark at the top right of the resting mic in the message box, growing into **Live** under the pointer or keyboard focus. When Live starts, the button floats across the screen and becomes the floating microphone, where the person last left it. Only its outline, with the word **Live**, stays behind. When Live ends, the microphone floats back and becomes the button again. If the button is out of sight or on another monitor, or animation effects are off in Windows, the microphone appears and disappears in place. It is for talking back and forth while the assistant helps with programs on screen or with browsing. Claude hears the person as they talk, also between its actions and while Valo is minimized, and the chat stays busy while it listens.

**The first time**, Live asks before it starts, because it can see the person's screen: **Live can see your screen.** Press **Start** to agree. Valo remembers that and doesn't ask again. If the voice model isn't installed yet, pressing Live downloads it and the mic shows the progress. Press **Live** again when it's done. If the pill says there is no sound, check the microphone and Windows' microphone privacy setting, then click the microphone in the pill.

**Live uses the chat as it is.** It doesn't change **Starting context**, thinking or the draft. For a snappier session, the person can open a new chat, pick **Fresh** and **Low** thinking, then press Live. If they pick one of the two just as Live starts, Live waits up to 1.5 seconds for it to be saved. Once a chat has been used, the button's tooltip reads **Computer control. Best in a new chat.**

A small floating pill stays on top of other apps: a microphone, a word and a tiny waveform. **Listening** means the microphone is on and the assistant is waiting for the person. **Working** means the assistant is busy. It can still hear them while the microphone is on. A crossed-out microphone means they're muted, even when the word says Working. The waveform moves only with real sound from their microphone, in both states, and rests as still dots when they are quiet. With reduced motion on, the bars brighten instead of moving. **Muted** means the microphone is off. **Starting** means the microphone isn't on yet. Press the microphone to turn listening off or on. Hover over it for the X that ends live mode and, while work is running, Stop. Stop interrupts the assistant and its Screen Control, but a command running in the background keeps going; ask the assistant to end it. With only a background command left and the assistant's turn over, there is no Stop, and the X says that work continues. A reply usually replaces the word for 6 to 15 seconds, also while Valo is in front, on up to two lines. Point at the pill to see the last one again and up to six lines of it; the chat has the rest. When Screen Control needs the spot under the words, they tuck away for a few seconds and only the microphone stays. The pill can be dragged anywhere, and it is meant to show in recordings and streams.

Press the outlined **Live** button in the chat that started it, or use the floating pill's X, to end Live. The button's tooltip changes to **End live mode** while Live is on in that chat. Words already spoken are still delivered, and running work continues. Saying "stop" or pressing the square interrupts Screen Control and asks the assistant to pause. A command already running may still finish. Pressing the dictation shortcut ends Live and starts ordinary dictation.

### Cleanup

Cleanup is off by default. A fast model, reached through the person's own Claude or Codex login, fixes spelling, punctuation, and misheard words in the raw transcription; unlike the transcription itself, the dictated text leaves the machine for this step. While speaking, **Hey Valo** begins an instruction for Cleanup and **Bye Valo** returns to ordinary dictation

**Cleanup prompt** shows whether custom instructions are saved. They can be edited whether Cleanup is on or off, and the box grows to fit the text.

### Read aloud

**Read aloud** shows the selected speaker under **Choose a voice** and the current **Speed**. Open either row to change it. Play a sample without selecting the speaker. **Speak replies on Telegram** controls spoken replies on the phone.

Voice and Cleanup are free; neither needs Pro.
