# Exact extracted motion primitives

Copy the desired project src directory with its local dependency closure. Install React, Framer Motion, clsx and tailwind-merge. Original source is retained; only local @/ import aliases are rewritten. See research/extracted-primitives.json for exports, props, hashes, and live route mapping.

The components use presentation utilities. Include Tailwind or reproduce the small utility CSS in public/extracted/index.html. No photos, fonts, textures or scene assets are required.

These originals do not all implement reduced-motion support; preserve that fact and add an explicit application-level policy when integrating. The original hooks clean their media-query listeners, Magnet removes its window mousemove listener, and Framer Motion owns spring/scroll observer cleanup. The preview checks unmount/remount behavior.
