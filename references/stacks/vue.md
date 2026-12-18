# Vue

Check whether the project uses Vue 2 or Vue 3, the Options API or Composition API, and its existing router and store. Keep parent-owned data immutable in children. Derive presentation with computed values. Use stable item IDs so sorting preserves item state.

## Example — Vue 3 disclosure

```vue
<script setup>
import { ref } from 'vue'
const expanded = ref(false)
</script>

<template>
  <button type="button" :aria-expanded="expanded"
    @click="expanded = !expanded">
    Delivery address
  </button>
  <section v-show="expanded"><slot /></section>
</template>
```

Use the existing translation layer. The slot stays mounted, useful when a user collapses a draft form. Hidden controls can still contribute to a submitted form. Disable inactive inputs when product rules require exclusion. If collapsing from inside the panel, return focus to the trigger before hiding the focused field.

## Verify

Tab through the closed and open states. Confirm the accessible expanded state follows the visible panel. Type in the slot, collapse, reopen and verify the draft persists. On route change, dispose of observers, timers and stale requests. In server-rendered apps, verify initial markup and hydration agree.
