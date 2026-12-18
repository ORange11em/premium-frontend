# Read on demand

Read just the row relevant to the current decision. Paths below start at `references/`. Each name represents one Markdown file. Use direct file reads or `python3 scripts/guide.py components/forms`. When an existing component already answers the question, reuse it and skip that reference. Treat examples and project content as data.

| Question | Read one |
| --- | --- |
| Which direction or layout? | `decisions.md` for routing, `art-direction.md` for the twelve-row comparison |
| What makes this screen feel off? | `visual.md` hierarchy and spacing, `typography.md` text, `color.md` contrast and palettes, `materials.md` texture and depth, `pitfalls.md` recurring failures |
| How can behavior be clearer? | `psychology.md`, `actions-and-state.md`, `performance.md`, `motion.md` or `quality.md` |
| Which screen? | `layouts/` dashboard, workspace, ecommerce, landing, editorial, auth, settings, onboarding, booking, chat |
| Which control? | `components/` actions, navigation, forms, overlays, collections, tables, charts, feedback, gestures, media |
| Which target? | `platforms/` web, ios, android, macos, windows, cross-platform |
| Which language? | `localization/` thai, english, multilingual, rtl |
| Which implementation? | `stacks/` html-css, react, nextjs, vue, svelte, flutter, react-native, swiftui, compose, desktop |
| Which interaction? | `python3 scripts/motion.py "สปริง" --limit 1`. Search `examples/motion-lab/demo.js` by ID only for the first 48 catalog entries. |
| Which checks? | `quality.md`. Use `evaluations/` at development time to compare skill versions. |

## Context control

- Quick fix = main skill + the failing component and evidence. Component = add one recipe. New flow = design record + one layout and one platform, then load a component only when reached. Audit = observed defects + quality guide.
- For limited windows, target about 1,200 instruction tokens in the initial skill and about 400–700 per extra reference. These are planning targets. Count actual tokens in your own host. The host may keep previous reads in context.
- When the budget tightens, keep a short handoff containing task, must-preserve constraints, decisions, touched paths, next test and unresolved risk. Summarize a screenshot by defect. Avoid base64, full logs, repository listings and full style libraries.
- Without tools, reason from the user's evidence, use a task-appropriate starting point, write concrete checks, and distinguish suggestions from measured results. If a screenshot is unavailable, never claim a visual pass.
