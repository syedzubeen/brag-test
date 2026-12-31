# Brag Plan: Casio Vintage A168XES-1BDF (D306)

> Second cut, built to the brief: no retailer or pricing material anywhere, at
> least 30 seconds, and the product's features carrying the film.

## What is this?

`brag-test` is a twelve-section, fully sourced specification sheet for one Casio
Vintage digital watch, with five official product photographs. The video is a
product film built from what that sheet documents.

## The angle

A feature film for a 25-gram watch, played straight. The sheet lists what the watch
actually does — a blue EL backlight that lights the entire display, a stopwatch to a
hundredth of a second, a daily alarm, an hourly signal, 12/24-hour switching, roughly
seven years on one cell — and every one of those is a scene. No retailer, no price, no
claim the sheet does not make.

It is an unofficial product film, not a Casio advertisement: there is no brand lockup,
no invented slogan, and nothing on screen that Casio or the spec sheet did not state.

## Hook (first 3 seconds)

Black frame, with the watch's unlit negative LCD already on screen at frame 0. At 1.0s
the blue EL backlight blooms on across it. At 3.019s — the music's first beat, after its
own intro — the backlight flares out to white and the product film starts.

The dial is rebuilt in HTML at full resolution rather than cropped from a photograph:
the five source images are only 411-679px wide, so a frame-filling crop would have been
a ~7x upscale. Everything on the rebuilt dial is printed on the real watch and documented
in `product-specs.md` — CASIO / WR, the ALARM CHRONOGRAPH strip, the 10:58 50 readout,
ILLUMINATOR and WATER RESIST. The real photographs carry five of the eight scenes at
native scale.

## Key moments

- **The backlight actually comes on.** The illumination card says what it does, then the
  rebuilt LCD lights blue on the next beat.
- **The stopwatch actually runs.** The readout counts real hundredths for the whole card,
  as a pure function of timeline time, so it is identical on every render.
- **The dial holds still across a cut.** The illumination and stopwatch cards place the
  module at identical geometry, so the hero stays put while only the copy changes.

## Outro

The product lockup: the watch, its model number, `CASIO VINTAGE · D306`, the Good Design
Long Life Design Award, and a one-line feature summary, held to the last frame.

## Tone

- Preset: `app-store`
- Creative direction: a quiet premium product film built out of feature cards
- Interpretation: one consistent card grammar — eyebrow, display title, accent rule, body —
  so each feature reads the same way. Type arrives by blur and opacity; cards arrive and
  leave by slide or blur swap. No bounce, no overshoot, no creeping scale.

## Format: landscape — 1920x1080 @ 30fps
## Duration: 33.0s (990 frames; every scene boundary beat-aligned at 120.19 BPM)

## Visual identity (from the project)

The repo ships no HTML or CSS, so the identity comes from the subject's own world:

- Paper: `#FFFFFF` — the exact white the five photographs are cut out on, so the watch
  sits on the page with no visible plate
- Dark ground: `#07090B` — the negative LCD read as a ground
- Ink `#0E1116`; secondary `#2A3038`; labels `#6B7480`; rules `#DFE3E8`
- Accent on paper: `#0B5FD0` — the watch's documented blue EL backlight, darkened for
  contrast on white; in the dark, `#7CC4FF` over a `#2E9BFF` bloom
- Display font: **Oswald** — the condensed caps printed on the real case
- Body font: **IBM Plex Mono** — eyebrows, body copy, label/value rows

## Share copy

The Casio Vintage A168XES-1BDF: 25 grams, a blue EL backlight that lights the whole
display, and a stopwatch to 1/100 of a second. Roughly seven years on one CR2016 cell.

## Audio direction

- Role: a light, consistent cue layer over an upbeat bed
- Music: `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3` (120.19 BPM). Its own
  intro runs to 3.019s, where the first beat lands — which is exactly where the backlight
  flares to the page, so the film's structure and the track's agree.
- Music treatment: `data-volume` 0.4, 0.6s fade-in, 1.6s fade-out under the lockup.
- Music cue guidance: bundled preset at
  `assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.json`.
  Beat spacing ~0.499s. Locks: **3.019** (the flare), **28.015** (the lockup). Beat grids
  for the two row sets: 17.520 / 18.019 / 18.518 and 25.519 / 26.018 / 26.517, all of
  which are strong cues.
- Audio-reactive treatment: subtle — the scene-1 EL halo's opacity follows the music's
  bass energy, sampled at build time from per-frame data extracted with the `media-use`
  skill's `extract-audio-data.py` (30fps, 8 bands), peaking at 0.22 on a layer that shares
  no property with the main bloom. No waveform or equalizer graphics.
- SFX: nine cues in 33 seconds — the backlight switch, the flare into white, one soft cue
  per feature card rotated across three takes so no two cuts sound the same, the backlight
  payoff inside the illumination card, and one bell on the lockup.
- Levels: measured, not heard. Delivered at **-15.9 LUFS integrated, -3.3 dBTP, no
  clipping**.

## Storyboard

