# HyperFrames Composition Brief: Casio Vintage A168XES-1BDF (D306)

## Objective

A product film for the Casio Vintage A168XES-1BDF, built from what `brag-test`'s
specification sheet documents. Feature-led, ad-paced, no retailer or pricing material.

## Output

- Composition directory: `brag-output/composition/`
- Rendered video: `brag-output/brag.mp4`
- Format: landscape — 1920x1080 @ 30fps
- Duration: 33.0s (990 frames), every scene boundary beat-aligned

## Hard constraints from the user

1. **No retailer reference of any kind.** No marketplace, seller, listing, rating count,
   availability, delivery or offer.
2. **No pricing.** No price, MRP, discount, percentage, EMI or currency figure.
3. **At least 30 seconds.**
4. **The product's features carry the film.**

## Source Material

- Project root: `/home/user/brag-test`
- Primary files read: `product-specs.md`, `README.md`, `pr1–pr5.avif`
- Product: Casio Vintage A168XES-1BDF, Indian product code D306
- Photographs (AVIF → PNG; backgrounds are exactly `#FFFFFF`):
  - `pr1` front view — scenes 2 and 8
  - `pr2` side profile (shows case thickness) — scene 6
  - `pr3` on-wrist — scene 5
  - `pr5` caseback and buckle — scene 7
  - `pr4` full strap — unused, available for re-rolls
- The dial in scenes 1, 3 and 4 is rebuilt in HTML: the photographs are 411-679px wide and
  a frame-filling LCD crop would be a ~7x upscale. Every element drawn on it is printed on
  the real watch and documented in the spec sheet.
- Copy that must appear verbatim or near-verbatim:
  - `A168XES-1BDF` / `CASIO VINTAGE` / `CASIO VINTAGE · D306`
  - `The A168 family, since the late 1980s.`
  - `BLUE EL BACKLIGHT` / `Lights the entire LCD for viewing in darkness.`
  - `STOPWATCH` / `To 1/100 of a second, up to 59:59.99.` /
    `Elapsed, split, first and second place.`
  - `DIGITAL CLOCK` / `Time, weekday and date.` / `DAILY ALARM` / `HOURLY SIGNAL` /
    `12 / 24-HOUR FORMAT`
  - `25 GRAMS` / `Resin case, chrome plated. Translucent resin strap.` /
    `39.4 × 36.3 × 9.7 mm`
  - `APPROXIMATELY 7 YEARS` / `on one CR2016 cell.` / `±30 s / month` / `Two years` /
    `Rain and handwashing`
  - `Good Design Long Life Design Award, 2011.` /
    `Quartz · 25 g · EL backlight · stopwatch`

## Creative Direction

- Tone preset: `app-store`
- Creative direction: a quiet premium product film built out of feature cards
- Interpretation: one card grammar throughout — eyebrow, display title, accent rule, body.
  Type arrives by blur and opacity only; cards arrive and leave by slide or blur swap.
- Hook: the unlit LCD at frame 0, the backlight blooming at 1.0s, and a flare to white on
  the music's first beat at 3.019s.
- Outro: the product lockup, held to the last frame.
- Avoid: generic SaaS language; abstract filler; anything that reads as an official Casio
  advertisement — no brand lockup, no invented slogan; any claim not in `product-specs.md`;
  any depth figure for water resistance (Casio specifies none).

## Visual Identity

- Paper `#FFFFFF`; dark ground `#07090B`
- Ink `#0E1116`; secondary `#2A3038`; labels `#6B7480`; rules `#DFE3E8`
- Accent `#0B5FD0` on paper, `#7CC4FF` over a `#2E9BFF` bloom in the dark — the watch's
  own documented blue EL backlight
- Display font: Oswald (bundled) — the condensed caps printed on the real case
- Body font: IBM Plex Mono (bundled)

## Storyboard

Use the storyboard in `brag-output/brag-plan.md` as the creative contract.

1. Backlight — 0 → 4.017 — unlit dial, EL bloom, flare to white on the first beat
2. The product — 4.017 → 8.023 — photograph, `A168XES-1BDF`, heritage line
3. Illumination — 8.023 → 12.016 — the backlight is described, then comes on
4. Stopwatch — 12.016 → 16.022 — the readout counts real hundredths
5. Functions — 16.022 → 20.016 — clock, alarm, hourly signal, 12/24-hour
6. Build — 20.016 → 24.021 — 25 grams, materials, dimensions
7. Endurance — 24.021 → 28.015 — ~7 years, accuracy, warranty, water
8. Lockup — 28.015 → 33.0 — product, model, award, feature summary

## Audio

- Audio role: a light, consistent cue layer over an upbeat bed
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3`, 120.19 BPM. Its intro
  runs to 3.019s and the first beat lands there — the same frame as the flare to white.
- Music treatment: `data-volume` 0.4, 0.6s fade-in, 1.6s fade-out under the lockup.
  Delivery loudness is set on the rendered file (two-pass loudnorm, linear): -15.9 LUFS,
  -3.3 dBTP, no clipping.
- Music cue guidance: bundled preset at
  `assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.json`.
  Locks: 3.019 (flare), 28.015 (lockup). Beat grids: 17.520 / 18.019 / 18.518 and
  25.519 / 26.018 / 26.517.
- Audio-reactive: scene 1's EL halo opacity follows bass energy from per-frame data
  extracted with the `media-use` helper, on its own layer. No waveform or equalizer visuals.
- SFX: nine cues — `switch_007` (1.033), `impactSoft_medium_002` (3.052), `drop_001`
  (8.056), `switch_005` (9.553), `drop_002` (12.049), `drop_003` (16.055), `drop_001`
  (20.049), `drop_002` (24.054), `impactBell_heavy_000` (28.048). Takes rotate so no two
  cuts sound the same. Gains 0.13-0.22: these files are peak-normalised near -1 dBFS, so
  brag's 0.55-0.85 band would sit far over the bed.
- Audio files live in `brag-output/composition/assets/`.

## HyperFrames Instructions

Current HyperFrames conventions: a root `index.html` mounting one scene per
sub-composition, every timed element `class="clip"` with `data-start`/`data-duration`,
each scene registering its own paused GSAP timeline under its `data-composition-id`,
`fromTo` only inside scenes (with `immediateRender: false` on any second `fromTo` against
the same target), assets under `assets/` with relative paths, palette and fonts as root
composition variables. GSAP is vendored at `assets/vendor/gsap.min.js` because the CDN
host is blocked by this environment's network policy. The `hyperframes-registry` skill is
not installed here (`npx hyperframes skills check` reports none), so named effects are
hand-written.

Requirements:

- Show the real product: the repository's own photographs in five of eight scenes.
- Demonstrate, don't only describe: the backlight comes on, the stopwatch runs.
- Keep every line readable: each stays settled until its card leaves.
- Deterministic only — no `Date.now()`, no unseeded randomness, no network fetches. The
  stopwatch is a pure function of timeline time.
- `npx hyperframes check` is the gate. Render locally.
