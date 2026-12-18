# Type hierarchy and Thai text

## Establish roles before choosing fonts

Choose a reading face with the required language coverage, then a display face only when it adds a distinct voice. Match x-height (height of a lowercase x), cap height, apparent weight and baseline between fallback fonts. Reserve strong weights for meaningful differences. Prefer a real font weight over simulated bold.

| Web role | Starting size | Weight | Usage |
| --- | --- | --- | --- |
| Display | 40–64px | 600–750 | Editorial opening with room to breathe |
| Page title | 28–36px | 600–700 | Main task or identity |
| Section title | 20–24px | 550–650 | Reading groups |
| Body | 16–18px | 400–500 | Running text and forms |
| Label | 14–16px | 500–600 | Controls and table headings |
| Caption | 12–14px | 400–500 | Secondary metadata |

Map to rem or native scalable roles. A modular scale such as 1.2 supplies candidate sizes. Keep only the roles needed. A fluid heading such as `clamp(1.75rem, 1.3rem + 2vw, 3rem)` still needs zoom and narrow-width tests.

## Thai and multilingual composition

- Pair Inter with Anuphan, Geist with IBM Plex Sans Thai, DM Sans with Noto Sans Thai, or use Sarabun for longer Thai reading. Other options include Manrope, Plus Jakarta Sans, IBM Plex Sans, Bai Jamjuree and LINE Seed Sans TH. Verify license, glyphs and loaded weights. Use system UI fonts within platform terms.
- Mark Thai passages `lang="th"`. Let the browser use dictionary-based word boundaries. Avoid letter-level splitting, forced spaces and negative tracking in Thai. Use grapheme segmentation for character limits or animation.
- Start Thai body line height around 1.5–1.75. Check above and below the baseline, especially stacked vowels and tone marks. Align mixed scripts optically. Allow labels to wrap as text grows.
- Test “ตั้งค่าการแจ้งเตือน”, “ผู้ใช้ที่ได้รับสิทธิ์”, “฿1,250.00” and a long mixed-script name. Check cursor placement, selection and native input method composition before validating text.

## Fine detail

Kerning adjusts pairs. Tracking adjusts a run. Ligatures combine glyphs. Enable optical sizing where the variable font supports it. Avoid animating width or weight if it displaces nearby controls. Use tabular numbers for changing totals. Align numeric columns to shared baselines. Balance short heading lines and optically align punctuation. Keep a way to reveal truncated content using keyboard or touch.

**Before** — A fixed-height label clips “พื้นที่จัดเก็บข้อมูลที่ใช้ไป”.

**After** — Give it content-driven height, wrap at Thai word boundaries and keep the amount independently aligned. Test at 200% text and with the fallback font active.
