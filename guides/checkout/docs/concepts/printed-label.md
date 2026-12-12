---
concept: printed-label
summary: Read before changing how addresses fit on printed labels. Skip delivery estimates and checkout dates.
files:
  - { path: checkout.mjs, when: labelLine|split|trim, role: formats one line for the label printer }
---

# printed-label

## Load this concept when

- Changing how the printer handles spaces, line breaks or punctuation.
- Investigating a label that ends early or spills onto another sticker.

In this fictional store, the printer advances to the next sticker at a line break. Pasting a two-line address once put the gate number on a second sticker. The parcel left without it.

The label needs one line even when the address arrived with Windows line endings or blank lines. Keep accents and punctuation. The address on the order can still span several lines.
