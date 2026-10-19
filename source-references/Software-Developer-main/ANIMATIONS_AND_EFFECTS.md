# Comprehensive Catalog of Animations & Visual Effects

This document details all animations, visual effects, 3D WebGL interactions, transitions, and scroll choreography implemented across the website.

---

## 1. Architectural Overview & Motion Philosophy

The website uses a **layered, cinematic choreography architecture** driven by:
- **CSS Keyframe Animations & GPU Transitions** for intro staging and micro-interactions.
- **Scroll-Scrubbed Timelines** with sub-frame `requestAnimationFrame` lerping (exponential smoothing) for seamless forward/reverse scrubbing.
- **WebGL / 3D Canvas Renders (Spline 3D Runtime)** with real-time procedural rig manipulation.
- **3D Perspective Camera Stages** (`perspective`, `transform-style: preserve-3d`) for immersive depth.
- **Dynamic DOM Puzzle Fragmentation** that decomposes live elements into moving tiles.
- **Strict Reduced Motion (`prefers-reduced-motion`) Support** ensuring accessibility across all devices.

---

## 2. Hero Section (The Cinematic Sequence & Micro-Interactions)

### Layer Architecture (Z-Index Hierarchy)
1. **L01 Base**: Deep `#050302` cinematic black background.
2. **L02/L03 Atmosphere**: Radial ambient light washes (`.atmo-wash`, `.atmo-core`, `.atmo-floor`, `.atmo-vignette`).
3. **L04 Portrait**: High-resolution subject imagery with veiled overlays.
4. **L05 Eye Highlights**: Pupil-anchored directional catchlight beams.
5. **L06 Header**: Glassmorphic pill with bottom amber edge glow.
6. **L07 Typography**: Masked headline and role metadata.
7. **L08 Notification**: Glass card with status badge and dismiss button.
8. **L09 Interactive Cursor Light**: Screen-blended dynamic flashlight spotlight.

---

### Hero Intro Staged Keyframes

| Element | Animation Name | Timing / Easing | Description & Visual Effect |
| :--- | :--- | :--- | :--- |
| **Atmosphere** | `fade-in` | `2.5s` (delay `0.35s`), soft ease | Multi-radial ambient crimson glow materializes into the dark space. |
| **Site Header Pill** | `header-in` | `1.6s` (delay `0.85s`), cinematic bezier | Enters from `-16px` with scale `0.965` and `blur(8px)` transitioning to crisp focus. |
| **Header Glass Surface** | `fade-in` | `1.3s` (delay `1.55s`), soft ease | Separately materializes backdrop blur (`blur(18px)`), border lighting, and amber floor rim. |
| **Portrait** | `portrait-in` | `2.2s` (delay `1.15s`), cinematic bezier | Starts scaled (`1.07`), dark (`brightness(0.6)`), and blurred (`16px`), focusing smoothly into full sharpness. |
| **Portrait Veil** | `veil-out` | `1.9s` (delay `1.40s`), soft ease | Dark scrim opacity fades from `0.92` to `0`, revealing facial details. |
| **Light Sweep** | `sweep-pass` | `1.6s` (delay `2.30s`), in-out bezier | Horizontal cinematic amber light band sweeps across the portrait (`-58%` to `+58%`). |
| **Eye Highlights** | `eye-window` & `eye-beam` | `0.8s` (delay `2.95s`), in-out bezier | Right-to-left beam sweeps across pupil coordinates (`--eye-x`, `--eye-y`, `--eye2-x`, `--eye2-y`). |
| **Typography & Meta** | `rise-in` | `1.05s` (delays `3.4s` - `4.15s`), cinematic | Headline (`Gireesh`), role lines, and meta list rise `20px` from blur to sharp readability. |
| **Notification Card** | `notif-in` | `1.15s` (delay `4.50s`), cinematic bezier | Slides up (`translateY(26px)`) with scale expansion and `blur(8px)` focus. |

---

### Hero Micro-Interactions (Settled State)

1. **Dual-Layer Inertial Mouse Parallax**:
   - `requestAnimationFrame` calculates cursor offset with damping factor (`0.055`).
   - **Portrait Layer**: Translates up to `10px` horizontally, `6px` vertically towards cursor.
   - **Atmosphere Layer**: Translates counter-directionally up to `-16px` / `-9px` for rich optical parallax depth.
2. **Dynamic Flashlight / Cursor Light**:
   - `620px` circular radial gradient following cursor position with smooth lerp tracking (`0.045`).
   - Blended via `mix-blend-mode: screen` to illuminate atmosphere layers dynamically.
