/* ═══════════════════════════════════════════════════════════════
   Shared scroll primitive.

   A section's scroll range → a critically-damped spring value in
   0..1. Eases into motion, glides to rest, identical in both
   directions, no overshoot — the same feel established by the
   ride, so every chapter moves in one language.
   ═══════════════════════════════════════════════════════════════ */

export class SpringProgress {
  constructor(section, { stiffness = 30, rootMargin = "20% 0px" } = {}) {
    this.section = section;
    this.p = 0;
    this.target = 0;
    this.vel = 0;
    this.stiff = stiffness;
    this.inView = false;

    new IntersectionObserver(
      (es) => { this.inView = es[0].isIntersecting; },
      { rootMargin }
    ).observe(section);
  }

  read() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.target = Math.min(Math.max(-r.top / track, 0), 1);
  }

  update(dt) {
    this.read();
    const damp = 2 * Math.sqrt(this.stiff);
    const acc = (this.target - this.p) * this.stiff - this.vel * damp;
    this.vel += acc * dt;
    this.p += this.vel * dt;
    if (this.p < 0) { this.p = 0; this.vel = 0; }
    if (this.p > 1) { this.p = 1; this.vel = 0; }
    return this.p;
  }
}

/* local progress inside a beat, clamped 0..1 */
export const beat = (p, a, b) => Math.min(Math.max((p - a) / (b - a), 0), 1);
export const easeInOut = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
