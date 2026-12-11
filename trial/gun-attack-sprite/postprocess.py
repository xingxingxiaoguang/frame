#!/usr/bin/env python3
"""postprocess.py - turn a raw sprite sheet into game-ready frames.

Local port of the frameronin 自由序列 one-click pipeline
(frameronin-free-sequence/docs/post-process.md §3, §4, §5, §8, §10), plus the re-grid step that the
site leaves to its server / 缩放 tool:

  0. regrid    : split the sheet into cells, re-grid every cell to the sprite's native pixel size
                 (block size + per-frame phase search, per-block majority vote) and place it on
                 the in-game frame at the reference anchor (feet on the baseline)
  1. detect    : key colour = mode colour on the four edges of every frame            (§8.3 T())
  2. matte     : chroma key tolerance 35 / smoothness 34 / spill 75                    (§3.1 q())
  3. edges     : edge cleanup radius 2 / strength 80 / alpha cutoff 24 / remove isolated (§4 _())
  4. quantize  : nearest palette colour, no dither, binary alpha, threshold 128        (§5.2 x())
  5. encode    : sheet PNG, GIF (GIF89a, dispose 2, infinite loop), Aseprite-style JSON (§10.3, §10.5)

The palette is built "reference first": the colours of the supplied reference sprite are kept
exactly, so the new animation shares the palette of the existing sprite; frequent colours that
are far from all of them (gun, muzzle flash, smoke, casing) fill the remaining slots.

Usage:
  python3 postprocess.py --sheet raw/sheet_v1.png --reference work/reference_x8_cutout.png \
      --name attack_shoot --out export
"""
import argparse
import json
import math
import os
import sys
from collections import deque

import numpy as np
from PIL import Image

SITE_DEFAULTS = dict(tolerance=35, smoothness=34, spill=75, colors=64, threshold=128,
                     radius=2, strength=80, alpha_cutoff=24)


# --------------------------------------------------------------------------------------------
# colour helpers
# --------------------------------------------------------------------------------------------
def wdist(a, b):
    """image-q `euclidean-bt709`: sqrt(.2126 dR^2 + .7152 dG^2 + .0722 dB^2)."""
    a = np.asarray(a, dtype=np.float64)
    b = np.asarray(b, dtype=np.float64)
    d = a - b
    return np.sqrt(0.2126 * d[..., 0] ** 2 + 0.7152 * d[..., 1] ** 2 + 0.0722 * d[..., 2] ** 2)


