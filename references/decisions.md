# From brief to implementation

Use an existing design record or product system for continuing work. Choose a new direction only when the task calls for it. Inputs to the selector are **your** interpretation of evidence. Its ranking is a heuristic starting point.

## Fast path

Run from the skill folder or supply absolute script paths. Paths for outputs are explicit, local and under the user's project or an approved temporary folder. Skip persistence if it isn't authorized. Python 3.10+ needs no third-party packages.

```sh
python3 scripts/design.py plan hotel --goal reserve --platform ios --locale th --explain
python3 scripts/design.py plan clinic --audience older --low-power --locale th --save design.local.json
python3 scripts/tokens.py design.local.json --format css
python3 scripts/tokens.py contrast '#FFFFFF' '#14634F'
```

1. Pick the closest product. For an unfamiliar product use `generic` with an explicit goal. Run `plan --help` for full options. Supported families include banking, finance, travel, hotel, clinic, health, developer, chat, music and fashion.
2. Override the goal when a screen differs from its product. Hotel back-office dispatch needs `--goal organize --content data --audience expert --frequent --mood precise`. Guest reservations need `reserve`. Other goals include analyze, shop, present, read, work, onboard, configure, access, chat, play and track.
3. Use `--platform`, `--locale`, `--audience`, `--density`, `--mood` and `--content` from the brief. Explicit art direction and color take `--style` and `--accent '#14634F'`. Honor existing tokens and typography first. Constraints such as `--reduced-motion`, `--low-power`, `--frequent` and `--high-risk` override decorative defaults. A critical workflow still needs actual transaction safeguards.
4. Evaluate the top options against the real assets. Decide whether the primary task is obvious before adding decoration. Apply the chosen structure to this product's actual objects, terminology and visual story. Adapt the suggested signature where it has no user value.
5. `--save` exclusively creates one UTF-8 design JSON file. Read it directly next time. Record the user task, logo and type assets, constraints, rationale, existing component or token paths and platform exceptions alongside it. Translate JSON tokens to local units and dynamic type. The CSS format supports auto, light and dark themes. Use scoped names if merging with existing variables. An accent seed can shift for contrast. Keep approved logo colors intact.

## Matching and variety

Design data is in `assets/directions.json`. Scores allocate task 25, audience and density 20, content 15, platform 15, brand mood 15, performance 5, variety 5. The fit score compares starting points. It cannot measure craft or usability. The recommendation is deterministic for identical inputs, data and history. A non-sensitive `--seed` selects among compatible variants for a fresh composition. The same style may be correct twice.

Use approved history only for independent products, never as a reason to redraw an existing brand. No network, history or user identifier is needed. With permission, supply two explicit local paths:

```sh
python3 scripts/design.py remember design.local.json design-history.local.jsonl
python3 scripts/design.py plan travel --goal reserve --history design-history.local.jsonl
```

Record only a selected, reviewed design. The history includes seven allowlisted design descriptors. No customer or project names, prompts, assets, exact custom colors or seeds. Keep it private and local. Similarity uses exact matches on layout 25, direction 20, palette 15, typography 15, radius 10, motion 5 and signature 10 across the last 500 entries. A score above 75 flags structural review. Compare silhouette and focal hierarchy in grayscale. Brand requirements always win.

## Manual fallback

If no CLI is available, match the task to one row of `art-direction.md`. Write down the intended task, reading order, fit, density, text and accent roles, fallback and one direct action. Where directions tie, favor clarity at the smallest supported width. Avoid decorative motion for consequential actions.