3. **Ambient Notification Idle Float**:
   - `@keyframes notif-float`: Subtle `8s` infinite ease-in-out breathing float (`-3px` oscillation).
4. **Interactive Notification Dismissal**:
   - `@keyframes notif-out`: Smooth fade and drift downwards (`translateY(10px)`, `blur(4px)`).
5. **Theme Button Tactile Pulse**:
   - `@keyframes theme-pulse`: Custom radial ring burst and border illumination on click.
6. **Navigation Hover Indicators**:
   - Underline indicators expand outward from center using `transform: scaleX()` with soft glowing shadows.

---

## 3. Section 02 · Editorial Scrubbed Composition

**Concept**: A sticky pinned stage where scroll progress is mapped 1:1 to continuous typographic assembly.

### Motion Dynamics:
- **Masked Headline Rise**: Multi-tier typography ("Where", "Code Meets", "Creative Thinking") rises through overflow-hidden masks governed by cubic ease curves (`easeOut`).
- **Metadata Fade & Float**: Author and credits text drift upward by `14px` while fading in (`0.02 - 0.22` progress).
- **Label Explosion & Magnetism**:
  - Focus tags (`AI.`, `SYSTEMS.`, `WEB.`, `APIs.`, `AUTOMATION.`) start collapsed at a central centroid with motion blur (`blur(5px)`), initial scale (`0.32`), and rotation twists (`+10deg` to `-10deg`).
  - As scroll advances, they fly smoothly into their designated badge positions, settling at custom resting angles (`-6deg`, `-3deg`, `-4deg`, `3deg`, `-2deg`).

---

## 4. Section 02 → 03 · Procedural Puzzle Breakdown Transition

**Concept**: The entire Section 02 composition deconstructs into 3D floating tile fragments, exposing Section 03 underneath.

### Motion Dynamics:
- **Dynamic DOM Cloning**: Clones live composition into 12 distinct tiles on desktop (6 on mobile).
- **Staggered Tile Ejection**:
  - Outermost border tiles detach and fly outward first; center tiles release last.
  - Per-tile translation trajectories (`dx`, `dy`), rotation twists (`-2.5deg` to `+2.5deg`), subtle scale shifts, and opacity fades.
- **Tile Chromatic Flashes**:
  - Invert & grayscale filters dynamically pulse across specific tiles during release.
- **Seam Lines**: High-contrast parting seams illuminate as the fragments pull apart.
- **Viewport Frame Transformation**:
  - Main stage scales down to `0.8 - 0.9x` with rounded corner morphing (`--s3r` dynamically expanding to `20px`).
- **Site Header Auto-Tuck**: Navigation bar fades out and disables pointer events during transition.

---

## 5. Section 03 · About Me (Interactive Three-Door Composition)

**Concept**: Emerges from beneath the departing puzzle pieces into an interactive 3-card layout.

### Motion Dynamics:
- **Emergence Choreography**:
  - Section title ("About Me") rises through a mask.
  - The 3 cards (`01 Who I Am`, `02 What I Do`, `03 How I Think`) rise sequentially from `+14%` stage height.
- **Interactive Card Hover States**:
  - Inner card content shifts `-6px` upward with cubic-bezier easing.
  - Ambient crimson borders and drop shadows illuminate (`box-shadow: 0 22px 60px -24px rgba(0,0,0,0.7)`).
- **Origin-Aware Detail Modal Expansion**:
  - Clicking a card calculates the exact bounding box and sets `transform-origin` to the card center, making the modal smoothly expand outward from that specific card.

---

## 6. Section 04 · "My Selected Works" 3D Camera Dolly (Hidden Chapter)

**Concept**: Immersive overlay activated via "What I Do" card or "Projects" navigation link.

### Motion Dynamics:
- **Cinematic Black Flash**: Fullscreen `#050302` overlay (`.flash`) pulses in and out (`170ms` - `270ms`) masking the scene transition.
- **3D World Stage (CSS 3D Engine)**:
  - `perspective: 1200px` with `transform-style: preserve-3d`.
  - Internal scroll track converts vertical scroll into camera depth translation.
  - **Z-Axis Travel**: Project cards move from `z = -1500px` deep background to `z = +760px` past the viewport.
  - **Lateral Sweep**: Cards sway outward (`rotateY`, `rotateX`, `vw` offset) as they pass the focal center.
  - **Depth-of-Field Simulation**: Dynamic blur (`0px` to `9px`) applied to cards located off the focal plane.
  - **Glassmorphism Styling**: Frosted glass panels with custom project accents and dynamic index counter (`01` to `05`).

---

