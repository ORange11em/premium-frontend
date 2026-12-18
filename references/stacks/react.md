# React

Keep one source of truth for each selection. Derive visible lists and counts while rendering. Stable IDs keep focus and local state attached to the right row during sorting. Use effects to synchronise external systems, and dispose of listeners, timers and animations. Prefer a native button with stable labelling for a binary action.

## Example — local selection

```jsx
function CompareButton({ selected, onChange, name }) {
  return (
    <button type="button"
      aria-pressed={selected}
      onClick={() => onChange(!selected)}>
      <span aria-hidden="true">{selected ? '✓' : '+'}</span>
      {' Compare '}{name}
    </button>
  )
}
```

Style the pressed state through `[aria-pressed="true"]`. Keep focus styling distinct from selection and reserve the icon's width to avoid shifting the label. Supply real item names and translated strings. For a server mutation, handle pending, cancellation, failure and reconciliation in the parent.

## Verify

Toggle by Space, Enter and pointer. Confirm the accessible name stays stable, the pressed state changes once, and sorting does not transfer selection to another row. Retry after a failed mutation and verify that stale responses cannot overwrite the latest selection.
