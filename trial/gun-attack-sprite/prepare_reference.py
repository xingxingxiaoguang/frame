#!/usr/bin/env python3
"""prepare_reference.py - reference preprocessing for a 自由序列-style sprite generation.

Mirrors frameronin 自由序列 `ns()` (frameronin-free-sequence/source/pretty/creation-core.js:10420-10492):
  1. Po()  transparency check           -> no transparency ? remove background
  2. To()  key colour sampled on canvas edges
  3. Fo()  flood fill of key colour from the 4 canvas edges (RMS channel distance <= tolerance)
           + enclosed holes with fewer than minPixels opaque pixels
  4. Ro()  subject bounding box
  5. canvas = ceil32(size) + padding * 32 per side, filled with backgroundColor
  6. nearest-neighbour draw of the subject, centred (imageSmoothingEnabled = false)

Deliberate deviations for this project (see README):
  * the ground shadow baked into the source is dropped (--drop-color), the engine draws its own;
  * the canvas is the in-game frame size (--frame 64x64) and the result is upscaled (--scale)
    so the image model sees the sprite at the scale it must reproduce in every cell.

Usage:
  python3 prepare_reference.py --input reference/source_original.png --out work/reference_x8.png
"""
import argparse
from collections import deque

import numpy as np
from PIL import Image


def has_transparency(rgba: np.ndarray) -> bool:
    """Po(): any pixel with alpha < 255."""
    return bool((rgba[..., 3] < 255).any())


