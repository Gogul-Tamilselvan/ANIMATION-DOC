# Paper Run — original sequence

ID: fx-f5536e5ad7ec

## Visual preview
[Open the original live scene](/p/Enigma-main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
THE SHEET One piece of graph paper, the height of the whole document, with everything else laid on top of it.  This started as a sheet per section and that was wrong — not subtly wrong, visibly wrong: two sheets meeting produce a dead straight tonal seam across the page at the section boundary, which is the one thing a physical sheet never does. It also gets the model backwards. There is one sheet. The black page in section 03 is a second sheet lying on top of it, and the tear is how you see the first one again underneath.  The crease map tiles seamlessly (stitchTiles) so running it 2500px tall costs nothing and keeps the creases at a constant physical scale from top to bottom, instead of stretching them into streaks.  It also owns the pointer vector, since it is the outermost thing that reacts to it.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[Enigma-main/src/components/paper/PaperRun.tsx:1](../source-references/Enigma-main/src/components/paper/PaperRun.tsx) (through line 55). Original project metadata and licensing files are retained in source-references/Enigma-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Enigma-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Enigma-main, source-references/Enigma-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.9.0",
  "lenis": "^1.2.3",
  "next": "^15.3.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

## Animation breakdown
1. THE SHEET One piece of graph paper, the height of the whole document, with everything else laid on top of it.  This started as a sheet per section and that was wrong — not subtly wrong, visibly wrong: two sheets meeting produce a dead straight tonal seam across the page at the section boundary, which is the one thing a physical sheet never does. It also gets the model backwards. There is one sheet. The black page in section 03 is a second sheet lying on top of it, and the tear is how you see the first one again underneath.  The crease map tiles seamlessly (stitchTiles) so running it 2500px tall costs nothing and keeps the creases at a constant physical scale from top to bottom, instead of stretching them into streaks.  It also owns the pointer vector, since it is the outermost thing that reacts to it.

Source conditions: []
Related files: src/components/paper/Sheet.tsx, src/lib/hooks.ts

## Reusable implementation
[Context player](../animations/pointer-physics/fx-f5536e5ad7ec/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-f5536e5ad7ec/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
'use client'

import { usePointerVector } from '@/lib/hooks'
import Sheet from './Sheet'

/**
 * ---------------------------------------------------------------------------
 * THE SHEET
 * ---------------------------------------------------------------------------
 * One piece of graph paper, the height of the whole document, with everything
 * else laid on top of it.
 *
 * This started as a sheet per section and that was wrong — not subtly wrong,
 * visibly wrong: two sheets meeting produce a dead straight tonal seam across
 * the page at the section boundary, which is the one thing a physical sheet
 * never does. It also gets the model backwards. There is one sheet. The black
 * page in section 03 is a second sheet lying on top of it, and the tear is how
 * you see the first one again underneath.
 *
 * The crease map tiles seamlessly (stitchTiles) so running it 2500px tall
 * costs nothing and keeps the creases at a constant physical scale from top to
 * bottom, instead of stretching them into streaks.
 *
 * It also owns the pointer vector, since it is the outermost thing that reacts
 * to it.
 * ---------------------------------------------------------------------------
 */
export default function PaperRun({ children }: { children: React.ReactNode }) {
  usePointerVector()

  return (
    <div className="relative overflow-x-clip">
      {/* Oversized, so the drift never exposes an edge. */}
      <div
        className="absolute inset-x-[-2.5%] inset-y-0 -z-10"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * 7px), calc(var(--py, 0) * 5px), 0)',
          willChange: 'transform',
        }}
      >
        <Sheet
          seed={3}
          crease={0.5}
          grain={0.05}
          vignette={false}
          className="h-full w-full"
          reveal
          revealDelay={0.18}
        />
      </div>
      {children}
    </div>
  )
}

```

## Customization
- `ease={0.5`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-f5536e5ad7ec/SKILL.md).
