# Drag-controlled perspective video marquee

ID: fx-e6c9dfab95d8

## Visual preview
[Open the original live scene](/p/Aivinci-main/). Trigger: Pointer interaction; see the original event handlers. Target: #work. Status: target found · motion unverified.

## Description
Duplicated card sets wrap continuously right to left; center cards face front while edge cards yaw/deepen. Hover, press and focus ease to hold; drag supports mouse and touch while vertical touch remains page scrolling.

Record type: motion / transition. Category: Scroll & storytelling / Scroll & storytelling.

## Original source and attribution
[Aivinci-main/src/sections/Work.tsx:108](../source-references/Aivinci-main/src/sections/Work.tsx) (through line 326). Original project metadata and licensing files are retained in source-references/Aivinci-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Aivinci-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Aivinci-main, source-references/Aivinci-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@gsap/react": "^2.1.2",
  "gsap": "^3.15.0",
  "react": "^19.2.8",
  "react-dom": "^19.2.8"
}
```

## Animation breakdown
1. Duplicated card sets wrap continuously right to left; center cards face front while edge cards yaw/deepen. Hover, press and focus ease to hold; drag supports mouse and touch while vertical touch remains page scrolling.
2. duration: 0.8,
3. ease: EASE.cine,

Source conditions: []
Related files: src/sections/Work.module.css

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-e6c9dfab95d8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-e6c9dfab95d8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
  // ---- the loop: a constant right → left drift, posed in 3D every frame ----------------
  // The card set is rendered twice; the track travels the width of one set and wraps, so the
  // flow never stops or jumps. Hover / press / keyboard focus ease it to a hold so a card can
  // be opened, and it resumes as smoothly as it paused.
  useEffect(() => {
    const el = rail.current
    const tr = track.current
    if (!el || !tr) return
    const tiles = Array.from(tr.querySelectorAll<HTMLElement>('[data-wk="tile"]'))
    if (tiles.length < 2 * N) return
    const setX = gsap.quickSetter(tr, 'x', 'px')
    // card geometry in track space (measured once per layout, never per frame)
    const mid: number[] = []
    let origin = 0 // the untransformed track's left edge, relative to the rail
    let setW = 1
    let centre = 0
    let x = 0 // distance travelled (px); the track sits at -x
    let speed = 0 // px/s, eased toward its target
    let base = 30
    let hold = 0 // hold reasons (hover, press, focus)
    let visible = false
    let lastActive = -1
    let dragging = false
    let dragId = -1
    let dragStartX = 0
    let dragStartPos = 0

    const measure = () => {
      // rects include the current translation (-x) and the tiles' own 3D poses do not move
      // their boxes, so subtracting the track's rect gives stable, untransformed positions
      const railRect = el.getBoundingClientRect()
      const trackRect = tr.getBoundingClientRect()
      const tx = Number(gsap.getProperty(tr, 'x')) || 0 // whatever translation the track carries right now
      origin = trackRect.left - railRect.left - tx
      tiles.forEach((t, i) => {
        const r = t.getBoundingClientRect()
        mid[i] = r.left - trackRect.left + r.width / 2
      })
      setW = Math.max(1, mid[N] - mid[0])
      centre = railRect.width / 2
      base = tiles[0].getBoundingClientRect().width / SECONDS_PER_CARD
    }
    const wrap = () => {
      x = ((x % setW) + setW) % setW
    }
    /** pose every card against the viewport centre: flat in the middle, turned and deeper at the edges */
    const render = () => {
      let best = 0
      let bestD = Infinity
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i]
        const off = origin + mid[i] - x - centre
        const d = Math.abs(off)
        if (d < bestD) {
          bestD = d
          best = i
        }
        if (d > centre * 1.6) continue // far outside the viewport: leave the pose alone
        const n = Math.max(-1, Math.min(1, off / centre))
        t.style.setProperty('--ry', `${(-n * 26).toFixed(2)}deg`)
        t.style.setProperty('--tz', `${(-Math.abs(n) * 180).toFixed(1)}px`)
      }
      setX(-x)
      const idx = best % N
      if (idx !== lastActive) {
        lastActive = idx
        setActive(idx)
      }
    }
    /** shortest signed distance (px) that brings card `i` (either copy) to the centre */
    const distanceTo = (i: number) => {
      let bestOff = 0
      let bestD = Infinity
      for (const k of [i, i + N]) {
        const off = origin + mid[k] - x - centre
        for (const o of [off, off - setW, off + setW]) {
          if (Math.abs(o) < bestD) {
            bestD = Math.abs(o)
            bestOff = o
          }
        }
      }
      return bestOff
    }
    const seat = (i: number, animate = true) => {
      const delta = distanceTo(i)
      if (!animate || reduced) {
        x += delta
        wrap()
        render()
        return
      }
      const p = { v: 0 }
      let last = 0
      gsap.to(p, {
        v: delta,
        duration: 0.8,
        ease: EASE.cine,
        onUpdate: () => {
          x += p.v - last
          last = p.v
          wrap()
        },
      })
    }
    seatRef.current = (i) => seat(i)

    const tick = (_t: number, dtMs: number) => {
      if (!visible) return
      // real elapsed time, so the rail keeps its pace even when frames come late (a busy
      // device, a throttled embedded browser); capped so a tab returning from the
      // background moves at most one second's worth
      const dt = Math.min(dtMs, 1000) / 1000
      const target = reduced || hold > 0 || dragging || openRef.current ? 0 : base
      speed += (target - speed) * Math.min(1, dt * 5)
      x += speed * dt
      wrap()
      render()
    }

    // ---- hold / release ----
    const holdOn = () => {
      hold++
    }
    const holdOff = () => {
      hold = Math.max(0, hold - 1)
    }
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') holdOn()
    }
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') holdOff()
    }
    const onFocusIn = (e: FocusEvent) => {
      holdOn()
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-wk="tile"]')
      if (t) seat(Number(t.dataset.index)) // bring the focused card into view
    }
    const onFocusOut = () => holdOff()

    // ---- drag (mouse + touch; vertical touch pans still scroll the page) ----
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      dragId = e.pointerId
      dragStartX = e.clientX
      dragStartPos = x
      if (e.pointerType !== 'mouse') holdOn() // a finger on the rail holds it in place
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== dragId) return
      const dx = e.clientX - dragStartX
      if (!dragging && Math.abs(dx) > 5) {
        // a real drag: only now take the pointer, so plain clicks on cards keep working
        dragging = true
        el.setPointerCapture(dragId)
        el.classList.add(styles.dragging)
      }
      if (dragging) {
        x = dragStartPos - dx
        wrap()
        render()
      }
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== dragId) return
      dragId = -1
      if (e.pointerType !== 'mouse') holdOff()
      if (dragging) {
        el.classList.remove(styles.dragging)
        try {
          el.releasePointerCapture(e.pointerId)
        } catch {
          /* noop */
        }
        el.setAttribute('data-just-dragged', '1')
        window.setTimeout(() => el.removeAttribute('data-just-dragged'), 80)
      }
      dragging = false
    }

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
    })
    io.observe(el)
    const onResize = () => {
      measure()
      wrap()
      render()
    }
    measure()
    // open on the featured film, as the reference composition does
    seat(c.featuredIndex, false)
    render()
    gsap.ticker.add(tick)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    window.addEventListener('resize', onResize)
    return () => {
      gsap.ticker.remove(tick)
      io.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  // the environment sits deeper than the rail: it drifts slower than the page (section depth)
```

## Customization
- `speed = 0 // px/s`
- `duration: 0.8`
- `ease: EASE.cine`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-e6c9dfab95d8/SKILL.md).
