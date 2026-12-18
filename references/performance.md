# Speed that users can feel

## Choose the intervention by symptom

| Symptom | Technique | Verify |
| --- | --- | --- |
| Layout jumps | Reserve image dimensions, stable font metrics and loading geometry | Load with an empty cache and throttle requests |
| Results appear out of order | Debounce search requests, cancel old calls and ignore stale completions | Send A then B and complete A last |
| Controls freeze on scroll | Throttle expensive work, batch reads before writes, schedule updates with animation frames | Inspect main-thread time, avoid per-frame reflow |
| List has thousands of entries | Virtualize only after measuring, preserve focused rows, logical order and counts | Keyboard, assistive tech, find and scroll restoration |
| Important first image loads late | Prioritize a correctly sized source and responsive crop. Lazy-load below the fold | Check network waterfall and LCP element |
| Product route feels slow | Progressive loading, useful partial results and retry per region | Fail one panel and leave others navigable |
| Users repeat a safe request | Immediate pressed cue, pending state, optional optimistic update on reversible work | Disconnect mid-request, restore state without losing the draft |
| Refresh erases context | Stale-while-revalidate where privacy and freshness permit, label stale values | Change account, sign out and reconnect |
| Repeated navigation stalls | Prefetch likely cheap, safe reads. Respect data saver and authentication | Compare cache hits with wasted transfers |
| Offline edits vanish | Explicit local queue, deduplicated sync, visible conflict resolution | Retry twice, including after a restart |

## Measure

Core Web Vitals field targets at the 75th percentile are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. A local trace diagnoses an implementation. Field distributions need representative visits. Measure cold launch, input latency, dropped frames and memory on the slowest supported native device too.

Smooth motion at 60 Hz has about 16.7 ms per frame for the whole pipeline. At 120 Hz this drops to 8.3 ms. Use browser or platform performance tools. Verify battery and thermal behavior for continuously animated surfaces. Give users pause and static alternatives.

## Dependency choice

Use existing platform primitives first. Web Animations and CSS cover basic transitions. A project already using Motion, GSAP, Reanimated or a native spring can use its interruption and timeline support. Rive suits interactive vector state machines. Lottie suits authored sequences. Three.js, WebGL and shaders require a clear spatial task and a lightweight fallback. Preserve natural scrolling, keyboard anchors and browser history. Budget the dependency, asset license, failure mode and cleanup before adding it.
