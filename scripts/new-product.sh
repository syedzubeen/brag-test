#!/usr/bin/env bash
# Prepare a new product's photos for both cuts.
#
#   bash scripts/new-product.sh
#
# Reads every image in product/images/, converts to PNG, clears the previous
# product's photos out of both cuts, copies the new ones in, and prints each
# one's size so you can decide which photo plays which role in product.json.
#
# It does not touch any copy. Editing product.json is the next step.

set -euo pipefail
cd "$(dirname "$0")/.."

SRC=product/images
DESTS=(brag-template/landscape/assets/img brag-template/vertical/assets/img)

shopt -s nullglob nocaseglob
files=("$SRC"/*.{avif,png,jpg,jpeg,webp,heic})
shopt -u nocaseglob
if [ ${#files[@]} -eq 0 ]; then
  echo "No images in $SRC/ — put the product's photos there first." >&2
  exit 1
fi

command -v ffmpeg >/dev/null || { echo "ffmpeg is required." >&2; exit 1; }

for d in "${DESTS[@]}"; do
  mkdir -p "$d"
  rm -f "$d"/*.png
done

tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

echo "Photos prepared:"
printf '  %-28s %-12s %s\n' FILE SIZE NOTE
for f in "${files[@]}"; do
  base=$(basename "${f%.*}")
  out="$tmp/$base.png"
  ffmpeg -v error -y -i "$f" -frames:v 1 "$out"
  dims=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$out")
  w=${dims%x*}; h=${dims#*x}
  note=""
  if [ "$w" -lt 700 ] && [ "$h" -lt 700 ]; then
    note="small — keep it near native size on screen"
  fi
  # pure-white backgrounds drop straight onto the page; anything else will show as a block
  corner=$(ffmpeg -v error -i "$out" -vf "crop=4:4:0:0,scale=1:1" -f rawvideo -pix_fmt rgb24 - 2>/dev/null | od -An -tx1 | tr -d ' \n')
  [ "$corner" = "ffffff" ] || note="${note:+$note; }corner is #$corner, not white — may show as a block"
  printf '  %-28s %-12s %s\n' "$base.png" "$dims" "$note"
  for d in "${DESTS[@]}"; do cp "$out" "$d/"; done
done

echo
echo "Copied into: ${DESTS[*]}"
echo "Next: set the photo roles in brag-template/product.json (hero, opener, feature, inuse, profile, back),"
echo "      write the copy, then: cd brag-template && node apply-product.mjs"
