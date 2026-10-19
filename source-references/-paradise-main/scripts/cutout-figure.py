"""
Cuts a standing figure out of a clip as a transparent WebP frame sequence.

  python scripts/cutout-figure.py <video> <name> [fps]

- rembg isnet-general-use matte per frame
- small debris islands (spears, rain, smoke) not attached to the figure dropped
- every frame cropped to the UNION bounding box of the figure over the whole
  clip, so the files stay small but the figure keeps its exact position
- writes public/media/<name>/NNN.webp + manifest.json:
    { frames, fps, box: [x0, y0, x1, y1], body: [head, feet] }
  all normalised to the source frame
  The page uses `box` to put him back exactly where he stood in the shot.
"""
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile
from multiprocessing import Pool

import cv2
import numpy as np
from PIL import Image

OUT_H = 1280  # output height for the full source frame height

_session = None


def _init():
    global _session
    import onnxruntime as ort
    from rembg import new_session

    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 2
    _session = new_session("isnet-general-use", sess_opts=opts)


def matte(path):
    from rembg import remove

    img = Image.open(path).convert("RGB")
    a = np.asarray(remove(img, session=_session, only_mask=True), np.float32) / 255
    # Keep the largest solid component (the figure) and whatever touches it.
    solid = (a > 0.4).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(solid, 8)
    if n > 1:
        main = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        keep = cv2.dilate((lab == main).astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
        a = np.where(keep, a, 0)
    np.save(path + ".npy", a.astype(np.float16))
    return path


def main():
    src, name = sys.argv[1], sys.argv[2]
    fps = int(sys.argv[3]) if len(sys.argv) > 3 else 12
    out = f"public/media/{name}"
    os.makedirs(out, exist_ok=True)
    for f in glob.glob(f"{out}/*.webp"):
        os.remove(f)
    tmp = tempfile.mkdtemp(prefix=f"{name}-")
    try:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-i", src, "-vf", f"fps={fps}", "-start_number", "0", os.path.join(tmp, "%03d.png")],
            check=True,
        )
        paths = sorted(glob.glob(os.path.join(tmp, "*.png")))
        with Pool(3, initializer=_init) as pool:
            for n, _ in enumerate(pool.imap_unordered(matte, paths), 1):
                print(f"{name}: matte {n}/{len(paths)}", flush=True)

        # Union bounding box across the clip.
        H, W = cv2.imread(paths[0]).shape[:2]
        union = np.zeros((H, W), bool)
        for p in paths:
            union |= np.load(p + ".npy") > 0.1
        ys, xs = np.where(union)
        pad = 16
        x0, x1 = max(0, xs.min() - pad), min(W, xs.max() + pad)
        y0, y1 = max(0, ys.min() - pad), min(H, ys.max() + pad)
        k = OUT_H / H
        size = (round((x1 - x0) * k), round((y1 - y0) * k))

        for i, p in enumerate(paths):
            rgb = cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2RGB)
            a = np.load(p + ".npy").astype(np.float32)
            # Fade spill on soft edges toward black.
            rgb = np.clip(rgb * (0.45 + 0.55 * a[..., None]), 0, 255).astype(np.uint8)
            rgba = np.dstack([rgb, (a * 255).astype(np.uint8)])[y0:y1, x0:x1]
            Image.fromarray(rgba, "RGBA").resize(size, Image.LANCZOS).save(
                f"{out}/{i:03d}.webp", "WEBP", quality=74, method=4
            )

        # Where his body actually is (head → feet), normalised to the source.
        # The box can include faint pixels below the feet; placement on the
        # page uses `body` so every figure stands on the same ground line.
        tops, bots = [], []
        for p in paths[::6]:
            rows = np.where(((np.load(p + ".npy") > 0.5).sum(1)) > max(4, (x1 - x0) * 0.02))[0]
            if len(rows):
                tops.append(rows.min() / H)
                bots.append(rows.max() / H)
        body = [float(np.median(tops)), float(np.median(bots))]

        manifest = {"frames": len(paths), "fps": fps, "box": [x0 / W, y0 / H, x1 / W, y1 / H], "body": body}
        with open(f"{out}/manifest.json", "w") as fh:
            json.dump(manifest, fh)
        print(name, manifest)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
