# Product launch videos

This repo turns one product's photos and spec sheet into two finished videos:
a 1920x1080 landscape cut and a 1080x1920 vertical cut, 33 seconds each, sharing
one set of copy.

```
product/            the current product: images/ plus a spec sheet. Swap this per product.
brag-template/      the machinery. product.json holds every word; both cuts read it.
scripts/            new-product.sh prepares photos for both cuts
examples/           the Casio A168XES-1BDF videos this template was built from
out/                renders land here (git-ignored)
```

## When asked to make the video

Follow `brag-template/RECIPE.md`. **Do not load the `/brag` skill or the HyperFrames
skills** — roughly 36,000 tokens of reference reading whose decisions this template
already encodes. Work from the recipe instead.

1. `bash scripts/new-product.sh` — converts `product/images/` to PNG, clears the
   previous product's photos out of both cuts, copies the new ones in, and prints
   each photo's size and any problem with it.
2. Look at the photos. Decide which is the hero (the one that reads best alone),
   which shows the product in use, which shows a profile or detail, and which shows
   the back. Those are the four roles in `product.json`.
3. Read `product/*.md` and write the copy into `brag-template/product.json`. The
   recipe has the length limits; the vertical column is the binding constraint.
4. `cd brag-template && node apply-product.mjs`, then `npx hyperframes check` in
   each cut, then snapshot and **look at the frames** before rendering.
5. Render, normalise the audio and bake the poster per the recipe. Write the share
   copy next to the output.

Expect roughly 60k-100k tokens for a product that fits the template.

## Copy rules

- Every claim on screen must be traceable to the product's own documentation.
  No invented metric, rating, quote or price.
- Nothing may read as an official advertisement for a brand we do not represent:
  no brand lockup, no invented slogan. A product film, not a brand ad.
- Default to no retailer name, no pricing, no discount or availability. Ask before
  including any of it.
- Never put a real person's name, email or any personal data on screen.

## The scenes that needed a layout change

Scenes 1, 3 and 4 used to draw an LCD watch dial in HTML. They were rebuilt
around product photographs when the template was pointed at a handheld vacuum, so
all eight scenes are now photo-and-copy cards and swap cleanly for anything.

What still needs a decision per product: scene 3's chip row is a three-way spec,
scene 4 counts up to one headline figure, and the photo boxes are sized to the
current images' aspect ratios. The vertical cut stacks photo above copy, and
`check` does not catch a photo overlapping text. See "Per-product judgement
calls" in `brag-template/RECIPE.md`.

## Conventions

- Photos must be cut out on pure white (`#FFFFFF`); the page background is white,
  so anything else shows as a visible block. `new-product.sh` warns about this.
  The one exception is `photos.opener`, used by scene 1 only: that scene's ground
  is near-black, so its image needs a transparent background instead. Flood-fill
  the outer white rather than keying every white pixel, or specular highlights
  punch through.
- GSAP is vendored at `assets/vendor/gsap.min.js`; the CDN is blocked here.
- Renders come out near -23 LUFS by design. Normalising to -16 LUFS is a delivery
  step in the recipe, not a mix fix.
