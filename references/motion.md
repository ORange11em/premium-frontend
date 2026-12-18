# Motion that explains a change

Start with **trigger → rule → feedback → repeat/cancel**. Keep actions available during transitions. Choose one explanation per change. A quiet surface with immediate confirmation can be complete without extra effects.

## Find one recipe

From the skill root, run `python3 scripts/motion.py "สปริง" --limit 1` or `python3 scripts/motion.py "shared element"`. A JSON array returns ID, English term, Thai description, fit, exclusions, defaults and fallback. Default 3 results, maximum 8. Try a shorter phrase on `[]`. Read only the matched entry. If Python is unavailable, search the ID in `references/interactions.json` and extract that object.

| Job | Start with | Starting token |
|---|---|---|
| Keyboard focus, toggling a choice | focus, toggle | Immediate focus, 180ms thumb travel |
| Frequent tap | press | 90ms down, 140ms release |
| Acknowledging work | state, progress, error, undo | Immediate state change, 150ms crossfade |
| Continuity between views | shared, flip, slide | 220–320ms transform |
| Physical manipulation | snap, spring, reorder | Direct tracking, settle on release |
| Rare milestone | success, confetti | One short confirmation with accessible text |

## Tune and verify

- Linear fits measured progress. Ease-out decelerates arrivals. Ease-in accelerates short exits. Ease-in-out suits movement between stable positions. Start with CSS `cubic-bezier(.2,0,0,1)` for entry. A small overshoot suits playful selection, seldom a form.
- Preserve position and velocity on interruption. Reverse or retarget at the current frame. Prevent a stale completion from overriding a newer state. Keep the hit area fixed when moving inner artwork.
- Spring models vary. For physical models, mass 1, stiffness 180 and damping 22 are a starting point. Higher damping reduces bounce. Higher stiffness speeds response. Larger mass increases inertia. Critical damping is `2 * sqrt(stiffness * mass)`. Test with a fast release as well as a tap.
- Prefer transform and opacity. Batch geometry reads before writes. Stop timers, listeners and animation frames on exit. Avoid heavy filters over large scrolling surfaces. Keep network latency independent of decorative timing.
- Respect native Reduce Motion and CSS `prefers-reduced-motion`. Replace spatial travel, parallax and persistent pulses with the final state or a quiet fade. Never rely on an animation completion event to make the control usable. Provide pause/stop for prolonged autoplay and avoid flashing.
- Honor mute and haptic preferences. Use platform events when supported. Keep confirmation visible and accessible without audio, vibration, hover or drag.
- Test a rapid second tap, cancellation, late failure, focus restoration, reduced motion and a low-power device. Example for a like toggle: update the selected state, reconcile only the latest request, undo a failed update and offer retry. For a transfer, confirm the server result before showing success.
