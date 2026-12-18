---
name: premium-frontend
description: "Design, build, refine or review polished user interfaces for websites, web apps, native mobile and desktop apps. Use for visual hierarchy, distinctive art direction, components, responsive layouts, accessibility, microinteractions, design tokens, Thai typography and frontend QA. ใช้เมื่อออกแบบหรือปรับ UI ให้ดูพรีเมียม สวย ใช้งานได้จริง รองรับภาษาไทย"
---

# Premium Frontend

Follow the user's scope and the host's permissions. Resolve skill paths from this file. Work on the actual target. For advice or review, give findings and stop before editing. Use the user's language.

## 1. Pick the smallest route

Inspect the relevant screen, nearby components, assets, brand tokens, dependencies and test commands. Identify who uses it, their next action, frequent vs occasional use, input device and cost of mistakes. Ask only for a blocking decision. Preserve working behavior, data contracts and edits.

- **Fix** — reproduce, change the smallest cause, check the same case. Skip style selection.
- **Component** — reuse a local primitive. Read one matching `references/components/` note if needed.
- **Screen** — reuse the product identity. Load only the matching layout and the hardest interaction.
- **New product / authorized redesign** — choose an identity below. Implement one complete flow before expanding.
- **Audit** — read `references/quality.md`, test and rank concrete findings by impact. Respect read-only requests.

For filenames and budgets consult `references/router.md` only when needed. Open at most two short references per step initially. Stop reading once the next choice is clear. Never dump catalogs, examples, long logs or screenshots into text context.

## 2. Decide the look

Use existing product guidance first. For a new identity choose the user's task over fashion. Compare two appropriate compositions. Choose one by content, accessibility, platform, brand and performance. Make a signature detail useful, such as time-aligned transfers for rail bookings. If changing just hue or copy makes it indistinguishable from the last project, revisit structure or imagery. Keep sibling screens consistent.

Optional Python 3.10+ helpers, shown relative to the skill root:

```sh
python3 scripts/design.py plan hotel --platform web --goal reserve --locale th
python3 scripts/motion.py "press" --limit 1
```

For options, opt-in anonymous history and token generation see `references/decisions.md`. Without scripts, use the matching row of `references/art-direction.md`. Keep a compact project-specific record of layout, type, palette, spacing, depth, motion, signature and constraints. Reuse existing records. Persist only with authorization.

## 3. Build

- Establish the information hierarchy in reading order using real labels and plausible content. Choose fitting assets with usage rights. Never invent claims, reviews, prices or successful backend results.
- Give the primary task visual priority. Align type and actions. Use whitespace to group before adding containers. Resist repeated cards, decorative numbers, anonymous gradients, unrelated hero art and icon-only mysteries.
- Use semantic tokens and native platform conventions. Start with 4/8 spacing, readable type, a restrained accent and deliberate contrast. Test Thai marks, wrapping and enlarged text. Adapt density to actual tasks and input devices.
- Wire controls to real behavior. For demonstrations, label simulated outcomes. Handle relevant initial, loading, empty, partial, error, offline, permission and success states. Protect against duplicate writes, stale responses and lost input. Give errors a recovery path.
- Support keyboard, visible focus, accessible names and touch alternatives. Pair color with a second cue. Start with 100 ms press and 180–260 ms transitions. Make motion interruptible. Keep essential feedback under reduced motion. Avoid adding a dependency for one flourish.

## 4. Verify, repair, report

Run available project checks. Test the primary path, recovery, fast repeats and the smallest and largest supported surfaces. Inspect rendered results at normal size and thumbnail size. Check hierarchy, contrast, collisions, scroll, long content, keyboard and reduced motion. For optional local browser automation see `references/quality.md`. Repair defects and recheck the failing case. Never infer usability or aesthetic quality from a passing script.

Report the change, evidence, remaining risks and any checks unavailable. State consequential assumptions. Do not claim a platform, screenshot, deployment or real-device result you did not verify.
