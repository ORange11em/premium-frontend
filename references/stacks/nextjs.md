# Next.js

First identify the router and framework version. In the App Router keep data access and static composition on the server where possible. Use small client boundaries for interactive parts. Preserve existing Pages Router conventions in older projects. Avoid transmitting secrets or entire records to a client control.

## Example — client island

```jsx
'use client'

import { useState } from 'react'

export function ShippingDetails({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <button type="button" aria-expanded={open}
        onClick={() => setOpen(v => !v)}>
        Shipping details
      </button>
      <div hidden={!open}>{children}</div>
    </section>
  )
}
```

Use a native disclosure for simpler cases. Hidden content remains in the delivered page. Enforce data permissions at the source. Make image aspect ratios and loading placeholders match the final layout. Place meaningful loading and error boundaries around slow routes or subtrees.

## Verify

Use a production build when available. Check direct entry, browser Back, hydration warnings, slow server responses and retry after failure. Confirm no content jumps when fonts and images arrive. Test the intended caching policy with different users using safe fixtures.
