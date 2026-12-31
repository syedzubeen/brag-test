# Brag Plan: Casio Vintage A168XES-1BDF (D306) — vertical cut

> `/brag --format vertical`. Same film as the landscape cut in `brag-output/`:
> same story, same eight scenes, same music and same beat locks, recomposed for
> 9:16 rather than cropped. The standing constraints hold — no retailer, no
> pricing, 30s+, features carrying the film.

## What is this?

`brag-test` is a twelve-section, fully sourced specification sheet for one Casio Vintage
digital watch, with five official product photographs. The video is a product film built
from what that sheet documents.

## The angle

A feature film for a 25-gram watch, played straight. Every scene is one thing the sheet
says the watch does. It is an unofficial product film, not a Casio advertisement: no brand
lockup, no invented slogan, nothing on screen that Casio or the spec sheet did not state.

## Hook (first 3 seconds)

Black frame, the unlit negative LCD already on screen at frame 0. At 1.0s the blue EL
backlight blooms. At 3.019s — the music's first beat, after its own intro — the backlight
flares out to white and the film starts.

The dial in scenes 1, 3 and 4 is rebuilt in HTML: the source photographs are 411-679px
wide, so a frame-filling crop would be a ~7x upscale. Everything drawn on it is printed on
the real watch. The photographs carry five of the eight scenes at native scale.

## Format: vertical — 1080x1920 @ 30fps
## Duration: 33.0s (990 frames; every scene boundary beat-aligned at 120.19 BPM)

## What changed from the landscape cut

A 16:9 layout is not squeezed into 9:16, it is recomposed:

1. **Every card restacks** from photo-beside-copy to photo-above-copy.
2. **Everything meant to be read sits inside the area TikTok, Instagram Reels and YouTube
   Shorts all leave clear**: y 288-1248, x 120-888, narrowing to x 780 below y 840 where
   TikTok's action rail widens. One copy column at x 120, width 660, is safe in both bands.
   `hyperframes check` audits this as `outside_safe_zone`; it reports none.
3. **The empty lower third is deliberate.** The platform draws its caption, handle and
   buttons there. Only texture belongs in it, so nothing does.
4. **Copy was cut, not shrunk**, where the narrower column demanded it:
   - `To 1/100 of a second, up to 59:59.99.` → `To 1/100 of a second.`
   - `Elapsed, split, first and second place.` → `Elapsed, split, 1st/2nd place.`
   - `Quartz · 25 g · EL backlight · stopwatch` → `Quartz · 25 g · EL backlight`
5. **The dial module is 660px wide** in both the illumination and stopwatch cards, at
   identical geometry, so it still holds still across that cut.
6. **Timing, music, SFX, beat locks and the audio-reactive halo are untouched**, so this
   cut and the landscape one are frame-synchronised to the same track.

## Visual identity (from the project)

- Paper `#FFFFFF` — the exact white the photographs are cut out on; dark ground `#07090B`
- Ink `#0E1116`; secondary `#2A3038`; labels `#6B7480`; rules `#DFE3E8`
- Accent `#0B5FD0` on paper, `#7CC4FF` over a `#2E9BFF` bloom in the dark — the watch's
  own documented blue EL backlight
- Display font Oswald (the condensed caps printed on the real case); body IBM Plex Mono

## Storyboard

| # | Scene | In → out | What it shows |
|---|---|---|---|
| 1 | Backlight | 0 → 4.017 | unlit dial, EL bloom at 1.0, flare to white on the first beat (3.019 // beat-locked) |
| 2 | The product | 4.017 → 8.023 | photograph, `A168XES-1BDF` (4.528), `The A168 family, since the late 1980s.` (5.526) |
| 3 | Illumination | 8.023 → 12.016 | `BLUE EL BACKLIGHT` (8.522), the claim (9.021), then the panel lights (9.520) |
| 4 | Stopwatch | 12.016 → 16.022 | the readout counts real hundredths for the whole card |
| 5 | Functions | 16.022 → 20.016 | `DIGITAL CLOCK`, then three rows on strong beats 17.520 / 18.019 / 18.518 // beat-grid |
| 6 | Build | 20.016 → 24.021 | `25 GRAMS`, materials, `39.4 × 36.3 × 9.7 mm` (22.012) |
| 7 | Endurance | 24.021 → 28.015 | `APPROXIMATELY 7 YEARS`, then rows on 25.519 / 26.018 / 26.517 // beat-grid |
| 8 | Lockup | 28.015 → 33.0 | product, model, award, summary — last line held 2.98s (28.015 // beat-locked) |

## Transitions

Colour flood (1→2), blur swap (2→3, 5→6), match cut with the dial held (3→4), slide
(4→5, 6→7), hard cut on a strong cue (7→8). Five kinds across seven seams.

## Audio

- Music `happy-beats-business-moves-vol-1-by-ende-dot-app.mp3`, 120.19 BPM, `data-volume`
  0.4, 0.6s fade-in, 1.6s fade-out. Its intro runs to 3.019s and the first beat lands
  there — the same frame as the flare to white.
- Nine SFX cues: the backlight switch, the flare, one soft cue per feature card rotated
  across three takes, the backlight payoff, and one bell on the lockup.
- Audio-reactive: scene 1's EL halo opacity follows bass energy from per-frame data
  extracted with the `media-use` helper, on its own layer. No waveform or equalizer visuals.
- Levels measured, not heard: **-15.9 LUFS integrated, -3.3 dBTP, no clipping.**

## Grounding

Every name, number and capability on screen comes from `product-specs.md`: A168XES-1BDF ·
D306 · Casio Vintage · the A168 family dating to the late 1980s · Good Design Long Life
Design Award 2011 · 25 g · resin case, chrome plated · translucent resin strap ·
39.4 × 36.3 × 9.7 mm · blue EL backlight lighting the entire LCD for viewing in darkness ·
stopwatch to 1/100 second, elapsed / split / first and second place · digital clock showing
time, weekday and date · daily alarm · hourly signal · 12/24-hour switching · CR2016 ·
approximately 7 years · ±30 s per month · two-year warranty · water resistance suitable for
rain and handwashing. No price, no retailer, no invented metric, rating or quote. The
photographs are the repository's own files. No personal data appears.
