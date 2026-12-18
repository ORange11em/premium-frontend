# Verify the actual experience

Choose checks for the changed surface. Record evidence per device, state and input. A pass on one route says nothing about an unvisited checkout or native window.

## Review loop

1. **Smoke.** Run the project's build and focused tests. On synthetic data, complete the main task, deliberately fail once, retry, then cancel or go back. Confirm no duplicate action on double tap. Check pending, empty, filtered-empty, long Thai and stale/offline states where relevant. Confirm focus, scroll position and unsaved input survive recovery.
2. **Inspect.** Render the narrowest and widest supported windows and the awkward widths between. At 200% zoom or large text, inspect wrapping, Thai marks, sticky elements, virtual keyboard and safe areas. Compare first glance with the brief. Can you locate the task, read the focal content and name one detail specific to this product? If the screen feels generic, change composition or content hierarchy before changing accent color. Check imagery, crop, alignment, density and dark surfaces.
3. **Operate.** Tab forward and backward, activate with the expected keys, dismiss with Escape and verify focus returns. Try screen reader names and status announcements, pointer, touch alternatives to drag, and reduced motion. Check WCAG AA contrast at the actual rendered backgrounds (4.5 for regular text, 3 for large text and essential control boundaries). Verify non-color cues and visible focus.
4. **Profile.** Throttle network/CPU when appropriate. Look for blocked input, large initial payloads, font or image layout shifts and animation jank while scrolling or interrupting. Use real field data when citing Core Web Vitals. Native work needs platform tools and an emulator or device.
5. **Fix and repeat.** Prioritize blocking flows, lost data and accessibility defects over polish. Re-run the failing case and a neighboring size or state. Report what was checked, what changed and what remains unverified. Never infer visual quality from a successful build.

## Optional web probe

From a **trusted** project with Node 18+, Playwright 1.48+ and Chromium already available, replace the paths below. The helper resolves Playwright from the current project or skill. Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` for a specific binary.

```sh
node "$SKILL/scripts/audit.mjs" http://127.0.0.1:3000/orders --out "$PRIVATE_QA_DIR" --widths 390,1440 --wait 400
```

- Use the final loopback URL, including trailing slash if needed. Test disposable local fixtures only. The probe attempts to block redirects, other origins, writes, WebSockets and event streams. It is a diagnostic tool without security isolation. Blocked APIs, dev sockets, fonts and images can alter rendering. Review warnings and use normal project tests to verify full integration.
- Defaults to 320, 390, 768, 1280, 1440 and 1920 CSS pixels with a 300 ms wait. A fresh context per width scans initial markup and saves PNGs and `report.json` in a unique subdirectory. Keep captures private and outside the repository. Masked fields still leave other content visible.
- Exit **0** means scan complete, warnings possible. **1** means page overflow over 1 px. **2** means incomplete, including missing tools. Read every row. No tool means manual review or an explicit gap.
- Samples contain x, y, width and height. Check flagged names, alternative text, hidden focus, clipping, covered centers, small targets and contrast by hand. The scan covers up to 3,000 light-DOM nodes. Contrast samples only simple opaque text surfaces. Inline links, truncation and spacing exceptions require judgment. A zero sample count gives no evidence. Resized Chromium cannot establish touch behavior, screen reader support, motion quality or conformance.
