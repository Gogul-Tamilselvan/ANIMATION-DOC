# Hover smile and periodic facial expression

ID: fx-daf4ebafa53b

## Visual preview
[Open the original live scene](/p/Enigma-main/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Hover or15–29s timer smiles for2.1s: eyebrows lift1.6px, neutral/smile mouth paths crossfade.26s, cheeks fade.35s and eye squints accompany it; face breathes -2.2px every7.5s.

Record type: motion / transition. Category: Hover & state / Hover & controls.

## Original source and attribution
[Enigma-main/src/components/hero/AnimatedFace.tsx:101](../source-references/Enigma-main/src/components/hero/AnimatedFace.tsx) (through line 361). Original project metadata and licensing files are retained in source-references/Enigma-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, Framer Motion, requestAnimationFrame, JavaScript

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
1. Hover or15–29s timer smiles for2.1s: eyebrows lift1.6px, neutral/smile mouth paths crossfade.26s, cheeks fade.35s and eye squints accompany it; face breathes -2.2px every7.5s.
2. const lidTransition = { duration: blink ? 0.075 : 0.22, ease: ease.ink }
3. <motion.g animate={dart} transition={{ duration: 0.42, ease: ease.paper }}>
4. transition={reduced ? { duration: 0 } : { duration: 0.95, delay: cue.face, ease: ease.paper }}
5. ? { duration: 0 }
6. : { duration: 7.5, repeat: Infinity, ease: ease.breath, delay: cue.face }
7. transition={{ duration: 0.4, ease: ease.paper }}
8. transition={{ duration: 0.26, ease: ease.soft }}
9. transition={{ duration: 0.26, ease: ease.soft }}
10. transition={{ duration: 0.35, ease: ease.soft }}

Source conditions: []
Related files: src/components/hero/faceGeometry.ts, src/config/assets.ts, src/lib/hooks.ts, src/lib/motion.ts

## Reusable implementation
[Context player](../animations/hover-state/fx-daf4ebafa53b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-daf4ebafa53b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
  /* ---------------------------------------------------- occasional smile */
  useEffect(() => {
    if (reduced) return
    const timers: ReturnType<typeof setTimeout>[] = []
    const schedule = () => {
      timers.push(
        setTimeout(
          () => {
            setSmile(true)
            timers.push(
              setTimeout(() => {
                setSmile(false)
                schedule()
              }, 2100),
            )
          },
          15000 + Math.random() * 14000,
        ),
      )
    }
    schedule()
    return () => timers.forEach(clearTimeout)
  }, [reduced])

  /* ------------------------------------------------ iris tracks the cursor */
  useEffect(() => {
    if (reduced) return
    const el = svgRef.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let rect = el.getBoundingClientRect()
    const measure = () => {
      rect = el.getBoundingClientRect()
    }

    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let frame = 0
    let running = false

    const tick = () => {
      cx += (tx - cx) * 0.075
      cy += (ty - cy) * 0.075
      el.style.setProperty('--ex', cx.toFixed(3))
      el.style.setProperty('--ey', cy.toFixed(3))
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        frame = requestAnimationFrame(tick)
      } else {
        running = false
      }
    }

    const onMove = (e: PointerEvent) => {
      const fx = rect.left + rect.width / 2
      const fy = rect.top + rect.height / 2
      tx = Math.max(-1, Math.min(1, (e.clientX - fx) / (window.innerWidth * 0.34)))
      ty = Math.max(-1, Math.min(1, (e.clientY - fy) / (window.innerHeight * 0.42)))
      if (!running) {
        running = true
        frame = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  /* ------------------------------------------------------------ rig values */
  const lidScale = blink ? 0.05 : smile ? 0.84 : 1
  const lidTransition = { duration: blink ? 0.075 : 0.22, ease: ease.ink }

  const irisTrack = {
    transform: 'translate(calc(var(--ex, 0) * 2.6px), calc(var(--ey, 0) * 1.7px))',
    transition: 'transform 120ms linear',
  }

  const renderEye = (side: 'left' | 'right') => {
    const outer = side === 'left' ? path.eyeOuterL : path.eyeOuterR
    const inner = side === 'left' ? path.eyeInnerL : path.eyeInnerR
    const c = side === 'left' ? eye.left : eye.right
    const clip = `eye-clip-${side}`

    return (
      <motion.g
        animate={{ scaleY: lidScale }}
        transition={lidTransition}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <clipPath id={clip}>
          <path d={inner} />
        </clipPath>
        <path d={outer} fill={INK} />
        <path d={inner} fill={PAPER} />
        <g clipPath={`url(#${clip})`}>
          <g style={irisTrack}>
            <motion.g animate={dart} transition={{ duration: 0.42, ease: ease.paper }}>
              <circle cx={c.cx} cy={c.cy} r={eye.iris} fill={INK} />
              <circle cx={c.cx + 2.2} cy={c.cy - 2.4} r={1.7} fill={PAPER} />
            </motion.g>
          </g>
        </g>
      </motion.g>
    )
  }

  const flat = assets.heroFace.flat
  const layers = assets.heroFace.layers

  return (
    <motion.div
      className={`relative h-full w-full ${className}`}
      initial={{ opacity: 0, scale: 1.06, y: 8, filter: 'blur(7px)' }}
      animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
      transition={reduced ? { duration: 0 } : { duration: 0.95, delay: cue.face, ease: ease.paper }}
      onHoverStart={() => !reduced && setSmile(true)}
      onHoverEnd={() => !reduced && setSmile(false)}
    >
      {/* Leans a hair against the pointer, so the head reads as a solid object
          sitting above the paper rather than printed onto it. */}
      <div
        className="h-full w-full"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * -6px), calc(var(--py, 0) * -4px), 0)',
          willChange: 'transform',
        }}
      >
        <motion.div
          className="h-full w-full"
          animate={{ y: [0, -2.2, 0] }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 7.5, repeat: Infinity, ease: ease.breath, delay: cue.face }
          }
        >
          {layers ? (
            <FaceLayers layers={layers} blink={blink} smile={smile} />
          ) : flat ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={flat} alt="" className="h-full w-full object-contain" draggable={false} />
          ) : (
            <svg
              ref={svgRef}
              viewBox={FACE_VB}
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Illustrated self-portrait"
            >
              {/* Opaque, so letters underneath do not read through the cheeks. */}
              <path d={path.headFill} fill={PAPER} />

              {/* Sideburns, then the ears on top of them. */}
              <g fill={INK}>
                <path d={path.sideburnL} />
                <path d={path.sideburnR} />
                {sideCurls.map((c, i) => (
                  <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
                ))}
              </g>

              <g fill={PAPER}>
                <path d={path.earFillL} />
                <path d={path.earFillR} />
              </g>

              <g fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                <path d={path.jaw} />
                <path d={path.earL} />
                <path d={path.earR} />
                <path d={path.earInnerL} strokeWidth={1.8} />
                <path d={path.earInnerR} strokeWidth={1.8} />
              </g>

              {/* Beard: a filled mass, with curls riding its outer edge. */}
              <g fill={INK}>
                <path d={path.beardBase} />
                {beardCurls.map((c, i) => (
                  <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
                ))}
              </g>

              <g fill={INK}>
                {topCurls.map((c, i) => (
                  <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
                ))}
                <path d={path.hair} />
              </g>
              <g fill={PAPER} opacity={0.62}>
                {specks.map((s, i) => (
                  <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />
                ))}
              </g>

              <motion.g
                fill={INK}
                animate={{ y: smile ? -1.6 : 0 }}
                transition={{ duration: 0.4, ease: ease.paper }}
              >
                <path d={path.browL} />
                <path d={path.browR} />
              </motion.g>

              {renderEye('left')}
              {renderEye('right')}

              <g fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d={path.nose} />
                <path d={path.nostrilL} strokeWidth={1.8} />
                <path d={path.nostrilR} strokeWidth={1.8} />
              </g>

              <path d={path.mustache} fill={INK} />

              {/* Neutral and smiling mouths cross-fade. With the squint above,
                  that reads as an expression rather than a shape swap. */}
              <g fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round">
                <motion.path
                  d={path.mouthNeutral}
                  animate={{ opacity: smile ? 0 : 1 }}
                  transition={{ duration: 0.26, ease: ease.soft }}
                />
                <motion.path
                  d={path.mouthSmile}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: smile ? 1 : 0 }}
                  transition={{ duration: 0.26, ease: ease.soft }}
                />
              </g>

              <motion.g
                fill="none"
                stroke={INK}
                strokeWidth={1.6}
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: smile ? 0.5 : 0 }}
                transition={{ duration: 0.35, ease: ease.soft }}
              >
                <path d={path.cheekL} />
                <path d={path.cheekR} />
              </motion.g>

              <path d={path.goatee} fill={INK} />
            </svg>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}

```

## Customization
- `duration: blink ? 0.075 : 0.22`
- `ease: ease.ink `
- `duration: 0.42`
- `ease: ease.paper `
- `duration: 0 `
- `duration: 0.95`
- `delay: cue.face`
- `ease: ease.paper `
- `duration: 0 `
- `duration: 7.5`
- `ease: ease.breath`
- `delay: cue.face `
- `duration: 0.4`
- `ease: ease.paper `
- `duration: 0.26`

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
[Use the reproduction skill](../skills/fx-daf4ebafa53b/SKILL.md).
