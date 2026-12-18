# Forms and validation

Group fields by the decision being made. Start with one readable column. Place tightly related short fields on a row only when their labels, values, and errors fit together. Keep units, currency, and format hints visible.

Choose native inputs first. Use a combobox for a long searchable list. Support typing, arrow navigation, confirmation, dismissal, and a clearly announced empty result. For asynchronous matches debounce rapid input and discard stale responses. Keep the selection when the query is cleared if the two are separate values.

For a Thai delivery form, preserve leading zeros in phone and postal codes. Accept spaces in pasted numbers and normalize only according to the service contract. A floating label must remain legible after autofill.

Validate on blur or submission, then update errors during correction. Associate each message with its field. For multiple failures, focus a linked error summary. Preserve valid entries and describe the remedy in the user's language.

Test keyboard-only completion, mobile keyboard occlusion, Thai composition, autofill, network failure, and a slow earlier response arriving last.
