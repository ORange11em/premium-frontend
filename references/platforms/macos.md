# macOS

Build around the active window, document or selection. Use a source list for stable destinations, a main region for the task, and a dismissible inspector for details. Align toolbar groups with the regions they control. Let wide content use the window and keep a sensible minimum width for each pane.

## Interaction

- Use system menus for discoverable commands. Show the actual shortcut and disable unavailable commands consistently across menus and toolbars. Respect established Command shortcuts.
- Keep a context menu scoped to the selected item. Pair drag reordering with a keyboard or menu command. Show insertion position before dropping.
- Preserve the user's focus during background refresh. After renaming a file, restore selection even if sorting moves the row. Keep the previous name available on failure.
- Use native materials and semantic colours where appropriate. Protect text contrast in inactive windows and with Reduce Transparency.

## Verify

Resize to compact and full widths, hide and reopen an inspector, switch windows, and undo an edit. Try keyboard navigation with full keyboard access, VoiceOver, increased contrast, Reduce Motion and a trackpad. Verify menu shortcuts in the packaged app. A web preview cannot establish native menu or focus behaviour.