## 7. Section 05 · Big Robot (Spline 3D WebGL / Canvas Experience)

**Concept**: Real-time 3D robot model in a dark cinematic space interacting with cursor tracking and scroll-flying idea cards.

### Motion Dynamics:
- **Spline WebGL Integration**: `@splinetool/runtime` dynamically loads the 3D scene onto `<canvas class="rb-canvas">`.
- **Physical Head Yaw & Chin Lift**:
  - Rig joints (`Head`, `Head 2`, `Neck`) are hooked directly in JavaScript.
  - Cursor coordinates drive horizontal yaw (`look: 0.4 rad ≈ 23°`) and chin tilt (`lookX: 0.07 rad`) with exponential damping (`tau: 0.34s`).
- **Scroll-Scrubbed 3D Glass Panels**:
  - Project idea panels fly past the robot on alternating left/right tracks (`23vw` lateral offset).
  - Continuous 3D transforms (`translate3d`, `rotateY`), opacity easing, and depth haze (`--haze`).
- **Intersection Observer Culling**:
  - Automatically suspends WebGL rendering (`app.stop()`) and RAF loops when out of viewport to conserve GPU cycles.

---

## 8. Section 06 · Editorial / Skills Choreography

**Concept**: Pinned layout where statement typography and technical skills reel arrive from opposing directions.

### Motion Dynamics:
- **Opposing Entry Paths**:
  - Statement lines ("Code is my medium", "Curiosity is my engine") slide in horizontally from the **LEFT** through clipping masks.
  - Skills title and skill items travel in horizontally from the **RIGHT** (`+120px` offset).
- **Active Reel Focusing**:
  - The skills container vertically scrolls so the active item occupies the focal center while preceding/succeeding items scale down (`0.965`) and fade (`0.28` opacity).

---

## 9. Section 07 · Small Robot (Interactive 3D Mascot)

**Concept**: Dedicated minimal interactive 3D robot that directly watches the user's cursor.

### Motion Dynamics:
- **Independent Spline Runtime**: Extracted lightweight model rendered on `<canvas class="sr-canvas">`.
- **Direct Joint Manipulation**:
  - Head joint (`Cabeza`) tracks pointer movement across a natural `0.44 rad` range with micro-tilt roll (`0.07 rad`).
  - Damped spring response (`tau: 0.32s`).
- **Intersection Visibility Management**: Render loops pause when the section is inactive.

---

## 10. Section 08 · Footer Reveal & Cinematic Utilities

### Motion Dynamics:
- **Scroll-Driven Mask Rise**: Call-to-action headlines ("Let's build", "something good") rise through bottom overflow masks as the footer enters the viewport.
- **Staggered Column Elevation**: Footer link groups drift upward with staggered transition delays (`60ms` per column).
- **Smooth Back-to-Top**: Integrated window scroll interpolation with fallback for reduced-motion users.

---

## Summary Matrix

| Section / Feature | Primary Technique | Interaction Trigger | Key Visual Effect |
| :--- | :--- | :--- | :--- |
| **Hero Atmosphere & Portrait** | CSS Keyframes & Radial Gradients | Page Load / Ready Sequence | Atmosphere wash, image focus, light sweep, eye catchlight |
| **Hero Parallax & Cursor Light** | JS RAF (Lerp Interpolation) | Mouse / Pointer Movement | Dual-depth parallax shift, dynamic radial flashlight |
| **Section 02 Typography** | Pinned Scroll Scrubbing | Vertical Page Scroll | Masked line reveal, flying label badge explosion |
| **Section 02 → 03 Puzzle** | Procedural DOM Tile Split | Vertical Page Scroll | 12-tile organic breakup, invert flashes, player frame |
| **Section 03 About Cards** | CSS Transitions & Origin Math | Hover & Click Events | Card lift, coordinate-aware modal expansion |
| **Section 04 Selected Works** | CSS 3D Space (`perspective`) | Modal Scroller | 3D camera dolly, focal blur, black flash transition |
| **Section 05 Big Robot** | Spline WebGL + Rig Hooking | Mouse Move + Page Scroll | Damped head tracking + 3D glass idea panels flying past |
| **Section 06 Editorial Reel** | Pinned Scroll Choreography | Vertical Page Scroll | Opposing horizontal entries, centered active reel |
| **Section 07 Small Robot** | Spline WebGL + Rig Hooking | Mouse Move | Head yaw & micro-tilt gaze tracking |
| **Section 08 Footer Reveal** | Scroll Scrubbed CSS Mask | Vertical Page Scroll | Staggered upward mask rise, column reveal |