def nearest_palette(rgb, palette):
    """Index of the nearest palette colour for every pixel (last axis = RGB)."""
    shape = rgb.shape[:-1]
    flat = np.asarray(rgb, dtype=np.float64).reshape(-1, 3)
    out = np.empty(len(flat), dtype=np.int32)
    chunk = max(1, (1 << 22) // max(1, len(palette)) // 8)
    for s in range(0, len(flat), chunk):
        d = wdist(flat[s:s + chunk, None, :], palette[None, :, :])
        out[s:s + chunk] = d.argmin(axis=1)
    return out.reshape(shape)


def rgbdist(a, b):
    """chromaKey.js `I`: plain RGB Euclidean distance."""
    d = np.asarray(a, dtype=np.float64) - np.asarray(b, dtype=np.float64)
    return np.sqrt((d * d).sum(axis=-1))


# --------------------------------------------------------------------------------------------
# 1. detect key colour  (pixelCreationOneClick.js T())
# --------------------------------------------------------------------------------------------
def detect_key_color(cells, alpha=None):
    """Mode colour (5-6-5 buckets) of up to 32 samples on each of the four edges of every frame."""
    buckets = {}
    for i, cell in enumerate(cells):
        h, w = cell.shape[:2]
        edges = [cell[0, :, :], cell[h - 1, :, :], cell[:, 0, :], cell[:, w - 1, :]]
        for edge in edges:
            n = min(32, len(edge))
            for k in range(n):
                j = (k * len(edge)) // n
                if alpha is not None and alpha[i][j] < 240:
                    continue
                r, g, b = (int(v) for v in edge[j])
                key = (r >> 3) << 10 | (g >> 3) << 5 | (b >> 3)
                acc = buckets.setdefault(key, [0, 0, 0, 0])
                acc[0] += r
                acc[1] += g
                acc[2] += b
                acc[3] += 1
    if not buckets:
        return None
    best = max(buckets.values(), key=lambda v: v[3])
    return np.array([round(best[0] / best[3]), round(best[1] / best[3]), round(best[2] / best[3])], dtype=np.float64)


# --------------------------------------------------------------------------------------------
# 2. chroma key  (chromaKey.js q())
# --------------------------------------------------------------------------------------------
def chroma_key(rgb, key, tolerance, smoothness, spill):
    """Returns (alpha 0-255, despilled rgb). Formulas follow chromaKey.js:1-32."""
    f = tolerance / 100 * 100
    x = 50 + smoothness / 100 * 120
    i = spill / 100
    I = rgbdist(rgb, key)
    m = np.clip((I - f) / x, 0.0, 1.0)
    m = np.where(I <= f, 0.0, m)
    alpha = np.rint(m * 255.0)
    out = rgb.astype(np.float64).copy()
    if spill > 0:
        p = np.maximum(0.0, I - f)
        M = np.minimum(1.0, p / max(1.0, i * 120)) ** 1.5
        R, G, B = out[..., 0], out[..., 1], out[..., 2]
        k = R * .2126 + G * .7152 + B * .0722
        C = k * (1 - M) + R * M
        y = k * (1 - M) + G * M
        b = k * (1 - M) + B * M
        K = np.minimum(1.0, i * (1.2 - M * .4))
        if key[1] >= key[0] and key[1] >= key[2]:          # key is green dominant
            sel = (G >= R) & (G >= B) & (G > np.maximum(R, B))
            D = (C + b) / 2
            y = np.where(sel, y - K * (y - D), y)
        if key[2] >= key[0] and key[1] >= key[2]:          # (as coded in chromaKey.js:23)
            sel = (B >= R) & (G >= B) & (B > np.maximum(R, G))
            D = (C + y) / 2
            b = np.where(sel, b - K * (b - D), b)
        mixed = np.stack([C, y, b], axis=2)
        out = np.where((m > 0)[..., None], mixed, out)
        out = np.clip(np.rint(out), 0, 255)
    return alpha.astype(np.int32), out


# --------------------------------------------------------------------------------------------
# palette
# --------------------------------------------------------------------------------------------
def reference_palette(path):
    im = np.array(Image.open(path).convert("RGBA"))
    px = im[im[..., 3] > 0][:, :3]
    colors, counts = np.unique(px, axis=0, return_counts=True)
    order = np.argsort(-counts)
    return colors[order].astype(np.float64), counts[order]


def is_key_tinted(c, key=None):
    """Skin/brown blended with the magenta key turns pink: red far above green and blue not below it.
    No colour of the reference (and no steel / flash / brass colour) has that shape."""
    r, g, b = (float(v) for v in c[:3])
    return r > g + 40 and b > g


def build_palette(fg_rgb, ref_colors, colors, merge_radius, seed=0, unexplained=14.0, min_share=0.0005):
    """Reference colours first. The pixels that no reference colour explains (distance >
    `unexplained`: gun steel, muzzle flash, brass, smoke) are median-cut on their own and their
    heavy clusters are appended while they stay `merge_radius` away from every colour so far."""
    palette = [tuple(int(v) for v in c) for c in ref_colors]
    extra_info = []
    if len(fg_rgb) and len(palette) < colors:
        d_ref = wdist(fg_rgb[:, None, :], np.array(palette, dtype=np.float64)[None, :, :]).min(axis=1)
        rest = fg_rgb[d_ref > unexplained]
        info = [f"{100 * len(rest) / len(fg_rgb):.1f}% of fg pixels unexplained by reference"]
        if len(rest):
            sample = rest
            if len(sample) > 200000:
                sample = sample[np.random.default_rng(seed).choice(len(sample), 200000, replace=False)]
            k = max(8, colors - len(palette))
            q = Image.fromarray(sample.reshape(-1, 1, 3).astype(np.uint8), "RGB").quantize(
                colors=k, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
            pal = np.array(q.getpalette()[:k * 3], dtype=np.float64).reshape(-1, 3)
            counts = np.bincount(np.array(q).ravel(), minlength=k)
            for idx in np.argsort(-counts):
                if counts[idx] == 0 or len(palette) >= colors:
                    break
                c = pal[idx]
                if counts[idx] < min_share * len(fg_rgb) or is_key_tinted(c):
                    continue
                dmin = min(float(wdist(c, p)) for p in palette)
                if dmin > merge_radius:
                    palette.append(tuple(int(round(v)) for v in c))
                    extra_info.append((palette[-1], int(counts[idx]), round(dmin, 1)))
        print("   " + ", ".join(info))
    return np.array(palette, dtype=np.float64), extra_info


# --------------------------------------------------------------------------------------------
# 0. re-grid: block size + phase search + per-block majority vote
# --------------------------------------------------------------------------------------------
def masked_box_blur(rgb, mask, radius):
    """Mean of the foreground colours inside a (2r+1)^2 window; grain inside the chunky blocks of the
    source would otherwise flip the palette label of single raw pixels and make the per-block vote
    flicker from frame to frame."""
    if radius <= 0:
        return rgb
    m = mask.astype(np.float64)
    ii = np.pad(m, ((1, 0), (1, 0))).cumsum(0).cumsum(1)          # integral images are (H+1) x (W+1)
    num = [np.pad(rgb[..., c] * m, ((1, 0), (1, 0))).cumsum(0).cumsum(1) for c in range(3)]
    H, W = m.shape

    def win(integral, r):
        y0 = np.clip(np.arange(H) - r, 0, H)
        y1 = np.clip(np.arange(H) + r + 1, 0, H)
        x0 = np.clip(np.arange(W) - r, 0, W)
        x1 = np.clip(np.arange(W) + r + 1, 0, W)
        return (integral[y1][:, x1] - integral[y0][:, x1] - integral[y1][:, x0] + integral[y0][:, x0])

    den = np.maximum(win(ii, radius), 1e-6)
    return np.stack([win(n, radius) / den for n in num], axis=2)


class Regridder:
    def __init__(self, rgb, fg, palette):
        self.fg = fg
        self.idx = np.full(fg.shape, -1, dtype=np.int32)
        if fg.any():
            self.idx[fg] = nearest_palette(rgb[fg], palette)
        self.n_pal = len(palette)
        self.H, self.W = fg.shape
        self._xs = np.arange(self.W, dtype=np.float64)
        self._ys = np.arange(self.H, dtype=np.float64)
        self.fg_sel = fg.ravel()
        self.fg_idx = self.idx.ravel()[self.fg_sel]

    def bins(self, phx, phy, b):
        bx = np.floor((self._xs - phx) / b).astype(np.int64)
        by = np.floor((self._ys - phy) / b).astype(np.int64)
        return bx - bx.min(), by - by.min()          # 0-based, contiguous: every bin holds pixels

    def purity(self, phx, phy, b):
        bx, by = self.bins(phx, phy, b)
        nbx, nby = bx.max() + 1, by.max() + 1
        nb = nbx * nby
        bin_id = (by[:, None] * nbx + bx[None, :]).ravel()[self.fg_sel]
        comb = self.fg_idx * nb + bin_id
        hist = np.bincount(comb, minlength=self.n_pal * nb).reshape(self.n_pal, nb)
        total = hist.sum(axis=0)
        nz = total > 0
        return float(hist.max(axis=0)[nz].sum() / total[nz].sum())

    def search_phase(self, b, steps=6, fine=24):
        coarse = -b + np.arange(steps) * (b / steps)
        best, best_score = (-b, -b), -1.0
        for phx in coarse:
            for phy in coarse:
                s = self.purity(phx, phy, b)
                if s > best_score:
                    best, best_score = (float(phx), float(phy)), s
        cx, cy = best
        span = b / steps
        grid = np.arange(-fine // 2, fine // 2 + 1) * (2 * span / fine)
        for phx in cx + grid:
            for phy in cy + grid:
                s = self.purity(phx, phy, b)
                if s > best_score:
                    best, best_score = (float(phx), float(phy)), s
        return best[0], best[1], best_score

    def sample(self, phx, phy, b, min_coverage):
        bx, by = self.bins(phx, phy, b)
        nbx, nby = bx.max() + 1, by.max() + 1
        nb = nbx * nby
        bin_all = (by[:, None] * nbx + bx[None, :]).ravel()
        bin_fg = bin_all[self.fg_sel]
        comb = self.fg_idx * nb + bin_fg
        hist = np.bincount(comb, minlength=self.n_pal * nb).reshape(self.n_pal, nb)
        total_all = np.bincount(bin_all, minlength=nb)
        total = hist.sum(axis=0)
        winner = hist.argmax(axis=0)
        coverage = total / np.maximum(total_all, 1)
        art = np.where(coverage >= min_coverage, winner, -1).reshape(nby, nbx)
        cov = coverage.reshape(nby, nbx)
        return art, cov, hist.reshape(self.n_pal, nby, nbx), total_all.reshape(nby, nbx)


def search_common_phase(regridders, b, steps=16, fine=17):
    """One lattice phase for every frame (summed purity), so static parts are sampled identically
    in all frames. The source has no strict lattice (blocks of 5 and 6 px, grain), so a per-frame
    search would jump between equally good phases and make the sprite shimmer."""
    grid = -b + np.arange(steps) * (b / steps)
    total = np.zeros((steps, steps))
    for rg in regridders:
        for i, phx in enumerate(grid):
            for j, phy in enumerate(grid):
                total[i, j] += rg.purity(phx, phy, b)
    i, j = np.unravel_index(total.argmax(), total.shape)
    cx, cy = grid[i], grid[j]
    span = b / steps
    off = np.arange(-fine // 2, fine // 2 + 1) * (2 * span / fine)
    best, best_score = (float(cx), float(cy)), -1.0
    for phx in cx + off:
        for phy in cy + off:
            sc = sum(rg.purity(phx, phy, b) for rg in regridders)
            if sc > best_score:
                best, best_score = (float(phx), float(phy)), sc
    return best[0], best[1], best_score / len(regridders)


def feet_row(art, min_px=2):
    """Lowest art row that still holds foreground (the planted feet)."""
    rows = np.nonzero((art >= 0).sum(axis=1) >= min_px)[0]
    return int(rows.max()) if len(rows) else None


# --------------------------------------------------------------------------------------------
# temporal hysteresis: a block keeps the label it had in the previous frame unless the new
# evidence is clearly stronger. The model re-renders "identical" frames with slightly different
# block shades; without this, ~20 % of the blocks toggle between neighbouring palette colours
# every frame (boiling).
# --------------------------------------------------------------------------------------------
def shift2d(a, dy, dx, fill=0):
    """out[r, c] = a[r + dy, c + dx] (fill outside), i.e. moves content by (-dy, -dx)."""
    out = np.full(a.shape, fill, dtype=a.dtype)
    h, w = a.shape
    r0, r1 = max(0, -dy), min(h, h - dy)
    c0, c1 = max(0, -dx), min(w, w - dx)
    if r1 > r0 and c1 > c0:
        out[r0:r1, c0:c1] = a[r0 + dy:r1 + dy, c0 + dx:c1 + dx]
    return out


def temporal_hysteresis(arts, covs, hists, tall, offs, margin, cov_margin, min_coverage):
    out = [arts[0].copy()]
    changed = 0
    for f in range(1, len(arts)):
        art, cov, hist = arts[f].copy(), covs[f], hists[f]
        py, px = offs[f - 1]
        cy, cx = offs[f]
        dy, dx = cy - py, cx - px                      # art_f[r, c] <-> art_{f-1}[r + dy, c + dx]
        prev = shift2d(out[-1], dy, dx, fill=-1)
        prev_hist = np.stack([shift2d(h, dy, dx, fill=0) for h in hists[f - 1]])
        tot = hist.sum(axis=0)
        share = hist / np.maximum(tot, 1)[None]
        winner = hist.argmax(axis=0)
        best = share.max(axis=0)
        cur_fg = cov >= min_coverage
        prev_fg = prev >= 0
        # both foreground: follow the new winner only when it clearly beats the previous label
        both = cur_fg & prev_fg
        prev_share = np.where(both, share[prev.clip(0), np.arange(art.shape[0])[:, None], np.arange(art.shape[1])[None, :]], 0.0)
        keep = both & (winner != prev) & (best < prev_share + margin)
        art[keep] = prev[keep]
        # previous background, now (weakly) foreground: stay empty
        art[cur_fg & ~prev_fg & (cov < min_coverage + cov_margin)] = -1
        # previous foreground, now (weakly) background: keep the best available colour
        back = prev_fg & ~cur_fg & (cov >= min_coverage - cov_margin) & (tot > 0)
        art[back] = winner[back]
        changed += int((keep | (cur_fg & ~prev_fg & (cov < min_coverage + cov_margin)) | back).sum())
        out.append(art)
    return out, changed


# --------------------------------------------------------------------------------------------
# 3. edge cleanup  (95181743f1f5ca37__pixelCreationEdgeCleanup.js _())
# --------------------------------------------------------------------------------------------
def edge_cleanup(src, radius=2, strength=80, alpha_cutoff=24, remove_isolated=True):
    n = np.ascontiguousarray(src.astype(np.uint8))
    o, e = n.shape[0], n.shape[1]                       # height, width
    s = max(0, min(100, strength)) / 100
    if not s:
        return n.copy()
    A = max(1, min(4, round(radius)))
    D = max(0, min(128, round(alpha_cutoff)))
    I = A + 2
    flat = n.reshape(-1)
    a = np.zeros(e * o, dtype=np.int64)
    for r in range(o):
        for f in range(e):
            t = r * e + f
            a[t] = min(I, f + 1, r + 1, e - f, o - r) if flat[t * 4 + 3] else 0
            if f:
                a[t] = min(a[t], a[t - 1] + 1)
            if r:
                a[t] = min(a[t], a[t - e] + 1)
                if f:
                    a[t] = min(a[t], a[t - e - 1] + 1)
                if f + 1 < e:
                    a[t] = min(a[t], a[t - e + 1] + 1)
    for r in range(o - 1, -1, -1):
        for f in range(e - 1, -1, -1):
            t = r * e + f
            if f + 1 < e:
                a[t] = min(a[t], a[t + 1] + 1)
            if r + 1 < o:
                a[t] = min(a[t], a[t + e] + 1)
                if f:
                    a[t] = min(a[t], a[t + e - 1] + 1)
                if f + 1 < e:
                    a[t] = min(a[t], a[t + e + 1] + 1)

    def isolated(idx):
        comp = [idx]
        i = 0
        while i < len(comp):
            m, h = comp[i] % e, comp[i] // e
            for v in (-1, 0, 1):
                for c in (-1, 0, 1):
                    hh, ii = m + c, h + v
                    mm = ii * e + hh
                    if hh < 0 or ii < 0 or hh >= e or ii >= o or not flat[mm * 4 + 3] or mm in comp:
                        continue
                    comp.append(mm)
                    if len(comp) > 2:
                        return False
            i += 1
        return True

    out = n.copy()
    of = out.reshape(-1)
    for r in range(o):
        for f in range(e):
            t = r * e + f
            m = t * 4
            h = int(flat[m + 3])
            if not h or a[t] > A:
                continue
            if h <= D or (remove_isolated and isolated(t)):
                of[m + 3] = round(h * (1 - s)) & 255
                if of[m + 3] == 0:
                    of[m:m + 3] = 0
                continue
            v, C, H = int(flat[m]), int(flat[m + 1]), int(flat[m + 2])
            i = max(0, C - max(v, H))
            M, S, U = -1, math.inf, 0
            for d in range(-I, I + 1):
                for y in range(-I, I + 1):
                    j, W = f + y, r + d
                    if j < 0 or W < 0 or j >= e or W >= o or (y == 0 and d == 0):
                        continue
                    L = W * e + j
                    p = L * 4
                    if not flat[p + 3]:
                        continue
                    q = v - int(flat[p])
                    N = C - int(flat[p + 1])
                    c = H - int(flat[p + 2])
                    if abs(y) <= 1 and abs(d) <= 1 and q * q + N * N + c * c < 400:
                        U += 1
                    if a[L] <= a[t] or flat[p + 3] < 224:
                        continue
                    g = max(0, int(flat[p + 1]) - max(int(flat[p]), int(flat[p + 2])))
                    P = y * y + d * d + (q * q + (C - i - int(flat[p + 1])) ** 2 + c * c) / 1600 + g / 12
                    if P < S:
                        S, M = P, p
            if M < 0:
                continue
            F = h >= 224 and max(v, C, H) < 64
            E = max(0, int(flat[M + 1]) - max(int(flat[M]), int(flat[M + 2])))
            if F:
                if i > E + 6:
                    of[m + 1] = round(C - (i - E) * s) & 255   # C is a python int here
                continue
            if not (h >= 250 and U >= 2 and i <= E + 12):
                for d in range(3):
                    of[m + d] = round(int(flat[m + d]) + (int(flat[M + d]) - int(flat[m + d])) * s) & 255
    return out


# --------------------------------------------------------------------------------------------
# 4. quantize  (pixelCreationQuantize.js x())
# --------------------------------------------------------------------------------------------
def quantize(rgba, palette, threshold):
    out = rgba.astype(np.uint8).copy()
    a = out[..., 3]
    a = np.where((a > 0) & (a >= threshold), 255, 0).astype(np.uint8)
    out[..., 3] = a
    fg = a > 0
    out[~fg] = 0
    idx = np.full(a.shape, -1, dtype=np.int32)
    if fg.any():
        idx[fg] = nearest_palette(out[fg][:, :3].astype(np.float64), palette)
        out[fg, :3] = palette[idx[fg]].astype(np.uint8)
    return out, idx


# --------------------------------------------------------------------------------------------
# 5. encode
# --------------------------------------------------------------------------------------------
def write_gif(path, frames_idx, palette, delay_ms, loop=0, dispose=2, scale=1):
    n = len(palette)
    trans = n if n < 256 else 255
    pal = [tuple(int(v) for v in c) for c in palette]
    pal.append((0, 0, 0))                                  # reserved transparent slot
    pal_bytes = b"".join(bytes(c) for c in pal) + bytes(768 - 3 * len(pal))
    pims = []
    for fr in frames_idx:
        data = np.where(fr < 0, trans, fr).astype(np.uint8)
        p = Image.fromarray(data, "P")
        p.putpalette(pal_bytes)
        if scale != 1:
            p = p.resize((p.width * scale, p.height * scale), Image.Resampling.NEAREST)
        pims.append(p)
    pims[0].save(path, save_all=True, append_images=pims[1:], duration=delay_ms, loop=loop,
                 transparency=trans, disposal=dispose, optimize=False)


def gif_matches(path, rgbs, fw, fh):
    """True when every GIF frame decodes to exactly the pixels of the RGBA frames it was written from."""
    g = Image.open(path)
    if g.size != (fw, fh) or g.n_frames != len(rgbs):
        return False
    for k, (rgba, _) in enumerate(rgbs):
        g.seek(k)
        if not np.array_equal(np.array(g.convert("RGBA")), rgba):
            return False
    return True


def named_export_json(name, frame_count, cols, fw, fh, delay_ms, image=None):
    rows = math.ceil(frame_count / cols)
    return {
        "frames": [
            {
                "filename": f"{name}_{i:03d}",
                "frame": {"x": (i % cols) * fw, "y": (i // cols) * fh, "w": fw, "h": fh},
                "rotated": False,
                "trimmed": False,
                "spriteSourceSize": {"x": 0, "y": 0, "w": fw, "h": fh},
                "sourceSize": {"w": fw, "h": fh},
                "duration": delay_ms,
            }
            for i in range(frame_count)
        ],
        "meta": {
            "app": "FrameRonin",
            "version": "1",
            "image": image or f"{name}.png",
            "format": "RGBA8888",
            "size": {"w": cols * fw, "h": rows * fh},
            "scale": "1",
            "frameTags": [{"name": name, "from": 0, "to": frame_count - 1, "direction": "forward"}],
        },
    }


def write_preview_html(path, sheet_path, frames_meta, fw, fh, delay_ms, name):
    """Self-contained page (sheet embedded as a data URI) that plays the sequence in a browser."""
    import base64
    uri = "data:image/png;base64," + base64.b64encode(open(sheet_path, "rb").read()).decode("ascii")
    rects = [[f["frame"]["x"], f["frame"]["y"], f["frame"]["w"], f["frame"]["h"]] for f in frames_meta]
    html = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>__NAME__ - sequence preview</title>
<style>
 body{margin:0;background:#1b1b20;color:#ddd;font:14px/1.5 system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px}
 canvas{image-rendering:pixelated;background:#34343c}
 canvas.checker{background-image:conic-gradient(#3c3c46 25%,#2a2a32 0 50%,#3c3c46 0 75%,#2a2a32 0);background-size:16px 16px}
 canvas.magenta{background:#fd03fb}
 .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}
 button,select{background:#2c2c34;color:#eee;border:1px solid #555;border-radius:6px;padding:6px 10px;font:inherit}
 input[type=range]{width:360px}
 code{color:#9cf}
</style></head><body>
<h3 style="margin:0">__NAME__ <code>__N__</code> frames &times; <code>__FW__x__FH__</code> @ <code>__DELAY__</code> ms</code></h3>
<canvas id="c" class="checker"></canvas>
<div class="row">
 <button id="play">pause</button>
 <input id="scrub" type="range" min="0" max="__NMAX__" value="0">
 <span id="info"></span>
</div>
<div class="row">
 scale <select id="scale"><option>1</option><option>2</option><option selected>4</option><option>8</option></select>
 background <select id="bg"><option value="checker" selected>checker</option><option value="dark">dark</option><option value="magenta">magenta</option></select>
</div>
<script>
const FRAMES=__RECTS__, DELAY=__DELAY__, FW=__FW__, FH=__FH__;
const img=new Image(); img.src="__URI__";
const c=document.getElementById("c"), ctx=c.getContext("2d");
let i=0, playing=true, last=0, scale=4;
function layout(){c.width=FW*scale;c.height=FH*scale;ctx.imageSmoothingEnabled=false;draw()}
function draw(){const [x,y,w,h]=FRAMES[i];ctx.clearRect(0,0,c.width,c.height);
 if(img.complete&&img.naturalWidth)ctx.drawImage(img,x,y,w,h,0,0,w*scale,h*scale);
 document.getElementById("scrub").value=i;
 document.getElementById("info").textContent="frame "+(i+1)+" / "+FRAMES.length;}
function tick(t){if(playing&&t-last>=DELAY){last=t;i=(i+1)%FRAMES.length;draw()}requestAnimationFrame(tick)}
document.getElementById("play").onclick=e=>{playing=!playing;e.target.textContent=playing?"pause":"play"};
document.getElementById("scrub").oninput=e=>{playing=false;document.getElementById("play").textContent="play";i=+e.target.value;draw()};
document.getElementById("scale").onchange=e=>{scale=+e.target.value;layout()};
document.getElementById("bg").onchange=e=>{c.className=e.target.value==="checker"?"checker":"";c.style.background=e.target.value==="dark"?"#1b1b20":e.target.value==="magenta"?"#fd03fb":""};
layout();requestAnimationFrame(tick);
</script></body></html>
"""
    rep = {"__NAME__": name, "__N__": str(len(rects)), "__NMAX__": str(len(rects) - 1), "__FW__": str(fw),
           "__FH__": str(fh), "__DELAY__": str(delay_ms), "__RECTS__": json.dumps(rects), "__URI__": uri}
    for k, v in rep.items():
        html = html.replace(k, v)
    with open(path, "w", encoding="utf-8") as fp:
        fp.write(html)


def parse_selection(spec, total):
    """'1-24', '1,3,5-9', 'all' -> 1-based frame numbers."""
    if not spec or spec.lower() == "all":
        return list(range(1, total + 1))
    out = []
    for part in spec.split(","):
        part = part.strip()
        if "-" in part:
            a, b = (int(v) for v in part.split("-", 1))
            out.extend(range(a, b + 1))
        elif part:
            out.append(int(part))
    bad = [v for v in out if not 1 <= v <= total]
    if bad or not out:
        raise SystemExit(f"invalid --select {spec!r}")
    return out


# --------------------------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--sheet", required=True)
    ap.add_argument("--cols", type=int, default=6)
    ap.add_argument("--rows", type=int, default=4)
    ap.add_argument("--name", default="attack_shoot")
    ap.add_argument("--out", default="export")
    ap.add_argument("--reference", default="work/reference_x8_cutout.png", help="cut-out reference sprite (its colours seed the palette)")
    ap.add_argument("--art-cell", type=float, default=48.87,
                    help="native sprite pixels per sheet cell; 256/48.87 = 5.238 px per art pixel")
    ap.add_argument("--frame", default="64x64")
    ap.add_argument("--anchor-x", type=float, default=31.5, help="frame column of the body centre")
    ap.add_argument("--baseline", type=int, default=52, help="frame row of the feet")
    ap.add_argument("--align-y", choices=["feet", "none"], default="feet")
    ap.add_argument("--align-x", choices=["feet", "none"], default="none")
    ap.add_argument("--smooth", type=int, default=0, help="masked box blur radius in raw px before the palette vote (0 = off; blurring mixes edge colours and increases flicker)")
    ap.add_argument("--min-coverage", type=float, default=0.5)
    ap.add_argument("--phase", default="global", help="global (one lattice phase for all frames) | per-frame | <phx>,<phy>")
    ap.add_argument("--key-color", default="auto", help="auto | none | #rrggbb")
    ap.add_argument("--tolerance", type=int, default=SITE_DEFAULTS["tolerance"])
    ap.add_argument("--smoothness", type=int, default=SITE_DEFAULTS["smoothness"])
    ap.add_argument("--spill", type=int, default=SITE_DEFAULTS["spill"])
    ap.add_argument("--colors", type=int, default=SITE_DEFAULTS["colors"])
    ap.add_argument("--merge-radius", type=float, default=22.0, help="min distance of a new colour to all existing ones")
    ap.add_argument("--unexplained", type=float, default=14.0, help="reference distance above which a pixel counts as a new colour")
    ap.add_argument("--threshold", type=int, default=SITE_DEFAULTS["threshold"])
    ap.add_argument("--hysteresis", type=float, default=0.25,
                    help="label share a new colour must beat the previous frame's label by (0 = off)")
    ap.add_argument("--hysteresis-cov", type=float, default=0.10, help="coverage slack for foreground/background flips")
    ap.add_argument("--no-edge-cleanup", action="store_true")
    ap.add_argument("--select", default="all", help="frames to keep, e.g. 1-20 or 1,3,5-9")
    ap.add_argument("--delay-ms", type=int, default=40)
    ap.add_argument("--out-cols", type=int, default=0, help="columns of the exported sheet (0 = automatic)")
    ap.add_argument("--preview-scale", type=int, default=4)
    args = ap.parse_args()

    fh, fw = (int(v) for v in args.frame.lower().split("x"))
    os.makedirs(args.out, exist_ok=True)
    frames_dir = os.path.join(args.out, f"{args.name}_frames")
    os.makedirs(frames_dir, exist_ok=True)

    src = Image.open(args.sheet)
    has_alpha = src.mode in ("RGBA", "LA") and src.getchannel("A").getextrema()[0] < 255
    rgb_all = np.array(src.convert("RGB")).astype(np.float64)
    H, W = rgb_all.shape[:2]
    if W % args.cols or H % args.rows:
        raise SystemExit(f"sheet {W}x{H} is not divisible by {args.cols}x{args.rows}")
    cw, ch = W // args.cols, H // args.rows
    total = args.cols * args.rows
    print(f"sheet {W}x{H}, {args.cols}x{args.rows} cells of {cw}x{ch}, alpha={has_alpha}")

    # ---- cells + matte -----------------------------------------------------------------------
    cells = [rgb_all[(f // args.cols) * ch:(f // args.cols + 1) * ch, (f % args.cols) * cw:(f % args.cols + 1) * cw]
             for f in range(total)]
    if has_alpha:
        alpha_all = np.array(src.getchannel("A")).astype(np.int32)
        alphas = [alpha_all[(f // args.cols) * ch:(f // args.cols + 1) * ch, (f % args.cols) * cw:(f % args.cols + 1) * cw]
                  for f in range(total)]
        despilled = cells
        key = None
        print("sheet already has transparency: chroma key skipped")
    else:
        key = None
        if args.key_color.lower() == "none":
            raise SystemExit("--key-color none needs a sheet with an alpha channel")
        if args.key_color.lower() == "auto":
            key = detect_key_color(cells)
        else:
            key = np.array([int(args.key_color.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)
        alphas, despilled = [], []
        for cell in cells:
            a, d = chroma_key(cell, key, args.tolerance, args.smoothness, args.spill)
            alphas.append(a)
            despilled.append(d)
        print(f"key colour {tuple(int(v) for v in key)}  chroma {args.tolerance}/{args.smoothness}/{args.spill}")

    fgs = [a >= args.threshold for a in alphas]            # what survives binary alpha
    for f, fg in enumerate(fgs):                            # matte runs on the raw cell, before re-gridding
        pass
    b = cw / args.art_cell
    print(f"re-grid: {args.art_cell} sprite px per cell -> block {b:.3f} px")

    # ---- palette -----------------------------------------------------------------------------
    ref_colors, ref_counts = reference_palette(args.reference)
    fg_px = np.concatenate([d[fg] for d, fg in zip(despilled, fgs)])
    palette, extra_info = build_palette(fg_px, ref_colors, args.colors, args.merge_radius, unexplained=args.unexplained)
    print(f"palette: {len(palette)} colours = {len(ref_colors)} reference + {len(palette) - len(ref_colors)} new")
    for c, n, d in extra_info:
        print(f"   new  {tuple(int(v) for v in c)}  share {100 * n / len(fg_px):5.2f}%  dmin {d}")

    # ---- re-grid every cell ------------------------------------------------------------------
    regridders = [Regridder(masked_box_blur(despilled[f], fgs[f], args.smooth), fgs[f], palette)
                  for f in range(total)]
    if "," in args.phase:
        px, py = (float(v) for v in args.phase.split(","))
        common = (px, py, float("nan"))
    elif args.phase == "per-frame":
        common = None
    else:
        common = search_common_phase(regridders, b)
        print(f"common lattice phase {common[0]:+.3f},{common[1]:+.3f}  mean purity {common[2]:.3f}")
    arts, covs, hists, talls, phases, report = [], [], [], [], [], []
    for f in range(total):
        rg = regridders[f]
        if common is None:
            phx, phy, score = rg.search_phase(b)
        else:
            phx, phy = common[0], common[1]
            score = rg.purity(phx, phy, b)
        art, cov, hist, tall = rg.sample(phx, phy, b, args.min_coverage)
        arts.append(art)
        covs.append(cov)
        hists.append(hist)
        talls.append(tall)
        phases.append((phx, phy))
        report.append({"frame": f + 1, "phase": [round(phx, 3), round(phy, 3)], "purity": round(score, 3)})
    print("phase / purity per frame:", ", ".join(f"{r['frame']}:{r['purity']:.2f}" for r in report))

    # ---- place on the game frame: feet on the baseline, frame-1 boots centre under the anchor ----
    def feet_box(art, rows=5):
        """Lowest foreground row and the centre of the boots in the 5 rows above it."""
        r0 = feet_row(art)
        if r0 is None:
            return None
        band = art[max(0, r0 - rows + 1):r0 + 1]
        xs = np.nonzero((band >= 0).any(axis=0))[0]
        return r0, (xs.min() + xs.max()) / 2

    def offsets(arts):
        box0 = feet_box(arts[0])
        offs = []
        for art in arts:
            box = feet_box(art)
            if args.align_y == "feet" and box:
                oy = args.baseline - box[0]
            else:
                oy = (fh - art.shape[0]) // 2
            if args.align_x == "feet" and box and box0:
                ox = int(round(args.anchor_x - box[1]))
            elif box0:
                ox = int(round(args.anchor_x - box0[1]))
            else:
                ox = (fw - art.shape[1]) // 2
            offs.append((oy, ox))
        return offs

    offs = offsets(arts)
    if args.hysteresis > 0:
        arts, changed = temporal_hysteresis(arts, covs, hists, talls, offs, args.hysteresis,
                                            args.hysteresis_cov, args.min_coverage)
        offs = offsets(arts)
        print(f"temporal hysteresis: {changed} block decisions carried over from the previous frame")
    frames = []
    for f, art in enumerate(arts):
        oy, ox = offs[f]
        canvas = np.full((fh, fw), -1, dtype=np.int32)
        sy, sx = max(0, -oy), max(0, -ox)
        dy, dx = max(0, oy), max(0, ox)
        hh = min(art.shape[0] - sy, fh - dy)
        ww = min(art.shape[1] - sx, fw - dx)
        if hh > 0 and ww > 0:
            canvas[dy:dy + hh, dx:dx + ww] = art[sy:sy + hh, sx:sx + ww]
        report[f].update({"offset": [ox, oy], "feet_row": feet_row(art)})
        frames.append(canvas)
    print("offsets per frame:", ", ".join(f"{r['frame']}:{r['offset']}" for r in report))

    # ---- RGBA, edge cleanup, quantize -------------------------------------------------------
    rgbs = []
    for fr in frames:
        rgba = np.zeros((fh, fw, 4), dtype=np.uint8)
        sel = fr >= 0
        rgba[sel, :3] = palette[fr[sel]].astype(np.uint8)
        rgba[sel, 3] = 255
        if not args.no_edge_cleanup:
            rgba = edge_cleanup(rgba, SITE_DEFAULTS["radius"], SITE_DEFAULTS["strength"],
                                SITE_DEFAULTS["alpha_cutoff"], True)
        rgba, idx = quantize(rgba, palette, args.threshold)
        rgbs.append((rgba, idx))

    sel_frames = parse_selection(args.select, total)
    rgbs = [rgbs[i - 1] for i in sel_frames]
    indices = [idx for _, idx in rgbs]
    used = np.unique(np.concatenate([i[i >= 0] for i in indices])) if indices else np.array([], dtype=int)
    remap = np.full(len(palette), -1, dtype=np.int32)
    remap[used] = np.arange(len(used))
    palette = palette[used]
    indices = [np.where(i < 0, -1, remap[i]) for i in indices]      # remap[-1] would hit the last colour
    print(f"frames kept: {len(indices)}  palette in use: {len(palette)} colours")

    # ---- outputs -----------------------------------------------------------------------------
    name = args.name
    n = len(indices)
    cols = args.out_cols or next((c for c in range(math.ceil(math.sqrt(n)), n + 1) if n % c == 0), math.ceil(math.sqrt(n)))
    cols = min(cols, max(1, n))
    rows = math.ceil(len(indices) / cols) if indices else 0
    sheet = np.zeros((rows * fh, cols * fw, 4), dtype=np.uint8)
    for i, (rgba, idx) in enumerate(rgbs):
        Image.fromarray(rgba, "RGBA").save(os.path.join(frames_dir, f"{name}_{i:03d}.png"))
        r, c = divmod(i, cols)
        sheet[r * fh:(r + 1) * fh, c * fw:(c + 1) * fw] = rgba
    Image.fromarray(sheet, "RGBA").save(os.path.join(args.out, f"{name}.png"))
    ps = args.preview_scale
    big = Image.new("RGBA", (sheet.shape[1] * ps, sheet.shape[0] * ps), (0, 0, 0, 0))
    for y in range(big.height):
        for x in range(big.width):
            big.putpixel((x, y), (60, 60, 70, 255) if ((x // ps) + (y // ps)) & 1 else (90, 90, 100, 255))
    big.alpha_composite(Image.fromarray(sheet, "RGBA").resize(big.size, Image.Resampling.NEAREST))
    big.save(os.path.join(args.out, f"{name}_sheet_x{ps}.png"))
    gif_path = os.path.join(args.out, f"{name}.gif")
    write_gif(gif_path, indices, palette, args.delay_ms)
    assert gif_matches(gif_path, rgbs, fw, fh), "the GIF does not decode back to the exported frames"
    if args.preview_scale != 1:
        write_gif(os.path.join(args.out, f"{name}_preview_x{args.preview_scale}.gif"), indices, palette,
                  args.delay_ms, scale=args.preview_scale)
    meta = named_export_json(name, len(indices), cols, fw, fh, args.delay_ms)
    with open(os.path.join(args.out, f"{name}.json"), "w", encoding="utf-8") as fp:
        json.dump(meta, fp, indent=2)
    write_preview_html(os.path.join(args.out, f"{name}_preview.html"), os.path.join(args.out, f"{name}.png"),
                       meta["frames"], fw, fh, args.delay_ms, name)
    # review strip: every frame at preview scale, checkerboard behind
    ps, pad = args.preview_scale, 4
    strip = Image.new("RGBA", (len(rgbs) * (fw * ps + pad) + pad, fh * ps + 2 * pad), (0, 0, 0, 0))
    tile = Image.new("RGBA", (fw * ps, fh * ps), (0, 0, 0, 0))
    tpx = tile.load()
    for y in range(fh * ps):
        for x in range(fw * ps):
            tpx[x, y] = (60, 60, 70, 255) if ((x // ps) + (y // ps)) & 1 else (90, 90, 100, 255)
    for i, (rgba, _) in enumerate(rgbs):
        big = Image.fromarray(rgba, "RGBA").resize((fw * ps, fh * ps), Image.Resampling.NEAREST)
        strip.paste(tile, (pad + i * (fw * ps + pad), pad))
        strip.alpha_composite(big, (pad + i * (fw * ps + pad), pad))
    strip.save(os.path.join(args.out, f"{name}_strip_x{ps}.png"))
    with open(os.path.join(args.out, f"{name}_report.json"), "w", encoding="utf-8") as fp:
        json.dump({"sheet": args.sheet, "key": None if key is None else [int(v) for v in key],
                   "block_px": round(b, 4), "frame": [fw, fh], "palette": [tuple(int(v) for v in c) for c in palette],
                   "reference_colours": len(ref_colors), "kept_frames": sel_frames, "frames": report}, fp, indent=2)
    print(f"wrote {args.out}/{name}.png ({sheet.shape[1]}x{sheet.shape[0]}, {cols} cols), {name}.gif, "
          f"{name}.json, {name}_preview.html, {name}_sheet_x{ps}.png, {name}_strip_x{ps}.png, "
          f"{len(rgbs)} PNGs in {frames_dir}/")


if __name__ == "__main__":
    sys.exit(main())
