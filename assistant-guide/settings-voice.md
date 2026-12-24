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

Talk with Claude while it works on the computer. It has its own page: [Live mode](live-mode.md).

### Cleanup

Cleanup is off by default. A fast model, reached through the person's own Claude or Codex login, fixes spelling, punctuation, and misheard words in the raw transcription; unlike the transcription itself, the dictated text leaves the machine for this step. While speaking, **Hey Valo** begins an instruction for Cleanup and **Bye Valo** returns to ordinary dictation

**Cleanup prompt** shows whether custom instructions are saved. They can be edited whether Cleanup is on or off, and the box grows to fit the text.

### Read aloud

**Read aloud** shows the selected speaker under **Choose a voice** and the current **Speed**. Open either row to change it. Play a sample without selecting the speaker. **Speak replies on Telegram** controls spoken replies on the phone.

Voice and Cleanup are free; neither needs Pro.
