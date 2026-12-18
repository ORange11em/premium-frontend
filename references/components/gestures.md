# Gestures and direct manipulation

Use direct manipulation when position or order carries meaning. Explain discoverability through handles, edges, or a partial next item. Give each gesture a visible single-pointer command and a keyboard route.

For a queue, drag a handle to reorder. Show a destination gap while dragging and announce the final position. Provide “Move up” and “Move down”. Commit once on drop. Escape, pointer cancellation, or an invalid drop restores the original order. Keep focus on the moved item.

- Scope pointer capture and touch-action to the handle. Preserve perpendicular scrolling, zoom, and platform edge navigation.
- Use snap points for discrete destinations, momentum for browsing, and elastic resistance to signal a boundary. Reduce inertial travel when reduced motion is active.
- On desktop, support range selection and a marquee only when selection state is unambiguous. Provide a clear selection count and explicit reset.

For an infinite canvas, include zoom controls and a fit-to-content action. Test a slight finger slip, a long drag at a scrolling edge, a canceled gesture, an already selected item, and operation with only a keyboard.
