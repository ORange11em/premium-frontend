# Right-to-left and bidirectional content

Set the base direction on the root for the active language. Use logical start and end properties, native direction-aware layout primitives and natural source order. Keep keyboard and screen reader traversal aligned with the task.

- Mirror directional navigation and disclosure affordances according to platform conventions. Check the meaning of each icon. Preserve logos, literal imagery, maps and media symbols with established direction.
- Isolate unpredictable names, codes and numbers from surrounding prose. On the web, wrap an inserted display name in `<bdi dir="auto">…</bdi>` and give free text fields auto direction where appropriate. Use a left-to-right span for a known Latin identifier. Preserve punctuation when copying.
- Align numeric columns consistently and keep signs with numbers. Test minus signs, currency placement and decimal separators.
- Respect the locale’s reading conventions in charts and calendars. Provide clear axis labels and a text alternative for values.

Test “طلب A-120 (฿1,250.00)” inside a right-to-left line. Check parentheses, mixed-language filenames, ellipsis, tab order, back navigation, drag behavior and drawer placement on a narrow display.
