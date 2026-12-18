# Svelte

Check the compiler version before choosing syntax. In Svelte 5 runes mode, keep local interaction in `$state` and compute display values with `$derived`. Follow the existing project's conventions on older versions. Use keyed each blocks where list identity matters.

## Example — Svelte 5 quantity

```svelte
<script>
  let count = $state(1)
  let total = $derived(count * 450)
</script>

<button type="button" disabled={count <= 1}
  onclick={() => count -= 1}>ลดจำนวน</button>
<output aria-live="polite">{count} ชิ้น · {total} บาท</output>
<button type="button" disabled={count >= 9}
  onclick={() => count += 1}>เพิ่มจำนวน</button>
```

This is a local example with a fixed unit price. For real orders, use the product's money formatter, inventory rules and confirmed server total. Reserve room for the widest price and use tabular numerals. Disable decorative movement for reduced motion.

## Verify

Exercise both limits with pointer and keyboard, including focus when a button becomes disabled. Check announcements after rapid taps and verify that long translated currency strings wrap cleanly. In SvelteKit check direct navigation, hydration, and state isolation across requests.