### Scene 1 — Backlight — 0 → 4.017 (4.017s)
Near-black. The rebuilt negative LCD is on screen from frame 0, unlit. 1.0s: the EL
backlight blooms, the panel lights blue, the readout brightens. 2.0s: `CASIO VINTAGE ·
D306`. 3.019s (first beat // beat-locked): the flare to white over 0.5s, holding white to
the cut.
Audio: `interface/switch_007` at 1.033; `impact/impactSoft_medium_002` at 3.052.
Transition: colour flood → Scene 2

### Scene 2 — The product — 4.017 → 8.023 (4.006s)
Paper white. The front-view photograph at 760px tall, left. Right: eyebrow `CASIO VINTAGE`
on the cut, `A168XES-1BDF` at 4.528 (beat), accent rule, then `The A168 family, since the
late 1980s.` at 5.526 (beat).
Transition: blur swap → Scene 3

### Scene 3 — Illumination — 8.023 → 12.016 (3.993s)
Paper white. The rebuilt dial module, left, unlit. Right: `ILLUMINATION` / `BLUE EL
BACKLIGHT` at 8.522 (beat) / `Lights the entire LCD for viewing in darkness.` at 9.021
(beat). At 9.520 (beat) the panel lights blue — say it, then show it.
Audio: `interface/drop_001` at 8.056; `interface/switch_005` at 9.553.
Transition: match cut — the lit dial holds its exact position, only the copy swaps → Scene 4

### Scene 4 — Stopwatch — 12.016 → 16.022 (4.006s)
Paper white. The same dial module, same geometry, already lit, with the readout counting
real hundredths for the whole card. Right: `TIMING` / `STOPWATCH` at 12.516 (beat) /
`To 1/100 of a second, up to 59:59.99.` at 13.015 (beat) / `Elapsed, split, first and
second place.` at 14.025 (beat).
Audio: `interface/drop_002` at 12.049.
Transition: the card slides out left → Scene 5

### Scene 5 — Functions — 16.022 → 20.016 (3.994s)
Paper white. The on-wrist photograph, right. Left: `FUNCTIONS` / `DIGITAL CLOCK` at 16.521
(beat) / `Time, weekday and date.` at 17.020 (strong cue), then three ruled rows on
consecutive strong beats, all persisting: `DAILY ALARM` (17.520) · `HOURLY SIGNAL` (18.019)
· `12 / 24-HOUR FORMAT` (18.518). // beat-grid
Audio: `interface/drop_003` at 16.055.
Transition: blur swap → Scene 6

### Scene 6 — Build — 20.016 → 24.021 (4.005s)
Paper white. The side-profile photograph, right — the picture that shows the 9.7 mm the
copy gives. Left: `BUILD` / `25 GRAMS` at 20.515 (beat) / `Resin case, chrome plated.
Translucent resin strap.` at 21.014 (beat) / `39.4 × 36.3 × 9.7 mm` at 22.012 (strong cue).
Audio: `interface/drop_001` at 20.049.
Transition: slides out left → Scene 7

### Scene 7 — Endurance — 24.021 → 28.015 (3.994s)
Paper white. The caseback photograph, right. Left: `ENDURANCE` / `APPROXIMATELY 7 YEARS` at
24.520 (beat) / `on one CR2016 cell.`, then three label/value rows on consecutive strong
beats: `ACCURACY ±30 s / month` (25.519) · `WARRANTY Two years` (26.018) · `WATER Rain and
handwashing` (26.517). // beat-grid
Audio: `interface/drop_002` at 24.054.
Transition: hard cut on the strong cue → Scene 8

### Scene 8 — Lockup — 28.015 → 33.0 (4.985s)
Paper white. The front-view photograph, left. Right: accent rule and `A168XES-1BDF` on the
cut (**28.015**, strong cue // beat-locked — the cut is the reveal), `CASIO VINTAGE · D306`
at 28.514 (beat), `Good Design Long Life Design Award, 2011.` at 29.013 (strong cue
// beat-locked), and the summary line `Quartz · 25 g · EL backlight · stopwatch` from
30.023, held still for 2.98s to the final frame.
Audio: `impact/impactBell_heavy_000` at 28.048; the bed fades out under the card.

## Transition vocabulary used

Colour flood (1→2), blur swap (2→3, 5→6), match cut with the hero held (3→4), slide
(4→5, 6→7), hard cut on a strong cue (7→8). Five kinds across seven seams; one hard cut.

## Changes from the first cut

1. **Everything from the retailer listing is gone**: the ₹2,694 / ₹2,695 price card, the
   "discount of ₹1 (0.04%)" punchline, and the whole water-resistance discrepancy scene
   that set a retailer's 200 m claim against Casio's unrated specification.
2. **Water resistance is now stated only as Casio states it** — "Rain and handwashing", one
   row on the endurance card. No depth figure appears anywhere.
3. **Tone moved from `deadpan` to `app-store`**, and the film from 23.5s to 33.0s.
4. **Six feature scenes replace the document scenes**, and the music changed to the more
   energetic vol-1, whose 3.019s intro gives the film its flare-to-white.
5. **Two things now demonstrate rather than describe**: the backlight comes on, and the
   stopwatch runs.

## Grounding

Every name, number and capability on screen comes from `product-specs.md`:
A168XES-1BDF · D306 · Casio Vintage · the A168 family dating to the late 1980s · Good
Design Long Life Design Award 2011 · 25 g · resin case, chrome plated · translucent resin
strap · 39.4 × 36.3 × 9.7 mm · blue EL backlight lighting the entire LCD for viewing in
darkness · stopwatch to 1/100 second, to 59:59.99, elapsed / split / first and second place
· digital clock showing time, weekday and date · daily alarm · hourly signal · 12/24-hour
switching · CR2016 · approximately 7 years · ±30 s per month · two-year warranty · water
resistance suitable for rain and handwashing. No price, no retailer, no invented metric,
rating or quote. The photographs are the repository's own files. No personal data appears.
