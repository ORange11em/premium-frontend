# Feedback and perceived performance

Match feedback to what the user can do next. Confirm a local change near its source. Use a toast for brief confirmation, a snackbar for an optional action such as Undo, and a persistent inline notice for a recoverable error. Keep essential recovery reachable after announcements disappear.

For saved articles, immediately toggle the bookmark, reconcile the server result, and restore the prior state on failure. Track mutation order so a late response cannot undo a newer choice. For an irreversible transfer, show pending until the outcome is authoritative. Reconcile an unknown outcome before retrying.

- Reserve final geometry while loading. Show a skeleton for a predictable structure, an indeterminate indicator for unknown work, or progress when the total is reliable.
- Keep stale data visible during refresh when safe. Mark freshness and partial failures. Explain how to retry.
- Distinguish first use, no search results, offline, and access denied. Offer the corresponding next action.

Use a polite live status for routine results and urgent announcements sparingly. On narrow screens keep feedback clear of fixed actions. Test rapid repeats, lost connectivity, and retry with earlier input intact.
