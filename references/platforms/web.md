# Web

Start from the task that must survive a reload. For search and drill-down, use URLs for shareable filters and details, restore scroll on Back, and keep private data out of URLs. Use links for navigation and native buttons for commands. Preserve visible focus, native form submission and browser zoom.

## Compose

Use a readable content column for reading, aligned columns for comparison, or a wider work area for editing. Pick breakpoints where the actual labels collide. A wide table can have its own labelled scroll region. Keep surrounding actions reachable without horizontal page scrolling.

Reserve image dimensions. Load the primary visual promptly. Defer offscreen images and costly enhancements. A slow connection should leave the title, actions, and useful content stable.

## Adapt and verify

- Make hover previews available by focus and tap. Keep essential actions visible on coarse pointers. Pair motion with an immediate state change.
- Check narrow and wide layouts, a middle width, 200% zoom, keyboard navigation and touch. At 320 CSS px, verify reflow except content needing both axes.
- Test a deep link, reload, Back, slow loading, and a failed request. Check focus after closing an overlay and under sticky headers.
- Keyboard emulation cannot confirm a screen reader's spoken order. Test with assistive technology when available.
