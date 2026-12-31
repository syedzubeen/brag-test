# brag-test

A template that turns one product's photos and spec sheet into two finished launch
videos: **1920x1080 landscape** and **1080x1920 vertical**, 33 seconds each, built
from the same copy.

![poster](examples/casio-a168xes-1bdf/landscape.jpg)

## Make a video for a new product

1. Replace the contents of `product/` with the new product's images and spec sheet.
2. `bash scripts/new-product.sh`
3. Edit `brag-template/product.json` — it holds every product-specific word.
4. `cd brag-template && node apply-product.mjs`
5. Check and render per [`brag-template/RECIPE.md`](brag-template/RECIPE.md).

Or just ask Claude Code for the video: [`CLAUDE.md`](CLAUDE.md) tells it the whole
workflow, so it needs no explaining.

## What's here

| | |
|---|---|
| `product/` | the current product: images and a spec sheet. Swap per product. |
| `brag-template/` | both compositions, `product.json`, and the apply script |
| `scripts/new-product.sh` | converts photos to PNG and distributes them to both cuts |
| `examples/` | the Casio A168XES-1BDF videos this was built from |

## How it works

Both cuts are [HyperFrames](https://hyperframes.heygen.com) compositions: HTML and
CSS rendered to video frame by frame. Each of the 8 scenes declares its copy as
composition variables, so a new product is a values swap rather than an HTML
rewrite — 58 variables per cut, identical names in both, driven by one
`product.json`.

Scene boundaries are beat-aligned to the soundtrack, the vertical cut keeps all
readable copy inside the area TikTok, Reels and Shorts leave clear, and
`npx hyperframes check` gates every render on layout, contrast and safe-zone
compliance.

Built with [`/brag`](https://github.com/latent-spaces/brag). Music by
[ende.app](https://ende.app/en) (CC BY 4.0), sound effects by
[Kenney](https://kenney.nl/) (CC0).
