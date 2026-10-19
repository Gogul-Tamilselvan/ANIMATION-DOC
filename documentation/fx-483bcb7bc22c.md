# scrubber · extract Loop

ID: fx-483bcb7bc22c

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
scrubber · extract Loop. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GoT-main/src/scrub/scrubber.js:190](../source-references/GoT-main/src/scrub/scrubber.js) (through line 243). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, Canvas 2D

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GoT-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GoT-main, source-references/GoT-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@fontsource/cinzel": "^5.2.5",
  "@fontsource/cormorant-garamond": "^5.2.5",
  "gsap": "^3.13.0",
  "lenis": "^1.3.8"
}
```

## Animation breakdown
1. duration = video.duration
2. captureW = Math.min(quality.scrubWidth, videoW)
3. const budget = quality.scrubWidth * quality.scrubWidth * 0.5625
4. const fpsBudget = Math.round(duration * 20) // ~20 samples/s is plenty for scrub

Source conditions: []
Related files: ../core/scroll.js, ../core/quality.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-483bcb7bc22c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-483bcb7bc22c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  async function extractLoop () {
    await new Promise(res => {
      if (video.readyState >= 1) res()
      else video.addEventListener('loadedmetadata', res, { once: true })
    })

    duration = video.duration
    videoW = video.videoWidth
    videoH = video.videoHeight
    const aspect = videoW / videoH
    captureW = Math.min(quality.scrubWidth, videoW)
    captureH = Math.round(captureW / aspect / 2) * 2
    // safety for unusual aspects (very tall/wide sources): keep each frame
    // within the tier's pixel budget so bitmap memory stays flat
    const budget = quality.scrubWidth * quality.scrubWidth * 0.5625
    if (captureW * captureH > budget) {
      const s = Math.sqrt(budget / (captureW * captureH))
      captureW = Math.round(captureW * s / 2) * 2
      captureH = Math.round(captureH * s / 2) * 2
    }

    const fpsBudget = Math.round(duration * 20) // ~20 samples/s is plenty for scrub
    frameCount = Math.max(48, Math.min(maxFrames, fpsBudget))
    blobs.length = frameCount

    work = typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(captureW, captureH)
      : Object.assign(document.createElement('canvas'), { width: captureW, height: captureH })
    workCtx = work.getContext('2d', { alpha: false })

    state.ready = true

    const sleep = ms => new Promise(r => setTimeout(r, ms))
    let failures = 0
    while (true) {
      // The scroll thread always wins: while the visitor is scrolling and
      // this film isn't the one on screen, extraction waits. When it IS on
      // screen it keeps working (the picture needs it) but gently.
      while (scrollBusy() && !active) await sleep(140)
      if (scrollBusy() && active) await sleep(50)

      const next = pickNext()
      if (next === -1) break
      try {
        await captureFrame(next)
        state.captured = capturedCount
      } catch {
        if (++failures > 12) break // codec trouble — poster/fallback still shown
        await sleep(150)
      }
    }
    state.done = capturedCount >= frameCount * 0.9
  }

```

## Customization
- `duration = video.duration`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"test":"Reduced-motion insertBefore exception source diagnosis","status":"blocked-source","errors":[{"message":"Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.","stack":"NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.\n    at buildJon (http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:9250:17)\n    at http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:10357:11"}],"evidence":{"jonVeilParent":"jon-viewport","jonShakeChildren":["","jon-cold","jon-flash",""],"worldVeilParent":"world-viewport","danyVeilParent":"dany-viewport"}}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-483bcb7bc22c/SKILL.md).
