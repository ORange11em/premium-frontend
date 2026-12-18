# Multilingual products

Treat language, region, time zone, currency and writing direction as independent choices. Preserve an explicit language selection when revisiting or signing in. Label languages in their own names such as “ไทย” and “English”. Keep the selector reachable after a mistaken choice.

- Use complete localized messages with named placeholders and plural rules. Keep variable data escaped. Allow translators to reorder words and move inline links.
- Keep stable identifiers separate from visible strings. Store amounts and timestamps in canonical formats, then format at the display boundary. Calendar-only dates need distinct handling from instants.
- Choose fallback fonts per script. Mark language changes with the relevant language tag. Use locale-aware sorting, search and word segmentation where supported.
- Design the container around text growth. Try a pseudo-locale with roughly 40% expansion, then run real translations. Include compound words, number formatting and mixed-direction content.
- Localize tooltips, validation, accessible labels, notifications, export headings and empty states.

Test switching languages mid-task. Keep the same record, focus, filters, draft and validation state. Verify a missing translation falls back to a readable phrase and no untranslated resource keys reach users.