def edge_key_color(rgb: np.ndarray) -> list[int]:
    """To(): sample the four canvas edges, 4-bit histogram buckets, mean of the mode bucket."""
    h, w = rgb.shape[:2]
    step_x, step_y = max(1, w // 80), max(1, h // 40)
    samples = []
    for y in range(0, h, step_y):
        samples.append(rgb[y, 0])
        samples.append(rgb[y, w - 1])
    for x in range(0, w, step_x):
        samples.append(rgb[0, x])
        samples.append(rgb[h - 1, x])
    samples = np.array(samples, dtype=np.float64)
    buckets: dict[tuple[int, int, int], list[int]] = {}
    for i, px in enumerate(samples // 16):
        buckets.setdefault(tuple(int(v) for v in px), []).append(i)
    if not buckets:  # empty image
        return [255, 255, 255]
    best = max(buckets.items(), key=lambda kv: len(kv[1]))[1]
    return [int(v) for v in samples[best].mean(axis=0)]


def channel_distance(a: np.ndarray, b) -> np.ndarray:
    """Fo(): sqrt((dr^2 + dg^2 + db^2) / 3)."""
    d = a.astype(np.float64) - np.asarray(b, dtype=np.float64)
    return np.sqrt((d * d).sum(axis=-1) / 3.0)


def flood_key_from_edges(rgb: np.ndarray, key, tolerance: float) -> np.ndarray:
    """Fo(): BFS over the key colour starting from every border pixel. True = background."""
    h, w = rgb.shape[:2]
    near = channel_distance(rgb, key) <= tolerance
    bg = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            if near[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if near[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and near[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))
    return bg


def small_holes(rgb: np.ndarray, bg: np.ndarray, min_pixels: int) -> np.ndarray:
    """Fo(): enclosed opaque islands smaller than minPixels are background too."""
    h, w = bg.shape
    seen = bg.copy()
    for sy in range(h):
        for sx in range(w):
            if seen[sy, sx]:
                continue
            comp, q = [], deque([(sy, sx)])
            seen[sy, sx] = True
            while q:
                y, x = q.popleft()
                comp.append((y, x))
                for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= ny < h and 0 <= nx < w and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((ny, nx))
            if len(comp) < min_pixels:
                for y, x in comp:
                    bg[y, x] = True
    return bg


def subject_bbox(opaque: np.ndarray) -> tuple[int, int, int, int]:
    """Ro(): bounding box of opaque pixels as (left, top, right, bottom) inclusive."""
    ys, xs = np.nonzero(opaque)
    return int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())


def ceil32(v: int) -> int:
    return max(32, ((v + 31) // 32) * 32)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--input", required=True)
    ap.add_argument("--out", required=True, help="upscaled (model-facing) PNG")
    ap.add_argument("--out-1x", help="also write the 1x frame-size PNG")
    ap.add_argument("--frame", default="64x64", help="logical frame size WxH (default 64x64, the in-game frame)")
    ap.add_argument("--scale", type=int, default=8, help="nearest-neighbour upscale factor (default 8)")
    ap.add_argument("--background-tolerance", type=float, default=24.0)
    ap.add_argument("--internal-background-min-pixels", type=int, default=20)
    ap.add_argument("--drop-color", default="", help="extra colour to remove, e.g. 113,4,107 (the baked shadow)")
    ap.add_argument("--drop-tolerance", type=float, default=24.0)
    ap.add_argument("--background-color", default="", help="canvas fill, default = detected key colour")
    ap.add_argument("--offset-x", type=int, default=0)
    ap.add_argument("--offset-y", type=int, default=0)
    ap.add_argument("--anchor", choices=["center", "bottom"], default="center",
                    help="vertical placement: centre the subject or keep a bottom margin")
    ap.add_argument("--bottom-margin", type=int, default=11)
    args = ap.parse_args()

    src = np.array(Image.open(args.input).convert("RGBA"))
    h, w = src.shape[:2]
    transparent = has_transparency(src)
    bg_mask = np.zeros((h, w), dtype=bool)
    key = edge_key_color(src[..., :3])
    if not transparent:  # no alpha channel in use -> remove the flat background like the site does
        bg_mask = flood_key_from_edges(src[..., :3], key, args.background_tolerance)
        bg_mask = small_holes(src[..., :3], bg_mask, args.internal_background_min_pixels)
    if args.drop_color:
        drop = [int(v) for v in args.drop_color.split(",")]
        dropped = channel_distance(src[..., :3], drop) <= args.drop_tolerance
        # only drop-colour pixels connected to the background are removed (keeps same-coloured art safe)
        bg_mask |= _connected_to(dropped, bg_mask)
    subject = ~bg_mask
    l, t, r, b = subject_bbox(subject)
    print(f"source        : {w}x{h}, transparency={transparent}, key={tuple(key)}")
    print(f"subject bbox  : x {l}-{r}, y {t}-{b}  -> {r - l + 1}x{b - t + 1} px")

    fw, fh = (int(v) for v in args.frame.lower().split("x"))
    fill = tuple(int(v) for v in args.background_color.split(",")) if args.background_color else tuple(key)
    canvas = np.zeros((fh, fw, 3), dtype=np.uint8)
    canvas[:] = fill
    sub = src[t:b + 1, l:r + 1, :3].copy()
    sub[bg_mask[t:b + 1, l:r + 1]] = 0
    sub_alpha = np.where(bg_mask[t:b + 1, l:r + 1], 0, 255).astype(np.uint8)
    cut = np.dstack([sub, sub_alpha])
    sh, sw = cut.shape[:2]
    if sh > fh or sw > fw:
        raise SystemExit(f"subject {sw}x{sh} does not fit the {fw}x{fh} frame")
    x0 = (fw - sw) // 2 + args.offset_x
    y0 = ((fh - sh) // 2 if args.anchor == "center" else fh - args.bottom_margin - sh) + args.offset_y
    if x0 < 0 or y0 < 0 or x0 + sw > fw or y0 + sh > fh:
        raise SystemExit("offset pushes the subject out of the frame")
    dst = canvas[y0:y0 + sh, x0:x0 + sw]
    a = cut[..., 3:4] > 0
    dst[a[..., 0]] = cut[..., :3][a[..., 0]]
    print(f"frame         : {fw}x{fh}, fill={fill}, subject placed at x0={x0}, y0={y0}")
    print(f"foot baseline : y={y0 + sh - 1} (bottom margin {fh - (y0 + sh)} px), headroom {y0} px")

    frame = Image.fromarray(canvas, "RGB")
    big = frame.resize((fw * args.scale, fh * args.scale), Image.Resampling.NEAREST)
    big.save(args.out)
    if args.out_1x:
        frame.save(args.out_1x)
    # transparent cutout for later palette / alignment work
    cutout_path = args.out.rsplit(".", 1)[0] + "_cutout.png"
    Image.fromarray(cut, "RGBA").save(cutout_path)
    print(f"wrote         : {args.out} ({big.width}x{big.height})" + (f", {args.out_1x}" if args.out_1x else "") + f", {cutout_path}")


def _connected_to(dropped: np.ndarray, bg: np.ndarray) -> np.ndarray:
    """Drop-colour pixels reachable from the background through drop-colour pixels (8-neighbourhood)."""
    h, w = bg.shape
    padded_bg = np.pad(bg, 1, constant_values=False)
    near_bg = np.zeros_like(bg)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            near_bg |= padded_bg[1 + dy:1 + dy + h, 1 + dx:1 + dx + w]
    out = dropped & near_bg
    q: deque[tuple[int, int]] = deque(zip(*np.nonzero(out)))
    padded_drop = np.pad(dropped, 1, constant_values=False)
    while q:
        y, x = q.popleft()
        for ny in (y - 1, y, y + 1):
            for nx in (x - 1, x, x + 1):
                if 0 <= ny < h and 0 <= nx < w and dropped[ny, nx] and not out[ny, nx]:
                    out[ny, nx] = True
                    q.append((ny, nx))
    return out


if __name__ == "__main__":
    main()
