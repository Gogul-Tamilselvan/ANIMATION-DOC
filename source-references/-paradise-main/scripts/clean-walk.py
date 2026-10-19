"""
Second pass over public/media/walk/*.webp: removes the red / teal sky
leftovers that the wing segmentation lets through.

Run after cutout-walk.py:
  python scripts/clean-walk.py

For each frame:
  1. body matte again (rembg isnet) — protects skin, cloth and jewellery,
     which are legitimately red/orange.
  2. "sky-like" pixels outside the body:
        bright saturated red   (the burning sky)
        teal / cyan            (the smoke)
  3. sky-like regions that touch the outside of the cut-out are sky that
     leaked in (blocky patches, fringes) -> removed from alpha.
     Sky-like pixels enclosed inside the wings are glints on the feathers
     -> darkened to feather-black instead of punching holes.
  4. drop islands not attached to the figure, then tighten the edge by a
     pixel so no coloured halo remains.
"""
import glob
import os
import subprocess
import shutil
import tempfile
from multiprocessing import Pool

import cv2
import numpy as np
from PIL import Image

SRC = "Man_walking_with_wings_1080p_20260923112316.mp4"
OUT = "public/media/walk"
GROUND = 0.62

_session = None


def _init():
    global _session
    import onnxruntime as ort
    from rembg import new_session

    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    _session = new_session("isnet-general-use", sess_opts=opts)


def clean(frame_path):
    from rembg import remove

    i = int(os.path.splitext(os.path.basename(frame_path))[0])
    out_path = f"{OUT}/{i:03d}.webp"
    with Image.open(out_path) as im:  # close before we overwrite it
        rgba = np.array(im.convert("RGBA"))
    H, W = rgba.shape[:2]

    src = Image.open(frame_path).convert("RGB")
    body = np.asarray(remove(src, session=_session, only_mask=True).resize((W, H), Image.BILINEAR), np.float32) / 255
    protect = cv2.dilate((body > 0.4).astype(np.uint8), np.ones((7, 7), np.uint8)) > 0

    rgb = rgba[..., :3]
    a = rgba[..., 3].astype(np.float32) / 255
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = (hsv[..., j].astype(np.int32) for j in range(3))
    # Colours were darkened on soft edges by (0.45 + 0.55a); undo that for
    # the brightness test so edge pixels are judged fairly.
    v_true = v / np.maximum(0.45 + 0.55 * a, 0.45)

    red = ((h <= 12) | (h >= 165)) & (s > 85) & (v_true > 48)
    teal = (h >= 75) & (h <= 108) & (s > 55) & (v_true > 35)
    sky = (red | teal) & ~protect & (a > 0.02)

    # Sky connected to the outside -> leak. Enclosed -> feather glint.
    outside = a <= 0.02
    n, lab = cv2.connectedComponents((sky | outside).astype(np.uint8), connectivity=8)
    leak_labels = np.unique(lab[outside])
    leak = sky & np.isin(lab, leak_labels[leak_labels > 0])
    glint = sky & ~leak

    a[leak] = 0
    # Glints: pull toward the dark, cool black of the feathers.
    g = rgb[glint].astype(np.float32)
    lum = g.mean(axis=1, keepdims=True)
    rgb[glint] = np.clip(lum * 0.35 + np.array([6, 6, 9]), 0, 255).astype(np.uint8)

    # Keep only what is attached to him.
    solid = (a > 0.35).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(solid, 8)
    keep = np.unique(lab[(body > 0.5) & (lab > 0)])
    attached = np.isin(lab, keep)
    attached = cv2.dilate(attached.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    a[~attached] = 0

    # Tighten the non-body edge by ~1px to drop the coloured halo.
    upper = np.arange(H)[:, None] < H * GROUND
    tight = cv2.erode(a, np.ones((3, 3), np.uint8))
    a = np.where(upper & ~protect, tight, a)
    a = cv2.GaussianBlur(a, (0, 0), 0.7)

    out = np.dstack([rgb, (np.clip(a, 0, 1) * 255).astype(np.uint8)])
    tmp_path = out_path + ".tmp"
    Image.fromarray(np.ascontiguousarray(out), "RGBA").save(tmp_path, "WEBP", quality=72, method=4)
    os.replace(tmp_path, out_path)
    return i


def main():
    tmp = tempfile.mkdtemp(prefix="walkclean-")
    try:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-i", SRC, "-start_number", "0", os.path.join(tmp, "%03d.png")],
            check=True,
        )
        paths = sorted(glob.glob(os.path.join(tmp, "*.png")))
        with Pool(3, initializer=_init) as pool:
            for n, i in enumerate(pool.imap_unordered(clean, paths), 1):
                print(f"{n}/{len(paths)} (frame {i})", flush=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
