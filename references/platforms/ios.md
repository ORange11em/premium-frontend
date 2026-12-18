# iOS and iPadOS

Use the host app's navigation hierarchy. Keep stable destinations in tabs, drill into a detail with a navigation stack, and present a focused temporary task in a sheet. Preserve swipe-back and guard unsaved edits. Make the dismissal and commit actions distinct.

## Shape the screen

Allow about 44 × 44 pt for common touch targets. Enlarge the hit region of a small icon without overlapping its neighbours. Use native text styles, Dynamic Type, safe areas and semantic colours. At accessibility sizes, stack labels over values, allow extra lines and keep the action visible without clipping.

On iPad, use available width to decide between a list with adjacent detail and a compact stack. Preserve selection and drafts when the window changes size. Use a recognisable item image or title across both views for continuity.

## Verify

Test keyboard appearance in the last form field, rotation, split view, large text, VoiceOver order, Reduce Motion, and light and dark appearances. Check that swipe-to-delete also has an explicit accessible action. Use haptics sparingly on supported devices and confirm on hardware. A simulator can show the visual state but cannot establish tactile feel.
