"""
Cuts the winged figure out of the walking clip, frame by frame, wings intact.

Why not just a matting model: isnet / u2net / BiRefNet all keep the man but
treat his black wings as background. So each frame is cut in two passes:

  1. body   — rembg isnet-general-use matte (man, clothes, boots)
  2. wings  — GrabCut, seeded per frame:
                sure FG   = body matte + near-black pixels above the waist
                maybe FG  = darkish, non-teal pixels above the waist
                sure BG   = bright saturated sky, teal smoke, bright red fire,
                            everything below the ground line (reflections)
              GrabCut learns the wing vs sky colours from those seeds and
              cuts along real edges. Then: keep only regions connected to the
              body, and fill small holes so feathers read as solid wings.

  alpha = body below the ground line, max(body, wings) above it.

Output: public/media/walk/NNN.webp (RGBA 720x1280), drawn to a canvas by
<WalkSection />.

Usage:
  python scripts/cutout-walk.py              # all frames, in parallel
"""
import glob
import os
import shutil
import subprocess
import tempfile
from multiprocessing import Pool

import cv2
import numpy as np
from PIL import Image

SRC = "Man_walking_with_wings_1080p_20260923112316.mp4"
OUT = "public/media/walk"
SIZE = (720, 1280)
GROUND = 0.62  # below this line only the body matte counts
GC_SCALE = 3  # GrabCut runs at 1/3 resolution (360x640) — mask is upscaled

_session = None


def _init():
    global _session
    import onnxruntime as ort
    from rembg import new_session

    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    _session = new_session("isnet-general-use", sess_opts=opts)


def matte(frame):
    from rembg import remove

    H, W = frame.shape[:2]
    body = np.asarray(
        remove(Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)), session=_session, only_mask=True),
        np.float32,
    ) / 255

    w2, h2 = W // GC_SCALE, H // GC_SCALE
    sm = cv2.resize(frame, (w2, h2), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV)
    hh, ss, vv = (hsv[..., j].astype(np.int32) for j in range(3))
    b2 = cv2.resize(body, (w2, h2), interpolation=cv2.INTER_AREA)
    yy = np.repeat((np.arange(h2) / h2)[:, None], w2, axis=1)
    upper = yy < 0.55
    teal = (hh >= 78) & (hh <= 106)
    red = (hh <= 12) | (hh >= 165)

    m = np.full((h2, w2), cv2.GC_PR_BGD, np.uint8)
    m[upper & (vv < 130) & ~(teal & (ss > 120) & (vv > 60))] = cv2.GC_PR_FGD
    m[(ss > 150) & (vv > 120)] = cv2.GC_BGD
    m[teal & (vv > 70) & (ss > 100)] = cv2.GC_BGD
    m[red & (vv > 140)] = cv2.GC_BGD
    m[upper & (vv < 40) & (ss < 150)] = cv2.GC_FGD
    m[yy > GROUND] = cv2.GC_BGD
    m[b2 > 0.6] = cv2.GC_FGD
    bgm = np.zeros((1, 65), np.float64)
    fgm = np.zeros((1, 65), np.float64)
    cv2.grabCut(sm, m, None, bgm, fgm, 4, cv2.GC_INIT_WITH_MASK)
    fg = ((m == cv2.GC_FGD) | (m == cv2.GC_PR_FGD)).astype(np.uint8)

    # Only what is attached to him.
    _, lab, _, _ = cv2.connectedComponentsWithStats(fg, 8)
    fg = np.isin(lab, np.unique(lab[(b2 > 0.5) & (lab > 0)])).astype(np.uint8)
    # Fill the small gaps between feathers.
    inv = (1 - fg).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(inv, 4)
    small = np.where(st[:, cv2.CC_STAT_AREA] < 600 // (GC_SCALE - 1))[0]
    fg[np.isin(lab, small[small > 0])] = 1

    wings = cv2.GaussianBlur(cv2.resize(fg.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR), (0, 0), 1.6)
    lower = np.arange(H)[:, None] >= H * GROUND
    a = np.where(lower, body, np.maximum(body, wings))
    # Kill background spill on soft edges: fade edge colour toward black.
    rgb = np.clip(frame.astype(np.float32) * (0.45 + 0.55 * a[..., None]), 0, 255).astype(np.uint8)
    return np.dstack([rgb, (a * 255).astype(np.uint8)])


def work(path):
    i = int(os.path.splitext(os.path.basename(path))[0])
    rgba = cv2.resize(matte(cv2.imread(path)), SIZE, interpolation=cv2.INTER_AREA)
    Image.fromarray(cv2.cvtColor(rgba, cv2.COLOR_BGRA2RGBA)).save(f"{OUT}/{i:03d}.webp", "WEBP", quality=72, method=4)
    return i


def main():
    os.makedirs(OUT, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="walk-")
    try:
        # Frames are numbered from 0 to match the web loader.
        subprocess.run(
            ["ffmpeg", "-v", "error", "-i", SRC, "-start_number", "0", os.path.join(tmp, "%03d.png")],
            check=True,
        )
        paths = sorted(glob.glob(os.path.join(tmp, "*.png")))
        with Pool(6, initializer=_init) as pool:
            for n, i in enumerate(pool.imap_unordered(work, paths), 1):
                print(f"{n}/{len(paths)} (frame {i})", flush=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
