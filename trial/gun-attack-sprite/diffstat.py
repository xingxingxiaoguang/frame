#!/usr/bin/env python3
"""diffstat.py - changed pixels between consecutive frames of an exported sequence."""
import sys
import numpy as np
from PIL import Image

name, out = sys.argv[1], sys.argv[2]
n = len([f for f in __import__("os").listdir(f"{out}/{name}_frames") if f.endswith(".png")])
prev = None
vals = []
for f in range(n):
    a = np.array(Image.open(f"{out}/{name}_frames/{name}_{f:03d}.png").convert("RGBA"))
    if prev is not None:
        vals.append(int((a[..., 3] != prev[..., 3]).sum()
                        + (((a[..., :3] != prev[..., :3]) & (a[..., 3:] > 0)) & (prev[..., 3:] > 0)).sum()))
    prev = a
print("consecutive diffs:", " ".join(f"{i + 1}->{i + 2}:{v}" for i, v in enumerate(vals)))
static = [vals[i] for i in (0, 18, 19, 20, 21, 22)] if n >= 24 else vals
print(f"static pairs mean {np.mean(static):.0f}   all pairs mean {np.mean(vals):.0f}")
