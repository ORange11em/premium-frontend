# Cross-platform decisions

Keep the task, data model, vocabulary, brand assets and meaning of design tokens aligned across platforms. Let navigation, input, density, units and motion respond to the host. Preserve existing platform conventions. Avoid branching on device names when actual window dimensions or input capabilities describe the constraint more accurately.

## One task, three surfaces

For approving an invoice, keep the payee, amount, currency and pending status together.

- Compact touch screen — show a summary with expandable line items and a reachable review action above safe insets.
- Wide keyboard workspace — use a list and detail pane, aligned amounts and visible command shortcuts.
- Web — preserve shareable navigation where appropriate, browser history, zoom and link semantics.

All surfaces should prevent duplicate submissions, keep the draft on error and confirm success only after the authoritative result. Give the same status a readable label plus a consistent icon.

## Check the handoff

Use semantic roles such as `surface` and `onSurface`. Resolve sizes through CSS units, native points, dp or logical pixels as appropriate. Verify long translated labels, keyboard and touch, reduced motion, offline recovery and resize continuity. Document which platforms were actually exercised. A responsive web layout alone cannot prove native behaviour.
