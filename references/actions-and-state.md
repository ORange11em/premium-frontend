# Interaction contracts

## One control at a time

Write one sentence per behavior. Example: “Saving disables repeat submission, retains form values on failure, and returns focus to the error summary if the problem spans several fields.” Tie visual and accessible states to the same state source.

| Transition | Visible response | Recovery or alternate input |
| --- | --- | --- |
| Idle → focus | Visible outline and label | Keyboard, switch or assistive device |
| Hover → press | Temporary tint, stable hit target | Touch and keyboard can perform the same action |
| Press → pending | Announce pending, preserve dimensions and prevent duplicate requests | Explain why unavailable, expose cancellation where supported |
| Pending → confirmed | Authoritative value, concise confirmation | Undo when truly reversible |
| Pending → error | State cause and mark invalid fields | Retain input and focus, offer retry |
| Pending → unknown | Show an unresolved status | Reconcile before repeating a consequential action |
| Permission revoked | Remove restricted content and stop work | Give a safe way back without disclosing sensitive details |

## Decide navigation and selection

- **Command palette** for frequent named commands. Include visible menu alternatives, keyboard traversal, recent history appropriate to privacy and a way to escape.
- **Context menu** for selection-specific commands. Include an explicit trigger. A radial menu requires a reliable linear alternative.
- **Hover preview**, peek or quick look suits fast scanning. Use hover intent to avoid rapid popovers and provide explicit open/close controls.
- **Resizable split pane** supports comparison. Honor minimum usable widths and collapse the inspector into drill-down when necessary.
- **Multi-select**, marquee and drag provide efficiency on canvas. Offer keyboard selection, a visible count, clear reset and a scope summary before bulk changes.
- **Floating dock** and contextual toolbar keep tools near the object. Do not obscure the insertion point or block the last row. Avoid magnification that shifts the hit target.
- **Infinite canvas** needs zoom to fit, find, reset, keyboard pan and an accessible object list. Anchor zoom to the user's point of interest.

## When complexity grows

Represent transitions using a reducer or finite state machine when independent flags can contradict each other. A headless pattern can separate behavior from appearance across multiple products. Compound components can share selection and focus through one owner. Keep server truth separate from transient drafts.
