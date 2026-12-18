# Overlays and focus

Choose the smallest interruption that fits the task.

- A tooltip adds a short explanation on hover and focus. Allow dismissal with Escape. Keep essential instructions visible elsewhere.
- An anchored popover fits local choices such as filters. A context menu suits selection-specific commands. Offer a visible menu button for touch and keyboard users.
- A nonmodal inspector or drawer keeps the work visible. A bottom sheet suits reachable mobile actions. Supply buttons alongside drag handles.
- Reserve a modal dialog for a bounded decision that needs undivided attention.

Example: A file rename can happen inline. A destructive deletion dialog should name the file, explain recovery options, and place initial focus on the safe choice when recovery is impossible.

Give dialogs an accessible name. While modal, make the background inert, contain Tab navigation, and provide a clear close path. Return focus to the opener or the next valid row if the opener disappeared.

Test near all viewport edges with zoom and the software keyboard open. Keep the dismiss control reachable and content scrollable. Check Escape closes only the topmost layer.
