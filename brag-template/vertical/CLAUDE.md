# HyperFrames composition

Part of the product-video template. Read `../RECIPE.md` first; it covers the normal
workflow (swap `../product.json`, run `../apply-product.mjs`, check, render) without
needing the HyperFrames skills.

Only read the HyperFrames skills if you are changing layout, timing or motion rather
than copy. Reference docs offline: `npx hyperframes docs <topic>` (`data-attributes`,
`gsap`, `compositions`, `rendering`, `troubleshooting`).

```bash
npx hyperframes check                  # lint + runtime + layout + motion + contrast
npx hyperframes snapshot --at 6.5,15   # PNG frames; look at them before rendering
npx hyperframes render --quality delivery --output ../../out/name.mp4
```

## Contract rules that break the render if ignored

1. Every timed element needs `class="clip"`, `data-start` and `data-duration`.
2. One paused timeline per composition, registered as
   `window.__timelines["<data-composition-id>"]`, after its tweens.
3. Use `fromTo` inside a scene, never `from`. A second `fromTo` on the same target
   needs `immediateRender: false`, and its destination must restate `opacity`.
4. Never tween `display`, `visibility` or `autoAlpha` on a `.clip`; animate a child
   or its `opacity`.
5. Asset paths are relative (`assets/...`), never absolute.
6. Deterministic only: no `Date.now()`, no unseeded `Math.random()`, no network
   fetches, no timers. The scene-4 stopwatch is a pure function of timeline time.
7. Scene files put everything inside `<template>` and style their root as `#root`.
