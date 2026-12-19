# Video and Film settings

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/settings-video?ref=gh)

## Video

This tab holds the Seedance video connection and generation defaults.

- Expand **Defaults** to change model, shape, quality, length or sound. `generate_video` uses these unless the
  chat specifies a value for that clip. The displayed cost uses the tool's estimator.
- **Connection** — the first group; saves the BytePlus key in Keyguard without asking the user
  to name it. It shows setup when no key is saved, or **Key saved** and a video request when one is available.
- **Copy to assistant / Send to assistant** — copy a setup request or send it immediately to
  the current regular chat, leaving Settings open. Setup uses the larger pair; help after saving
  uses the compact pair. Both name [video-generation.md](video-generation.md).

**A saved key is not proof that every BytePlus gate is complete.** This tab checks for a stored key, not whether BytePlus accepts it, the model is active or the Savings Plan is in place. When a video comes back as a
placeholder or an error, diagnose the symptom using [video-generation.md](video-generation.md)
rather than assuming the key is wrong.

The disconnected card does not explain the provider, account, vault, or paid setup. Its primary
action hands that walkthrough to the assistant. **I already have a provider key…** skips straight
to the add-key flow; creating or unlocking the vault happens there only if needed.

### Film

**About Film** explains how Film works with the assistant and where edited videos are saved. Expand **Earlier videos** to open a previous folder. See [Film storage](film-storage.md) for save locations and disconnected drives.
