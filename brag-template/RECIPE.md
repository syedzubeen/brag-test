# Product video template

Two cuts of the same 33-second product film, driven by one file.

```
product.json          every product-specific word and photo path
apply-product.mjs     writes product.json into both cuts
landscape/            1920x1080 composition
vertical/             1080x1920 composition, laid out for the social safe area
```

Both cuts share variable names, so one `product.json` drives both. Scene layout,
timing, music, motion and the audio mix are fixed; only values change.

## Make a video for a new product

**1. Put the photos in `product/images/`** (cut out on pure white `#FFFFFF`, which
is what the page background is), then:

```bash
bash ../scripts/new-product.sh
```

That converts them to PNG, clears the previous product out of both cuts, copies the
new ones in, and prints each photo's size plus any problem with it.

**2. Edit `product.json`.** It is the only file you need to touch. Then:

```bash
node apply-product.mjs
```

**3. Check, look, render.** Per cut (`landscape`, then `vertical`):

```bash
cd landscape && npx hyperframes check
```

```bash
npx hyperframes snapshot --at 6.5,11,15,18.9,22.5,26.9,31.5
```

```bash
npx hyperframes render --quality delivery --output ../../out-landscape.mp4
```

`check` is the gate: it catches text overflow, collisions, WCAG contrast, and in
the vertical cut any copy that strays outside the area TikTok, Reels and Shorts
leave clear. Read the snapshot contact sheet before rendering; a passing check
does not tell you how it looks.

**4. Finish the file.** The render comes out quiet, around -23 LUFS, because the
mix is balanced internally rather than for delivery. Normalise it, then bake a
poster frame in as frame 0 so every platform's thumbnail is one you chose:

```bash
ffmpeg -nostats -i out-landscape.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null /dev/null
```

Take the five `measured_*` values it prints into the second pass:

```bash
ffmpeg -y -i out-landscape.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=<I>:measured_TP=<TP>:measured_LRA=<LRA>:measured_thresh=<T>:offset=<O>:linear=true" -c:v copy -c:a aac -b:a 192k -movflags +faststart final.mp4
```

```bash
ffmpeg -y -ss 6.6 -i final.mp4 -frames:v 1 -q:v 2 poster.jpg
```

```bash
ffmpeg -y -i final.mp4 -i poster.jpg -filter_complex "[0:v][1:v]overlay=0:0:enable='eq(n,0)'[v]" -map "[v]" -map "0:a?" -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart out.mp4
```

## Writing the copy

Lengths matter more than you would expect, and the vertical cut is the binding
constraint because its copy column is only 660px wide. Rough room per field:

| Field | Keep to |
|---|---|
| `reveal.name`, `lockup.title` | about 13 characters, one line |
| card `title` | about 15 characters a line, two lines maximum |
| card `body`, `line`, `sub` | about 34 characters a line |
| `stopwatch.body` / `body2`, `functions.row*` | one line each, about 34 characters |
| `endurance.val*` | about 20 characters |

Cut words rather than shrinking type. If something does not fit, `check` reports
`outside_safe_zone` or an overflow; move the words, not the layout.

Two rules worth keeping: every claim on screen should be traceable to the
product's own documentation, and nothing should read as an official advertisement
for a brand you do not represent, so no brand lockup and no invented slogan.

## If you change the music

Scene 1's glow follows the track's bass, sampled at build time and inlined as an
array in `compositions/backlight.html` (no file is read at runtime). A different
track means regenerating it, and re-checking that the scene boundaries still land
on beats:

```bash
python3 <media-use skill>/audio/scripts/extract-audio-data.py assets/music/<track>.mp3 --fps 30 --bands 8 -o /tmp/audio-data.json
```

```bash
npx hyperframes beats .
```

## What the fields drive

- `photos.opener` is scene 1's photograph, on the dark ground. It is the one
  image that must be cut out to transparency rather than to white; see
  Conventions in the root `CLAUDE.md`.
- `photos.feature` is shared by scenes 3 and 4, framed at identical geometry so
  it holds still across the cut between them.
- `photos.hero` appears twice (the reveal and the closing lockup).
- `suction.mode1k` / `mode1v` through `mode3k` / `mode3v` are the three chips
  that land one by one as scene 3's payoff.
- `power.target` is the figure scene 4 counts up to and `power.unit` the suffix
  beside it. The digits are animated from `target`, so it is a number in
  `product.json`, not typed text.

## Per-product judgement calls

Scenes 1, 3 and 4 once drew an LCD watch dial. They no longer do: they were
rebuilt around product photographs for the SEZNIK Mustang, so all eight scenes
are now photo-and-copy cards, and a new product is a `product.json` edit plus new
images. Three things still need a decision per product:

- Scene 3's chips are a three-way spec (here, the three suction modes). A product
  with no natural triple needs that row repointed or dropped.
- Scene 4 counts up to one headline number. A product with no single figure worth
  counting needs the same.
- The per-scene photo geometry is tuned to the current photographs' aspect
  ratios. The vertical cut is the one that bites, because the photo sits directly
  above the copy: a taller or wider image runs into it, and `check` does not
  catch a photo overlapping text. Recompute the boxes when the shapes change.

## Keeping it cheap

Work in a fresh session. Reading `/brag` and the HyperFrames skills costs roughly
36,000 tokens before any work starts, and none of it is needed here: this template
already encodes those decisions. The repo's root `CLAUDE.md` is read automatically
at session start and points here, so a cold session needs no briefing.

Renders and ffmpeg are shell calls and cost almost nothing. The cost is in reading
files and images, so snapshot once per batch of changes rather than once per tweak.
