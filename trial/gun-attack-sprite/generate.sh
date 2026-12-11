#!/usr/bin/env bash
# generate.sh - produce the 6x4 attack sprite sheet with the image-api skill.
# Flow follows frameronin 自由序列: prepared reference + structured prompt -> edit (reference-conditioned) -> raw sheet.
# usage: ./generate.sh <version-tag> [extra image_gen.py args, e.g. --n 2]
set -euo pipefail
cd "$(dirname "$0")"
TAG="${1:-v1}"
shift || true

python3 "$HOME/.codex/skills/image-api/scripts/run.py" edit \
  --image work/reference_x8.png \
  --workflow complex-sprite-sheet \
  --background opaque \
  --size 1536x1024 \
  --quality medium \
  --n 1 \
  --use-case "Pixel-art sprite sheet of one attack animation for a 2D side-scrolling game, to be cut into 24 individual 64x64 game frames" \
  --prompt-file work/prompt.txt \
  --subject "The exact character from the reference image: a chibi pixel-art warrior with spiky brown hair and a dark headband, blue-lens goggles pushed up on his forehead, a white-and-grey sleeveless vest over a dark shirt, a dark armband and gloves, olive cargo pants and dark brown boots. Same proportions, same colours, same 1-pixel dark outline. He carries one new prop: a compact dark-steel handgun with a grey slide." \
  --style "16-bit console pixel art sprite, hard-edged square pixels on a strict grid, no anti-aliasing, no blur, no gradients, no dithering, flat colours, clean dark outline. Each cell is a 64x64-pixel sprite enlarged 4x, so every art pixel is a uniform 4x4 block." \
  --composition "Single 1536x1024 image containing a 6 by 4 grid of 24 equal 256x256-pixel square cells with no gaps, gutters or dividers. The reference image shows one cell at the same layout: use it as the template for character scale, position and background. In every cell the character stands at exactly the same scale and on the same foot baseline as in the reference, body centred, about two-thirds of the cell height. Fixed orthographic camera. Every cell is fully filled with the flat background colour, including around the muzzle flash and the shell casing." \
  --lighting "Flat even game-sprite lighting from the top left, simple two-tone shading only, no cast shadows" \
  --palette "Reuse exactly the reference palette: outline #261D10, brown #493516, olive #644B1F, khaki #7A6438, olive-yellow #93873A, dark grey #38322F, vest greys #939083, #C2C0B4 and #F0EEE2, skin #FAC879, #C28235 and #DA9A4A, goggle blues #1C5680 and #1D79B8. New colours are allowed only for the gun (dark steel grey and light grey), the muzzle flash (white, yellow, orange), the smoke (light grey) and the brass casing. Background is the solid colour RGB 253,3,251 (#FD03FB)." \
  --constraints "Exactly one character and exactly one handgun in every frame. Identical character design, costume and colours in all 24 frames. Feet stay on the same baseline and the body stays centred in every frame. Nothing crosses into a neighbouring cell. Besides the character, a frame may contain only the gun, the muzzle flash, smoke and one shell casing. The ground stays empty: no shadow, no floor line." \
  --negative "text, letters, numbers, labels, frame numbers, grid lines, cell borders, gutters, watermark, signature, extra characters, duplicate character, multiple characters per cell, panels, scenery, background objects, ground shadow, drop shadow, motion blur, anti-aliasing, soft edges, gradients, 3D render, photograph, JPEG artifacts" \
  --out "raw/sheet_${TAG}.png" \
  "$@"
