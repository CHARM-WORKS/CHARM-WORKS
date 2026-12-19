# Ollama VRAM test · Did DeepSeek R1 fit?

We loaded DeepSeek R1 8B on an 11 GB graphics card. With a 32K context window, the card still had **641 MiB free**. Did the whole model fit on the GPU?

Open the [25 readings](ollama-gtx-1080-ti-2026-10-04.csv). Find the row for `deepseek-r1:8b` with `numCtx` set to `32768`. Compare `totalMiB` with `gpuMiB` before you look at the last two columns.

<details>
<summary>Check your answer</summary>

Ollama reported 9,882 MiB in total and 9,000 MiB on the GPU. The remaining **882 MiB** were in system memory. At 16K, all 7,060 MiB were on the card.

The free memory tells you how much room the card had left. The two allocation numbers tell you where Ollama put the model.

</details>

## Check all 25 runs in a spreadsheet

Open the CSV with commas as separators. Enter these formulas in the first data row and fill them down through row 26.

| Cell | Formula | Compare with |
| --- | --- | --- |
| I2 | `=E2-F2` | Column G, the amount outside the GPU in MiB |
| J2 | `=AND(E2=F2,D2>=512)` | Column H, whether the whole allocation fit with at least 512 MiB free |

We used the 512 MiB cutoff for this test. Column C measures the change in GPU usage across the whole computer, including runtime overhead. Use columns E and F for Ollama’s own allocation.

## Which model used less memory?

Compare column C for `llama3.2:latest` and `gemma3:4b`. At 8,192 tokens Llama used 898 MiB less. At 32,768 tokens it used 1,487 MiB more. A short chat and a long document can lead you to different choices.

These readings came from one Windows PC with a GTX 1080 Ti and Ollama 0.35.1 on October 4, 2026. We loaded one model at a time and took one reading per setting. Model tags can change. The test measures memory use. It tells us nothing about answer quality or speed.

[Read the method and results](https://getvalo.dev/blog/ollama-vram-test?ref=gh) · [Try the 8 GB calculator at 4K](https://getvalo.dev/blog/ollama-vram-calculator?ref=gh#fit-gpu-8-4k) · [Use Ollama alongside Claude Code or Codex in Valo](https://getvalo.dev/blog/deepseek-kimi-claude-code-codex?ref=gh#local-models-with-ollama)
