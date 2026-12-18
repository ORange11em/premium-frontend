# Desktop shells

Identify the shell and its trust boundary. For Electron, Tauri and similar hosts, keep privileged file or window operations behind a narrow validated native interface. Follow existing application command IDs and permission scopes. In WinUI, AppKit or Qt, prefer the native command and shortcut system.

## Example — renderer fallback for a preview

```js
function bindPreview(panel, close, trigger) {
  function handle(event) {
    if (event.key !== 'Escape' || event.defaultPrevented ||
        event.isComposing) return
    event.preventDefault()
    close()
    if (trigger.isConnected) trigger.focus()
  }
  panel.addEventListener('keydown', handle)
  return () => panel.removeEventListener('keydown', handle)
}
```

Use for a focusable preview region with focus inside. Call the disposer on unmount. Keep native dialog cancellation when available. A nested popup should consume Escape first. If the trigger disappears, restore focus to a neighbouring item.

## Verify

Use the packaged app to check menu parity, shortcut collisions, native file picker cancellation, multiple windows, an unsaved draft and contrast themes. Test a narrow window, movement across displays and different scale factors. Browser-only tests can validate the renderer but leave native integrations unverified.
