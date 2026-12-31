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

## The one thing that is not a values swap

Scenes 1, 3 and 4 draw an LCD watch dial in HTML, because the source photos were
too small to crop into a full-frame display. For another watch this is a pure
`product.json` edit. For any other kind of product those three scenes need their
visual replaced with a product photo and the illumination and stopwatch cards
repointed at real features. That is a layout change. Say so up front rather than
shipping a watch dial for a pair of headphones.

Scenes 2, 5, 6, 7 and 8 are generic product cards and swap cleanly for anything.

## Conventions

- Photos must be cut out on pure white (`#FFFFFF`); the page background is white,
  so anything else shows as a visible block. `new-product.sh` warns about this.
- GSAP is vendored at `assets/vendor/gsap.min.js`; the CDN is blocked here.
- Renders come out near -23 LUFS by design. Normalising to -16 LUFS is a delivery
  step in the recipe, not a mix fix.
