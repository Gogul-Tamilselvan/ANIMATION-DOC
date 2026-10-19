// source-references/vara-studio-main/dist/catalog.js
var products = [
  { id: "cherry", name: "Cherry Cola", subtitle: "The after-dark biker", category: "Going out", line: "Biker", piece: "Biker jacket & bandeau top", material: "Faux leather, stretch jersey", colour: "Cherry red", fit: "Boxy, cropped", image: "red", price: 8990, tone: "#fbeeee", tags: ["Going out", "Leather", "Party", "New arrivals"], description: "A boxy faux-leather biker worn open over a cherry-red bandeau. Zero effort, maximum signal: the going-out look for nights that turn into mornings." },
  { id: "indigo", name: "Indigo", subtitle: "The denim double", category: "Denim", line: "Denim set", piece: "Cropped trucker & maxi skirt", material: "Rigid cotton denim", colour: "Mid-wash indigo", fit: "Cropped top, long column", image: "blue", price: 7490, tone: "#eef3fa", tags: ["Denim", "Jackets", "Skirts", "Co-ords", "New arrivals"], description: "A cropped trucker with balloon sleeves over a front-slit maxi skirt. Two washes, one silhouette: denim on denim, done properly." },
  { id: "matcha", name: "Matcha", subtitle: "The sage wrap mini", category: "Essentials", line: "Wrap mini", piece: "Wrap mini skirt & boxy tee", material: "Cotton twill, heavy jersey", colour: "Sage", fit: "High waist, A-line", image: "green", price: 3490, tone: "#eff5ee", tags: ["Essentials", "Skirts", "Tees", "New arrivals"], description: "A buttoned wrap mini in soft sage twill with utility flap pockets. Add a clean white tee and let the colour do the talking." },
  { id: "oat", name: "Oat Milk", subtitle: "The borrowed blazer", category: "Tailoring", line: "Blazer", piece: "Oversized single-breasted blazer", material: "Wool-blend twill", colour: "Oat", fit: "Oversized, dropped shoulder", image: "ivory", price: 9990, tone: "#faf6e9", tags: ["Tailoring", "Blazers", "Oversized", "Essentials"], description: "Dropped shoulders, a long line and a single button. The blazer that looks borrowed from someone cooler, and works over everything you own." },
  { id: "bubblegum", name: "Bubblegum", subtitle: "The off-duty tracksuit", category: "Streetwear", line: "Tracksuit", piece: "Oversized hoodie & puddle joggers", material: "Brushed cotton fleece", colour: "Bubblegum pink", fit: "Oversized, puddle hem", image: "pink", price: 5990, tone: "#fceff4", tags: ["Streetwear", "Tracksuits", "Hoodies", "New arrivals"], description: "A heavyweight hoodie and puddle-hem joggers in full-volume pink. Comfort as a statement, for airports, campus and everything in between." },
  { id: "yuzu", name: "Yuzu", subtitle: "The half-zip moment", category: "Streetwear", line: "Half-zip", piece: "Cropped half-zip & wide leather trousers", material: "Cotton knit, faux leather", colour: "Sunflower yellow", fit: "Cropped top, wide leg", image: "gold", price: 6490, tone: "#fcf6e6", tags: ["Streetwear", "Half-zips", "Leather", "Going out"], description: "A cropped sunflower half-zip over wide faux-leather trousers. Sporty on top, sleek below: the contrast is the whole point." },
  { id: "coffee", name: "Black Coffee", subtitle: "The night-shift suit", category: "Tailoring", line: "Cargo suit", piece: "Blazer, crop top & cargo trousers", material: "Technical poplin", colour: "Black", fit: "Relaxed, parachute leg", image: "black", price: 11490, tone: "#f2f1ed", tags: ["Tailoring", "Suiting", "Streetwear", "Cargo"], description: "Sharp tailoring meets parachute cargos. A black-on-black set that goes from the studio to the office to the afterparty without a change." },
  { id: "ube", name: "Ube", subtitle: "The violet column", category: "Going out", line: "Maxi dress", piece: "Long-sleeve column dress", material: "Printed satin jersey", colour: "Violet", fit: "Body-skimming, floor length", image: "lilac", price: 6990, tone: "#f3eef9", tags: ["Going out", "Maxi dresses", "Satin", "Party"], description: "A long-sleeve column dress in tonal violet print satin. Fluid, covered up and quietly dramatic, from dinner to the last song." }
];
var categories = ["All", "Denim", "Tailoring", "Streetwear", "Going out", "Essentials"];
var subcategories = { Denim: ["Jackets", "Skirts", "Co-ords"], Tailoring: ["Blazers", "Suiting", "Oversized"], Streetwear: ["Tracksuits", "Hoodies", "Half-zips", "Cargo"], "Going out": ["Leather", "Satin", "Maxi dresses", "Party"], Essentials: ["Tees", "Skirts", "Blazers"] };
var money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
var byId = (id) => products.find((p) => p.id === id);
var sceneTones = Object.fromEntries(products.map((p) => [p.id, "#ffffff"]));
var collectionTones = Object.fromEntries([...categories, "New arrivals"].map((c) => [c, "#ffffff"]));

// source-references/vara-studio-main/dist/ribbon-geometry.js
var clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var mix = (a, b, t) => a + (b - a) * t;
var ease = (t) => t * t * (3 - 2 * t);
function bendAt(seconds) {
  const t = seconds % 12;
  if (t < 3.4) return 1;
  if (t < 4.7) return mix(1, -1, ease((t - 3.4) / 1.3));
  if (t < 7.4) return -1;
  if (t < 8.7) return mix(-1, 0, ease((t - 7.4) / 1.3));
  if (t < 10) return 0;
  return ease((t - 10) / 2);
}
function quadMatrix(points, w, h) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = points;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = Math.abs(den) < 1e-8 ? 0 : (dx3 * dy2 - dx2 * dy3) / den;
  const k = Math.abs(den) < 1e-8 ? 0 : (dx1 * dy3 - dx3 * dy1) / den;
  return [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
}
function ribbonPanel(n, width, height, bend, intro = 1) {
  const mobile = width <= 700, span = mobile ? 4.1 : 6.7;
  const spacing = width / (mobile ? 4.25 : 7.4);
  const convex = Math.max(0, bend), gap = mobile ? 1.6 : 2.6;
  const xAt = (v) => width / 2 + mix(v * spacing, Math.sin(clamp(v / span, -1, 1) * Math.PI / 2) * width * 0.6, convex);
  const baseHeight = height * (mobile ? 0.225 : 0.255);
  const heightAt = (x) => baseHeight * intro * Math.max(0.035, 1 - bend * 0.97 * Math.pow(Math.abs((x - width / 2) / (width * 0.57)), 2));
  const x0 = xAt(n - 0.48) + gap / 2, x1 = xAt(n + 0.48) - gap / 2, cy = height * 0.515;
  const h0 = heightAt(x0), h1 = heightAt(x1);
  return [[x0, cy - h0 / 2], [x1, cy - h1 / 2], [x1, cy + h1 / 2], [x0, cy + h0 / 2]];
}

// source-references/vara-studio-main/dist/motion.js
var $ = (s) => document.querySelector(s);
var clamp2 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var mix2 = (a, b, t) => a + (b - a) * t;
var smooth = (t) => t * t * (3 - 2 * t);
var segment = (p, a, b) => smooth(clamp2((p - a) / (b - a)));
var rgb = (h) => h.match(/[a-f\d]{2}/gi).map((v) => parseInt(v, 16));
var motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
var reduced = motionPreference.matches;
var paused = reduced;
var introAt = performance.now();
var frameHooks = /* @__PURE__ */ new Set();
var state = { scroll: 0, velocity: 0, width: 0, height: 0, heroProgress: 0, dragging: false, paused, reduced, modal: false, smooth: false };
var onFrame = (fn) => frameHooks.add(fn);
var beginIntro = () => {
  introAt = performance.now();
};
var holdIntro = (limit = 7e3) => {
  introAt = Infinity;
  setTimeout(() => {
    if (introAt === Infinity) beginIntro();
  }, limit);
};
function initMotion() {
  const ribbon = $("#ribbon"), hero = $("#home"), focus = $("#cotton"), campaign = $("#bridal"), archiveScene = $("#collections");
  const order = [5, 2, 1, 4, 7, 3, 0, 6, 5, 2, 7, 1, 4];
  const cards = order.map((i, index) => {
    const p = products[i], el = document.createElement("button");
    el.className = "ribbon-card";
    el.dataset.product = p.id;
    el.setAttribute("aria-label", `Discover ${p.name}, ${p.piece.toLowerCase()}`);
    el.innerHTML = `<img src="assets/${p.image}.webp" alt="${p.name}: ${p.piece} in ${p.colour.toLowerCase()}" draggable="false" ${index === 6 ? 'fetchpriority="high"' : ""}><span class="ribbon-card-label">${p.name.toUpperCase()} / ${p.line.toUpperCase()}</span>`;
    ribbon.append(el);
    return el;
  });
  const archivePositions = [{ x: 9, y: 26, s: 0.85 }, { x: 77, y: 22, s: 0.93 }, { x: 36, y: 43, s: 0.9 }, { x: 64, y: 62, s: 1 }, { x: 8, y: 84, s: 1 }, { x: 81, y: 103, s: 0.82 }, { x: 39, y: 115, s: 0.8 }, { x: 59, y: 133, s: 0.75 }];
  const archiveCards = products.map((p, i) => {
    const el = document.createElement("button");
    el.className = "archive-card";
    el.dataset.product = p.id;
    el.setAttribute("aria-label", `Discover ${p.name}, ${p.piece.toLowerCase()}`);
    el.innerHTML = `<img src="assets/${p.image}.webp" alt="${p.name}: ${p.piece}" loading="lazy"><span>${p.line.toUpperCase()} <span>0${i + 1}</span></span>`;
    $("#archive").append(el);
    return el;
  });
  let hoverCard = -1;
  const lift = cards.map(() => 0);
  cards.forEach((el, i) => {
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") hoverCard = i;
    });
    el.addEventListener("pointerleave", () => {
      if (hoverCard === i) hoverCard = -1;
    });
  });
  const grow = (q, s, dy) => {
    const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    return q.map(([x, y]) => [cx + (x - cx) * s, cy + (y - cy) * s + dy]);
  };
  let width = innerWidth, height = innerHeight, scroll = scrollY, phase = 0, dragging = false, dragStart = 0, dragDistance = 0, phaseStart = 0, hovering = false, lastTime = 0, ambientTime = 0, pointerBend = 0, dragVelocity = 0, previousDrag = 0, velocity = 0, pointerX = 0, leanX = 0, leanY = 0;
  let ranges = {}, pageHeight = 1, tones = [], parallax = [], craftTop = 0, craftHeight = 1;
  function measure2() {
    width = innerWidth;
    height = innerHeight;
    pageHeight = document.documentElement.scrollHeight - height;
    for (const [key, el] of Object.entries({ hero, focus, campaign, archive: archiveScene })) ranges[key] = { top: el.offsetTop, length: Math.max(1, el.offsetHeight - height) };
    tones = [...document.querySelectorAll("[data-tone]")].map((el) => ({ top: el.offsetTop - height * 0.45, colour: rgb(el.dataset.tone) }));
    parallax = [...document.querySelectorAll(".parallax")].map((el) => ({ el, top: el.getBoundingClientRect().top + scrollY, h: el.offsetHeight, speed: Number(el.dataset.speed) || 0 }));
    craftTop = $(".craft").offsetTop;
    craftHeight = $(".craft").offsetHeight;
  }
  const resizeObserver = new ResizeObserver(measure2);
  resizeObserver.observe(document.querySelector("main"));
  addEventListener("resize", measure2, { passive: true });
  document.fonts.ready.then(measure2);
  measure2();
  const progress = (name) => clamp2((scroll - ranges[name].top) / ranges[name].length);
  const heroTitle = $(".hero-title"), heroTop = $(".hero-top"), heroBottom = $(".hero-bottom"), spread = $(".hero-spread"), letters = [...document.querySelectorAll(".hero-letter")];
  const focusPhoto = $(".focus-photo"), focusBack = $(".focus-back"), focusSecondary = $(".focus-secondary"), focusCopy = $(".focus-copy"), focusSides = [...document.querySelectorAll(".focus-side")];
  const campaignPhoto = $(".campaign-photo"), campaignOne = $(".word-one"), campaignTwo = $(".word-two"), campaignMessage = $(".campaign-message");
  const archiveHeading = $(".archive-heading"), header = $("#header"), progressBar = $(".page-progress>span"), craftPhoto = $(".craft-photo-wrap"), crosshair = $(".crosshair");
  let lastExpanded = false;
  function frame(time) {
    const dt = Math.min(time - lastTime || 16, 48);
    lastTime = time;
    const isModal = document.body.classList.contains("modal-open");
    const previous = scroll;
    scroll = reduced ? scrollY : mix2(scroll, scrollY, 1 - Math.exp(-dt / (state.smooth ? 45 : 90)));
    if (Math.abs(scroll - scrollY) < 0.05) scroll = scrollY;
    velocity = mix2(velocity, (scroll - previous) / dt, 1 - Math.exp(-dt / 120));
    const hp = progress("hero"), unfold = segment(hp, 0.14, 0.82), out = segment(hp, 0.05, 0.35), mobile = width <= 700;
    const intro = reduced ? 1 : segment((time - introAt) / 1e3, 0.28, 1.05);
    const focusLift = Math.max(...lift);
    if (!paused && !isModal) {
      ambientTime += dt;
      if (!dragging && hp < 0.1) phase += dt * 6e-4 * (1 - 0.85 * focusLift);
    }
    leanX = mix2(leanX, reduced ? 0 : pointerX, 1 - Math.exp(-dt / 320));
    leanY = mix2(leanY, reduced ? 0 : pointerBend, 1 - Math.exp(-dt / 320));
    const baseW = mobile ? 100 : 180, baseH = 260;
    const bending = (reduced ? 0 : bendAt(ambientTime / 1e3) + pointerBend * 0.22) * (1 - segment(hp, 0.01, 0.18));
    dragVelocity *= Math.exp(-dt / 140);
    if (!dragging && !paused && !isModal && hp < 0.1) phase += dragVelocity / (width / (mobile ? 4.25 : 7.4)) * 0.18;
    cards.forEach((el, i) => {
      let n = ((i - 6 + phase + 26) % 13 + 13) % 13;
      if (n > 6.5) n -= 13;
      const quad = ribbonPanel(n, width, height, bending, intro);
      el.style.width = `${baseW}px`;
      el.style.height = `${baseH}px`;
      if (i === 6 && unfold > 0) {
        const left = width * (mobile ? 0.055 : 0.045), top = height * (mobile ? 0.21 : 0.16), w = width * (mobile ? 0.55 : 0.445), h = height * (mobile ? 0.59 : 0.73);
        const target = [[left, top], [left + w, top], [left + w, top + h], [left, top + h]];
        const dest = quad.map((point, j) => point.map((v, k) => mix2(v, target[j][k], unfold)));
        el.style.transform = `matrix3d(${quadMatrix(dest, baseW, baseH).join(",")})`;
        el.style.zIndex = "25";
        el.style.opacity = String(intro);
      } else {
        lift[i] = mix2(lift[i], hoverCard === i && !dragging && hp < 0.1 ? 1 : 0, 1 - Math.exp(-dt / (hoverCard === i ? 110 : 220)));
        const shifted = quad.map(([x, y]) => [x + (x - width / 2) * unfold * 0.45, y + unfold * (i % 2 ? 100 : -100)]);
        const lifted = lift[i] > 1e-3 ? grow(shifted, 1 + 0.075 * lift[i], -10 * lift[i]) : shifted;
        el.style.transform = `matrix3d(${quadMatrix(lifted, baseW, baseH).join(",")})`;
        el.style.opacity = String(clamp2((6.8 - Math.abs(n)) * 2) * (1 - segment(hp, 0.13, 0.55)) * intro * (1 - 0.38 * clamp2(focusLift - lift[i])));
        el.style.zIndex = String(Math.round(15 - Math.abs(n)) + (lift[i] > 0.05 ? 20 : 0));
      }
      el.style.pointerEvents = hp > 0.55 && i !== 6 ? "none" : "";
      el.tabIndex = hp > 0.55 && i !== 6 ? -1 : 0;
    });
    heroTitle.style.opacity = String(1 - out);
    heroTitle.style.transform = `translateY(${-out * 35}px)`;
    heroTop.style.opacity = String(1 - out);
    heroTop.style.pointerEvents = out > 0.95 ? "none" : "";
    heroBottom.style.opacity = String(1 - out);
    heroBottom.style.pointerEvents = out > 0.95 ? "none" : "";
    heroTop.inert = out > 0.95;
    heroBottom.inert = out > 0.95;
    const lettersIn = reduced ? 1 : segment((time - introAt) / 1e3, 0, 0.65), depth = [1.1, -0.8, 0.6, -1];
    letters.forEach((el, i) => {
      const starts = [[width * 0.31, height * 0.27], [-width * 0.25, height * 0.27], [0, -height * 0.28], [-width * 0.29, -height * 0.28]];
      el.style.opacity = String(1 - out);
      el.style.transform = `translate(${starts[i][0] * (1 - lettersIn) + leanX * depth[i] * 24}px,${starts[i][1] * (1 - lettersIn) + leanY * depth[i] * 16}px)`;
    });
    const spreadAmount = segment(hp, 0.49, 0.9);
    spread.style.opacity = String(spreadAmount);
    spread.style.transform = `translateY(${(1 - spreadAmount) * 60}px)`;
    spread.classList.toggle("in", spreadAmount > 0.55);
    const expanded = spreadAmount > 0.8;
    if (expanded !== lastExpanded) {
      spread.setAttribute("aria-hidden", String(!expanded));
      spread.querySelector("button").tabIndex = expanded ? 0 : -1;
      spread.querySelector("button").style.pointerEvents = expanded ? "auto" : "none";
      lastExpanded = expanded;
    }
    $(".scene-index").style.opacity = String(spreadAmount);
    const fp = progress("focus"), swap = segment(fp, 0.1, 0.45), expand = segment(fp, 0.5, 0.94);
    focusBack.style.clipPath = `inset(${(1 - swap) * 100}% 0 0 0)`;
    focusPhoto.querySelector("button").dataset.product = swap > 0.5 ? "rekha" : "mrinal";
    focusPhoto.style.width = `${mix2(width * (mobile ? 0.48 : 0.25), width * (mobile ? 0.52 : 0.43), expand)}px`;
    focusPhoto.style.height = `${mix2(height * (mobile ? 0.51 : 0.65), height * (mobile ? 0.61 : 0.74), expand)}px`;
    focusPhoto.style.transform = `translate(-50%,-50%) translate3d(${-width * (mobile ? 0.19 : 0.235) * expand}px,${height * 0.035 * expand}px,0)`;
    focusSecondary.style.opacity = String(expand);
    focusSecondary.style.transform = `translateY(${60 * (1 - expand)}px)`;
    focusCopy.style.opacity = String(expand);
    focusCopy.style.transform = `translateY(${25 * (1 - expand)}px)`;
    focusSides.forEach((el) => el.style.opacity = String(1 - segment(fp, 0.4, 0.64)));
    focusCopy.style.pointerEvents = expand > 0.8 ? "auto" : "none";
    focusCopy.classList.toggle("in", expand > 0.45);
    focusCopy.inert = expand <= 0.8;
    const cp = progress("campaign"), split2 = segment(cp, 0.15, 0.72), message = segment(cp, 0.52, 0.86);
    campaignPhoto.style.transform = `scale(${mix2(1.04, 1.17, cp)}) translateY(${-cp * 3}%)`;
    campaignOne.style.transform = `translate(${-width * 0.27 * split2}px,${-height * 0.32 * split2}px) scale(${mix2(1, mobile ? 0.65 : 0.5, split2)})`;
    campaignTwo.style.transform = `translate(${width * 0.28 * split2}px,${height * 0.33 * split2}px) scale(${mix2(1, mobile ? 0.85 : 0.7, split2)})`;
    campaignMessage.style.opacity = String(message);
    campaignMessage.style.transform = `translate(-50%,${mix2(-38, -50, message)}%)`;
    campaignMessage.style.pointerEvents = message > 0.8 ? "auto" : "none";
    campaignMessage.classList.toggle("in", message > 0.3);
    campaignMessage.inert = message <= 0.8;
    const ap = progress("archive");
    archiveCards.forEach((el, i) => {
      const p = archivePositions[i], x = mobile ? Math.min(p.x, 72) : p.x;
      el.style.left = `${x}%`;
      el.style.top = `${p.y}%`;
      el.style.transform = `translateY(${-ap * height * (mobile ? 1.03 : 1.1) * (i % 2 ? 0.9 : 1.08)}px) scale(${mobile ? 1 : p.s}) rotate(${(i % 2 ? 1 : -1) * (2 + ap * 2)}deg) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))`;
    });
    crosshair.style.transform = `translate(-50%,-50%) rotate(${reduced ? 0 : ap * 270}deg)`;
    archiveHeading.style.opacity = String(1 - segment(ap, 0.06, 0.3));
    archiveHeading.style.transform = `translateY(${-ap * 100}px)`;
    parallax.forEach(({ el, top, h, speed }) => {
      const d = scroll + height / 2 - top - h / 2;
      if (Math.abs(d) < height + h) el.style.transform = `translate3d(0,${reduced ? 0 : clamp2(d * speed, -110, 110)}px,0)`;
    });
    craftPhoto.style.transform = `translateY(${reduced ? 0 : clamp2((scroll - craftTop) / (craftHeight + height), -1, 1) * 100}px)`;
    let tone = tones[tones.length - 1].colour;
    for (let i = 0; i < tones.length - 1; i++) {
      if (scroll <= tones[i + 1].top + height * 0.25) {
        const t = segment(scroll, tones[i + 1].top - height * 0.5, tones[i + 1].top + height * 0.25);
        tone = tones[i].colour.map((v, j) => mix2(v, tones[i + 1].colour[j], t));
        break;
      }
    }
    document.body.style.setProperty("--page", `rgb(${tone.map(Math.round).join(",")})`);
    header.classList.toggle("scrolled", scroll > height * 0.12);
    progressBar.style.transform = `scaleX(${clamp2(scroll / pageHeight)})`;
    Object.assign(state, { scroll, velocity, width, height, heroProgress: hp, dragging, paused, reduced, modal: isModal });
    for (const fn of frameHooks) {
      try {
        fn(time, dt);
      } catch (error) {
        frameHooks.delete(fn);
        console.error(error);
      }
    }
    requestAnimationFrame(frame);
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal,.split-heading").forEach((el) => observer.observe(el));
  ribbon.addEventListener("pointerdown", (e) => {
    if (progress("hero") > 0.12) return;
    dragging = true;
    dragStart = e.clientX;
    previousDrag = e.clientX;
    dragDistance = 0;
    phaseStart = phase;
    ribbon.classList.add("dragging");
  });
  addEventListener("pointermove", (e) => {
    pointerBend = (e.clientY / height - 0.5) * 2;
    pointerX = (e.clientX / width - 0.5) * 2;
    if (!dragging) return;
    dragVelocity = e.clientX - previousDrag;
    previousDrag = e.clientX;
    dragDistance = Math.abs(e.clientX - dragStart);
    phase = phaseStart + (e.clientX - dragStart) / (width / (width <= 700 ? 4.25 : 7.4));
  }, { passive: true });
  addEventListener("pointerup", () => {
    dragging = false;
    ribbon.classList.remove("dragging");
  });
  addEventListener("pointercancel", () => {
    dragging = false;
    dragDistance = 0;
    ribbon.classList.remove("dragging");
  });
  ribbon.addEventListener("click", (e) => {
    if (dragDistance > 7) {
      e.stopPropagation();
      e.preventDefault();
      dragDistance = 0;
    }
  }, true);
  ribbon.addEventListener("pointerenter", () => hovering = true);
  ribbon.addEventListener("pointerleave", () => hovering = false);
  ribbon.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      phase += e.key === "ArrowLeft" ? 1 : -1;
      e.preventDefault();
    }
  });
  const pause = $(".motion-control");
  function pauseUI() {
    document.body.classList.toggle("motion-paused", paused);
    pause.textContent = paused ? "\u25B6" : "\u2161";
    pause.setAttribute("aria-label", paused ? "Play ambient motion" : "Pause ambient motion");
    pause.title = paused ? "Play ambient motion" : "Pause ambient motion";
  }
  pause.addEventListener("click", () => {
    paused = !paused;
    pauseUI();
  });
  motionPreference.addEventListener("change", (e) => {
    reduced = e.matches;
    paused = reduced;
    pauseUI();
  });
  pauseUI();
  requestAnimationFrame(frame);
}

// source-references/vara-studio-main/dist/denim-art.js
var DENIM = "#22385e";
var RES = 2;
var INDIGO_DEEP = "#172742";
var INDIGO_LIT = "#41608f";
var WEFT = "#e9eef5";
var TAU = Math.PI * 2;
var rand = (a, b) => a + Math.random() * (b - a);
var tile = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * RES);
  c.height = Math.ceil(h * RES);
  const g = c.getContext("2d");
  g.scale(RES, RES);
  draw(g, w, h);
  return c;
};
var thread = (g, x0, y0, x1, y1) => {
  const f = g.createLinearGradient(x0, y0, x1, y1);
  f.addColorStop(0, "#8a531c");
  f.addColorStop(0.5, "#f0b25e");
  f.addColorStop(1, "#9b5e22");
  return f;
};
function twill(g, x, y, w, h, base, { dark = 0.26, light = 0.08 } = {}) {
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.fillStyle = base;
  g.fillRect(x, y, w, h);
  for (const [shift, color, width] of [[0, `rgba(6,12,28,${dark})`, 0.9], [1, `rgba(205,220,245,${light})`, 0.55]]) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath();
    for (let c = x - h * 0.5 - 4; c < x + w + 4; c += 2) {
      g.moveTo(c + shift, y + h);
      g.lineTo(c + shift + h * 0.5, y);
    }
    g.stroke();
  }
  g.restore();
}
function streaks(g, x, y, w, h, count, period = w) {
  for (let i = 0; i < count; i++) {
    const u = rand(0, period), width = rand(0.4, 2.2), a = rand(0.025, 0.08), light = Math.random() < 0.55;
    g.fillStyle = light ? `rgba(190,210,240,${a})` : `rgba(4,10,24,${a * 1.3})`;
    for (let k = 0; x + u + k * period < x + w; k++) g.fillRect(x + u + k * period, y, width, h);
  }
}
function specks(g, x, y, w, h, count, { alpha = [0.12, 0.32], long = [1, 2.4], period = w } = {}) {
  for (let i = 0; i < count; i++) {
    const u = rand(0, period), v = y + rand(0, h), len = rand(...long);
    g.fillStyle = `rgba(233,238,245,${rand(...alpha).toFixed(3)})`;
    for (let k = 0; x + u + k * period < x + w; k++) g.fillRect(x + u + k * period, v, len, 0.5);
  }
}
function stitches(g, x0, x1, y, { len = 2.6, gap = 1.5, size = 0.9, vertical = false } = {}) {
  for (let p = x0; p < x1 - len; p += len + gap) {
    const [ax, ay, bx, by] = vertical ? [y, p, y, p + len] : [p, y, p + len, y];
    g.lineCap = "round";
    g.strokeStyle = "rgba(0,0,0,.4)";
    g.lineWidth = size;
    g.beginPath();
    g.moveTo(ax + 0.35, ay + 0.45);
    g.lineTo(bx + 0.35, by + 0.45);
    g.stroke();
    g.strokeStyle = vertical ? thread(g, ax - size, 0, ax + size, 0) : thread(g, 0, ay - size, 0, ay + size);
    g.beginPath();
    g.moveTo(ax, ay);
    g.lineTo(bx, by);
    g.stroke();
  }
}
function barTack(g, cx, cy, w) {
  g.fillStyle = "rgba(0,0,0,.35)";
  g.fillRect(cx - w / 2 + 0.4, cy - 1.6, w, 3.6);
  for (let x = cx - w / 2; x < cx + w / 2; x += 0.7) {
    g.strokeStyle = thread(g, 0, cy - 1.8, 0, cy + 1.8);
    g.lineWidth = 0.5;
    g.beginPath();
    g.moveTo(x, cy - 1.7);
    g.lineTo(x + 0.35, cy + 1.7);
    g.stroke();
  }
}
function rivet(g, x, y, r) {
  const f = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  f.addColorStop(0, "#ffd9b0");
  f.addColorStop(0.45, "#c47a3c");
  f.addColorStop(1, "#5e3112");
  g.fillStyle = "rgba(0,0,0,.4)";
  g.beginPath();
  g.arc(x + 0.5, y + 0.7, r, 0, TAU);
  g.fill();
  g.fillStyle = f;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.strokeStyle = "rgba(60,25,5,.6)";
  g.lineWidth = 0.4;
  g.beginPath();
  g.arc(x, y, r * 0.55, 0, TAU);
  g.stroke();
}
function weaveBody() {
  const S = 192;
  return { size: S, canvas: tile(S, S, (g, w, h) => {
    twill(g, 0, 0, w, h, DENIM, { dark: 0.3, light: 0.09 });
    streaks(g, 0, 0, w, h, 26);
    specks(g, 0, 0, w, h, 520);
  }) };
}
function weaveWaistband() {
  const P = 480, H = 66, band = 44;
  return { period: P, height: H, canvas: tile(P * 2, H, (g, w) => {
    const shade = g.createLinearGradient(0, 0, 0, band);
    shade.addColorStop(0, "#2c4672");
    shade.addColorStop(0.12, "#1d3156");
    shade.addColorStop(1, "#1a2c4e");
    twill(g, 0, 0, w, band, shade, { dark: 0.3, light: 0.1 });
    streaks(g, 0, 0, w, band, 40, P);
    specks(g, 0, 0, w, band, 500, { period: P });
    g.fillStyle = "rgba(215,228,250,.35)";
    g.fillRect(0, 0, w, 1.1);
    stitches(g, 0, w, 4.4);
    stitches(g, 0, w, 38.2);
    stitches(g, 0, w, 41.4);
    const seam = g.createLinearGradient(0, band, 0, band + 9);
    seam.addColorStop(0, "rgba(4,10,24,.55)");
    seam.addColorStop(1, "rgba(4,10,24,0)");
    g.fillStyle = seam;
    g.fillRect(0, band, w, 9);
    g.fillStyle = "rgba(6,12,28,.75)";
    g.fillRect(0, band - 0.6, w, 1.2);
    for (let k = 0; k < 2; k++) {
      const o = k * P;
      for (const u of [0.125, 0.375, 0.625, 0.875]) {
        const x = o + u * P - 7, lw = 14, top = -1, bottom = 56;
        g.fillStyle = "rgba(2,6,16,.42)";
        g.fillRect(x + 1.6, top + 2, lw, bottom - top);
        const round = g.createLinearGradient(x, 0, x + lw, 0);
        round.addColorStop(0, INDIGO_DEEP);
        round.addColorStop(0.3, "#2b4570");
        round.addColorStop(0.7, "#26406a");
        round.addColorStop(1, "#111d33");
        twill(g, x, top, lw, bottom - top, round, { dark: 0.28, light: 0.1 });
        specks(g, x, top, lw, bottom - top, 40);
        stitches(g, top + 2, bottom - 2, x + 2.4, { vertical: true, len: 2.2, gap: 1.2, size: 0.75 });
        stitches(g, top + 2, bottom - 2, x + lw - 2.4, { vertical: true, len: 2.2, gap: 1.2, size: 0.75 });
        barTack(g, x + lw / 2, 5.5, lw - 3);
        barTack(g, x + lw / 2, bottom - 5, lw - 3);
      }
      leatherPatch(g, o + P * 0.5, 22);
      rivet(g, o + P * 0.25, band - 1.5, 2.3);
      rivet(g, o + P * 0.75, band - 1.5, 2.3);
    }
  }) };
}
function leatherPatch(g, cx, cy) {
  const w = 78, h = 30, x = cx - w / 2, y = cy - h / 2;
  const shape = new Path2D();
  shape.roundRect(x, y, w, h, 2.2);
  g.save();
  g.translate(1, 1.4);
  g.fillStyle = "rgba(0,0,0,.45)";
  g.fill(shape);
  g.restore();
  const hide = g.createLinearGradient(x, y, x + w, y + h);
  hide.addColorStop(0, "#b97a46");
  hide.addColorStop(0.5, "#9a5a2c");
  hide.addColorStop(1, "#6e3c19");
  g.fillStyle = hide;
  g.fill(shape);
  g.save();
  g.clip(shape);
  for (let i = 0; i < 260; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? "60,25,5" : "255,215,170"},${rand(0.05, 0.16).toFixed(3)})`;
    g.fillRect(x + rand(0, w), y + rand(0, h), rand(0.4, 1.4), rand(0.3, 0.8));
  }
  g.restore();
  g.setLineDash([1.8, 1.1]);
  g.lineWidth = 0.6;
  g.strokeStyle = "#f3c98a";
  g.strokeRect(x + 2.6, y + 2.6, w - 5.2, h - 5.2);
  g.setLineDash([]);
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const [dy, color] of [[0.55, "rgba(255,214,170,.35)"], [0, "#4a2410"]]) {
    g.fillStyle = color;
    g.font = '600 13px Editorial, "Times New Roman", serif';
    g.letterSpacing = "2.2px";
    g.fillText("V\u0100RA", cx + 1.1, cy - 3.2 + dy);
    g.font = "500 3.6px Interface, Arial, sans-serif";
    g.letterSpacing = "1.1px";
    g.fillText("STUDIO \xB7 DENIM 26", cx + 0.55, cy + 7.6 + dy);
  }
  g.letterSpacing = "0px";
}
function weaveHem() {
  const P = 180, H = 54;
  return { period: P, height: H, canvas: tile(P * 2, H, (g, w) => {
    const top = 8;
    const crease = g.createLinearGradient(0, top - 6, 0, top);
    crease.addColorStop(0, "rgba(4,10,24,0)");
    crease.addColorStop(1, "rgba(4,10,24,.4)");
    g.fillStyle = crease;
    g.fillRect(0, top - 6, w, 6);
    twill(g, 0, top, w, H - top, DENIM, { dark: 0.3, light: 0.09 });
    streaks(g, 0, top, w, H - top, 30, P);
    specks(g, 0, top, w, H - top, 340, { period: P });
    g.fillStyle = "rgba(205,220,245,.5)";
    g.fillRect(0, top, w, 0.9);
    for (let x = 0; x < w; x += 3.2) {
      g.save();
      g.translate(x, 15);
      g.rotate(-0.35);
      g.strokeStyle = thread(g, 0, -1, 0, 1);
      g.lineWidth = 0.6;
      g.beginPath();
      g.ellipse(0, 0, 1.9, 0.9, 0, 0, TAU);
      g.stroke();
      g.restore();
    }
    g.fillStyle = "rgba(8,16,36,.42)";
    g.fillRect(0, 22, w, 9);
    for (const y of [21.4, 31]) {
      g.fillStyle = "rgba(200,216,242,.38)";
      g.fillRect(0, y, w, 0.8);
    }
    for (let i = 0; i < 300; i++) {
      const u = rand(0, P), y = rand(21, 32);
      g.fillStyle = `rgba(225,234,248,${rand(0.08, 0.3).toFixed(3)})`;
      for (const k of [0, 1]) g.fillRect(u + k * P, y, rand(0.6, 2.4), 0.4);
    }
    const wear = g.createLinearGradient(0, 34, 0, H);
    wear.addColorStop(0, "rgba(170,195,232,0)");
    wear.addColorStop(1, "rgba(170,195,232,.42)");
    g.fillStyle = wear;
    g.fillRect(0, 34, w, H - 34);
    for (let i = 0; i < 620; i++) {
      const u = rand(0, P), y = 34 + (H - 34) * Math.sqrt(Math.random()), a = 0.15 + 0.55 * (y - 34) / (H - 34);
      g.fillStyle = `rgba(236,241,248,${a.toFixed(3)})`;
      for (const k of [0, 1]) g.fillRect(u + k * P, y, rand(1, 5.5), 0.45);
    }
    g.fillStyle = WEFT;
    g.fillRect(0, H - 1.2, w, 1.2);
  }) };
}
function weaveFray(count, length) {
  return tile(16, 48, (g) => {
    g.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const x = rand(4, 12), len = length * rand(0.55, 1), curl = rand(-3.5, 3.5), warp = Math.random() < 0.22;
      g.strokeStyle = warp ? Math.random() < 0.5 ? INDIGO_LIT : "#2a426a" : Math.random() < 0.5 ? WEFT : "#d3dce8";
      g.lineWidth = rand(0.35, 0.7);
      g.beginPath();
      g.moveTo(x, 0);
      g.bezierCurveTo(x + curl * 0.3, len * 0.35, x - curl, len * 0.7, x + curl * 0.6, len);
      g.stroke();
      if (!warp && Math.random() < 0.4) {
        g.fillStyle = "rgba(240,244,250,.7)";
        g.beginPath();
        g.arc(x + curl * 0.6, len, 0.6, 0, TAU);
        g.fill();
      }
    }
  });
}
function weaveDenim() {
  return { body: weaveBody(), waistband: weaveWaistband(), hem: weaveHem(), fray: [weaveFray(7, 30), weaveFray(5, 40), weaveFray(8, 22), weaveFray(6, 46)] };
}

// source-references/vara-studio-main/dist/ornaments.js
var $2 = (s) => document.querySelector(s);
var clamp3 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var mix3 = (a, b, t) => a + (b - a) * t;
var smooth2 = (t) => t * t * (3 - 2 * t);
var rand2 = (a, b) => a + Math.random() * (b - a);
var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
var pointer = { x: -999, y: -999 };
var sprite = (size, draw) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  g.translate(size / 2, size / 2);
  draw(g, size / 2 - 2);
  return c;
};
var watch = (fn) => {
  addEventListener("resize", fn, { passive: true });
  new ResizeObserver(fn).observe(document.body);
  document.fonts?.ready.then(fn);
  addEventListener("load", fn);
  fn();
};
function initDrape() {
  const world = $2(".world-intro"), archive = $2("#collections");
  if (!world || !archive) return;
  const canvas = document.createElement("canvas");
  canvas.className = "drape";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d"), body = document.body, root = document.documentElement;
  let art = weaveDenim(), twill2 = ctx.createPattern(art.body.canvas, "repeat");
  document.fonts?.ready.then(() => {
    art = weaveDenim();
    twill2 = ctx.createPattern(art.body.canvas, "repeat");
  });
  let W = 0, H = 0, dpr = 1, size = 1, span = null, blank = true, clock = 0, lean = { x: -999, y: -999 }, threads = [];
  watch(() => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = root.clientWidth;
    H = root.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    blank = false;
    size = W <= 700 ? 0.66 : W < 1100 ? 0.84 : 1;
    const y = scrollY, w = world.getBoundingClientRect(), a = archive.getBoundingClientRect();
    span = { start: w.top + y - H * 0.35, enter: w.top + y + H * 0.15, leave: a.top + y + a.height - H * 1.5, end: a.top + y + a.height - H * 0.8 };
    const gap = 7 * size, count = Math.ceil(W / gap) + 2;
    if (threads.length !== count) threads = Array.from({ length: count }, (_, i) => ({ x: i * gap - gap * 0.5 + Math.random() * gap * 0.6, angle: 0, spin: 0, kind: Math.floor(Math.random() * 4), length: 0.7 + Math.random() * 0.5 }));
  });
  const readers = ["#header", ".world-intro .section-line", ".split-heading", ".world-intro-bottom", ".archive-heading", ".archive-footer", ".crosshair"].map((s) => $2(s)).filter(Boolean);
  let toned = false;
  function setTone(top, bottom, amp, cover) {
    const live = bottom > top && top < H && bottom > 0;
    if (!live && !toned) return;
    toned = live;
    for (const el of readers) {
      const r = el.getBoundingClientRect(), y = r.top + r.height / 2;
      el.classList.toggle("on-drape", live && y > top + amp * 0.6 && y < bottom - amp * 0.6);
    }
    body.classList.toggle("draped", live && pointer.y > top && pointer.y < bottom);
    if (cover > 0.8) world.classList.add("in");
    else if (cover < 0.15) world.classList.remove("in");
  }
  const wave = (x, t, seed) => 0.62 * Math.sin(x * 62e-4 + t * 1.15 + seed) + 0.38 * Math.sin(x * 0.0147 - t * 0.83 + seed * 1.7) + 0.16 * Math.sin(x * 0.031 + t * 2.1 + seed * 0.6);
  const reach = (x, base) => {
    const near = clamp3(1 - Math.abs(lean.y - base) / 240);
    if (!near) return 0;
    return clamp3((lean.y - base) * 0.35, -26, 26) * near * Math.exp(-((x - lean.x) ** 2) / (2 * 120 * 120));
  };
  function strip(piece, edge, lift) {
    const P = piece.period * size, h = piece.height * size, step = 8, scale = RES / size;
    for (let x = -step; x < W + step; x += step) {
      const y0 = edge(x), y1 = edge(x + step), src = (x % P + P) % P;
      ctx.setTransform(dpr, dpr * (y1 - y0) / step, 0, dpr, dpr * x, dpr * (y0 - lift * h));
      ctx.drawImage(piece.canvas, src * scale, 0, step * scale, piece.height * RES, 0, 0, step + 0.6, h);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function pleats(t, seed, amp) {
    const g = ctx.createLinearGradient(0, 0, W, 0), N = 36;
    for (let i = 0; i <= N; i++) {
      const x = i / N * W, slope = (wave(x + 2, t, seed) - wave(x - 2, t, seed)) / 4 * amp, s = clamp3(slope * 2.6, -1, 1);
      g.addColorStop(i / N, s < 0 ? `rgba(4,10,26,${(-s * 0.32).toFixed(3)})` : `rgba(190,212,250,${(s * 0.12).toFixed(3)})`);
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  function light(t, scroll) {
    ctx.save();
    ctx.globalCompositeOperation = "soft-light";
    const p = ((scroll * 3e-4 + t * 0.025) % 1 + 1) % 1, shot = ctx.createLinearGradient(0, H * (p * 0.5 - 0.3), W, H * (1.3 - p * 0.5));
    shot.addColorStop(0, "rgba(150,190,255,.42)");
    shot.addColorStop(0.48, "rgba(20,40,90,0)");
    shot.addColorStop(1, "rgba(70,40,150,.4)");
    ctx.fillStyle = shot;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "screen";
    const diag = Math.hypot(W, H), run = diag * 1.25, phase = ((scroll * 0.22 + t * 16) % run + run) % run;
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.62);
    for (let i = 0; i < 2; i++) {
      const c = (i / 2 * run + phase) % run - diag * 0.62, g = ctx.createLinearGradient(c - diag * 0.14, 0, c + diag * 0.14, 0);
      g.addColorStop(0, "rgba(170,200,250,0)");
      g.addColorStop(0.5, "rgba(185,210,250,.1)");
      g.addColorStop(1, "rgba(170,200,250,0)");
      ctx.fillStyle = g;
      ctx.fillRect(c - diag * 0.14, -diag, diag * 0.28, diag * 2);
    }
    ctx.restore();
  }
  function fray(edge, t, dt) {
    const s = dt / 1e3, breeze = 1 + Math.min(Math.abs(state.velocity), 3) * 0.8;
    for (const k of threads) {
      const y = edge(k.x), slope = (edge(k.x + 3) - edge(k.x - 3)) / 6;
      let target = slope * 0.9 + Math.sin(t * 1.8 + k.x * 0.045) * 0.09 * breeze;
      const dx = k.x - pointer.x, dy = y + 20 - pointer.y;
      if (dx * dx + dy * dy < 4900) target += clamp3(dx / 70) * 0.7 - clamp3(-dx / 70) * 0.7;
      if (!state.paused) {
        k.spin += ((target - k.angle) * 42 - k.spin * 5.5) * s;
        k.angle += k.spin * s;
      }
      const sprite2 = art.fray[k.kind], c = Math.cos(k.angle) * dpr * size * k.length, sn = Math.sin(k.angle) * dpr * size * k.length;
      ctx.setTransform(c, sn, -sn, c, dpr * k.x, dpr * (y - 1));
      ctx.drawImage(sprite2, -8, 0, 16, 48);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function draw(top, bottom, amp, t, scroll, dt, padTop, padBottom) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const upper = top > -padTop + 1, lower = bottom < H + padBottom - 1;
    const topEdge = (x) => top + wave(x, t, 0) * amp + reach(x, top), bottomEdge = (x) => bottom + wave(x, t, 2.4) * amp + reach(x, bottom);
    const region = new Path2D();
    if (upper) {
      for (let x = -16; x <= W + 16; x += 8) x === -16 ? region.moveTo(x, topEdge(x)) : region.lineTo(x, topEdge(x));
    } else {
      region.moveTo(-40, -40);
      region.lineTo(W + 40, -40);
    }
    if (lower) {
      for (let x = W + 16; x >= -16; x -= 8) region.lineTo(x, bottomEdge(x));
    } else {
      region.lineTo(W + 40, H + 40);
      region.lineTo(-40, H + 40);
    }
    region.closePath();
    ctx.save();
    if (upper || lower) {
      ctx.shadowColor = "rgba(8,18,40,.34)";
      ctx.shadowBlur = 38;
    }
    ctx.fillStyle = DENIM;
    ctx.fill(region);
    ctx.restore();
    ctx.save();
    ctx.clip(region);
    twill2.setTransform(new DOMMatrix().translate(0, -(scroll % (art.body.size * size))).scale(size / RES));
    ctx.fillStyle = twill2;
    ctx.fillRect(0, 0, W, H);
    pleats(t, upper ? 0 : 2.4, amp);
    if (upper) strip(art.waistband, topEdge, 0);
    if (lower) strip(art.hem, bottomEdge, 1);
    light(t, scroll);
    ctx.restore();
    if (lower) fray(bottomEdge, t, dt);
  }
  onFrame((time, dt) => {
    if (!span) return;
    if (!state.paused) clock += dt;
    lean.x = lean.x < -900 ? pointer.x : mix3(lean.x, pointer.x, 1 - Math.exp(-dt / 160));
    lean.y = lean.y < -900 ? pointer.y : mix3(lean.y, pointer.y, 1 - Math.exp(-dt / 160));
    const { scroll, velocity } = state, t = clock / 1e3;
    const enter = smooth2(clamp3((scroll - span.start) / (span.enter - span.start))), leave = smooth2(clamp3((scroll - span.leave) / (span.end - span.leave)));
    const amp = H * 0.035 * (1 + Math.min(Math.abs(velocity), 3) * 0.35), padTop = amp * 1.3 + art.waistband.height * size + 50, padBottom = amp * 1.3 + art.hem.height * size + 50;
    const top = mix3(H + padBottom, -padTop, enter), bottom = mix3(H + padBottom, -padTop, leave);
    setTone(top, bottom, amp, clamp3((Math.min(bottom, H) - Math.max(top, 0)) / H));
    if (top >= H + padBottom - 1 || bottom <= top + 1) {
      if (!blank) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        blank = true;
      }
      return;
    }
    blank = false;
    draw(top, bottom, amp, t, scroll, dt, padTop, padBottom);
  });
}
var heart = (g, r) => {
  g.beginPath();
  g.moveTo(0, r * 0.85);
  g.bezierCurveTo(-r * 1.25, -r * 0.05, -r * 0.55, -r * 1.05, 0, -r * 0.42);
  g.bezierCurveTo(r * 0.55, -r * 1.05, r * 1.25, -r * 0.05, 0, r * 0.85);
  g.closePath();
};
var holo = (g, r) => {
  const f = g.createLinearGradient(-r, -r, r, r);
  f.addColorStop(0, "#ffd1ec");
  f.addColorStop(0.3, "#b9f3ff");
  f.addColorStop(0.55, "#d9c8ff");
  f.addColorStop(0.8, "#fff3c9");
  f.addColorStop(1, "#f5b8ff");
  return f;
};
function initConfetti() {
  const stage = $2(".campaign-stage"), section = $2("#bridal");
  if (!stage || !section) return;
  const canvas = document.createElement("canvas");
  canvas.className = "confetti";
  canvas.setAttribute("aria-hidden", "true");
  stage.querySelector(".campaign-shade").after(canvas);
  const ctx = canvas.getContext("2d");
  const kinds = [
    [0.28, sprite(44, (g, r) => {
      heart(g, r * 0.85);
      const f = g.createRadialGradient(-r * 0.3, -r * 0.35, 1, 0, 0, r);
      f.addColorStop(0, "#ff8fa6");
      f.addColorStop(0.55, "#e8173f");
      f.addColorStop(1, "#8c0a25");
      g.fillStyle = f;
      g.fill();
    })],
    [0.32, sprite(36, (g, r) => {
      g.beginPath();
      g.arc(0, 0, r * 0.8, 0, 6.283);
      g.fillStyle = holo(g, r);
      g.fill();
      g.globalCompositeOperation = "destination-out";
      g.beginPath();
      g.arc(0, 0, r * 0.16, 0, 6.283);
      g.fill();
      g.globalCompositeOperation = "source-over";
      g.strokeStyle = "rgba(255,255,255,.7)";
      g.lineWidth = 1;
      g.beginPath();
      g.arc(0, 0, r * 0.62, 3.6, 4.9);
      g.stroke();
    })],
    [0.2, sprite(40, (g, r) => {
      g.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4, d = i % 2 ? r * 0.3 : r;
        g.lineTo(Math.sin(a) * d, -Math.cos(a) * d);
      }
      g.closePath();
      const f = g.createLinearGradient(-r, -r, r, r);
      f.addColorStop(0, "#ffffff");
      f.addColorStop(0.45, "#c3cbdb");
      f.addColorStop(0.7, "#f2f5fa");
      f.addColorStop(1, "#727e98");
      g.fillStyle = f;
      g.fill();
    })],
    [0.2, sprite(40, (g, r) => {
      g.fillStyle = holo(g, r);
      g.fillRect(-r * 0.9, -r * 0.24, r * 1.8, r * 0.48);
    })]
  ];
  const pick = () => {
    let u = Math.random();
    for (const [weight, art] of kinds) if ((u -= weight) <= 0) return art;
    return kinds[0][1];
  };
  let W = 0, H = 0, dpr = 1, geo2 = null, blank = true;
  const spawn = () => ({ x: rand2(0, W), y: rand2(-H * 0.1, H), z: rand2(0.45, 1.15), art: pick(), size: rand2(0.32, 0.55), rot: rand2(0, 6.28), spin: rand2(-1.6, 1.6), flip: rand2(0, 6.28), flipSpeed: rand2(1.5, 4), sway: rand2(18, 46), swayF: rand2(0.6, 1.4), phase: rand2(0, 6.28), fall: rand2(38, 70), t: 0, wind: rand2(-8, 14) });
  let bits = [];
  watch(() => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = stage.clientWidth;
    H = stage.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    blank = false;
    const r = section.getBoundingClientRect();
    geo2 = { top: r.top + scrollY, h: r.height };
    if (!bits.length) bits = Array.from({ length: W <= 700 ? 34 : 70 }, spawn);
  });
  onFrame((time, dt) => {
    if (!geo2 || !W) return;
    const { scroll, height, velocity } = state;
    if (scroll < geo2.top - height || scroll > geo2.top + geo2.h) {
      if (!blank) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        blank = true;
      }
      return;
    }
    blank = false;
    const s = dt / 1e3, box = canvas.getBoundingClientRect(), px = pointer.x - box.left, py = pointer.y - box.top;
    const active = Math.round(bits.length * (0.45 + 0.55 * smooth2(clamp3((scroll - geo2.top) / Math.max(1, geo2.h - height) * 1.8))));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits.forEach((p, i) => {
      if (!state.paused) {
        p.t += s;
        let vx = Math.cos(p.t * p.swayF + p.phase) * p.sway + p.wind, vy = p.fall * p.z - velocity * 240 * p.z;
        const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy) || 1;
        if (d < 130) {
          const push = (1 - d / 130) * 260;
          vx += dx / d * push;
          vy += dy / d * push;
        }
        p.x += vx * s;
        p.y += vy * s;
        p.rot += p.spin * s;
        p.flip += p.flipSpeed * s;
        if (p.y > H + 30) {
          p.y = -30;
          p.x = rand2(0, W);
        } else if (p.y < -60) {
          p.y = H + 20;
          p.x = rand2(0, W);
        }
        if (p.x < -30) p.x = W + 30;
        else if (p.x > W + 30) p.x = -30;
      }
      if (i >= active) return;
      const sc = p.size * p.z * dpr, c = Math.cos(p.rot) * sc, sn = Math.sin(p.rot) * sc, fy = Math.cos(p.flip);
      ctx.setTransform(c, sn, -sn * fy, c * fy, p.x * dpr, p.y * dpr);
      ctx.globalAlpha = 0.5 + 0.5 * Math.min(1, p.z);
      ctx.drawImage(p.art, -p.art.width / 2, -p.art.height / 2);
    });
    ctx.globalAlpha = 1;
  });
}
function initSparkles() {
  if (!fine) return;
  const layer = document.createElement("div");
  layer.className = "spark-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  let lx = null, ly = null, travelled = 0, alive = 0;
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || document.body.classList.contains("modal-open")) return;
    if (lx === null) {
      lx = e.clientX;
      ly = e.clientY;
      return;
    }
    travelled += Math.hypot(e.clientX - lx, e.clientY - ly);
    lx = e.clientX;
    ly = e.clientY;
    while (travelled > 22) {
      travelled -= 22;
      if (alive >= 28) break;
      const spark = document.createElement("i");
      spark.className = "spark";
      alive++;
      spark.style.cssText = `translate:${(e.clientX + rand2(-8, 8)).toFixed(1)}px ${(e.clientY + rand2(-8, 8)).toFixed(1)}px;--s:${rand2(5, 11).toFixed(1)}px;--dx:${rand2(-18, 18).toFixed(1)}px;--dy:${rand2(8, 34).toFixed(1)}px;--life:${rand2(0.55, 0.95).toFixed(2)}s`;
      spark.addEventListener("animationend", () => {
        spark.remove();
        alive--;
      }, { once: true });
      layer.append(spark);
    }
  }, { passive: true });
}
function initOrnaments() {
  if (state.reduced) {
    $2(".world-intro")?.classList.add("in");
    return;
  }
  addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  addEventListener("pointerleave", () => {
    pointer.x = pointer.y = -999;
  });
  initDrape();
  initConfetti();
  initSparkles();
}

// source-references/vara-studio-main/dist/interactions.js
var $3 = (s) => document.querySelector(s);
var $$ = (s, root = document) => [...root.querySelectorAll(s)];
var clamp4 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var mix4 = (a, b, t) => a + (b - a) * t;
var smooth3 = (t) => t * t * (3 - 2 * t);
var segment2 = (p, a, b) => smooth3(clamp4((p - a) / (b - a)));
var damp = (dt, ms) => 1 - Math.exp(-dt / ms);
var EASE = "cubic-bezier(.22,1,.36,1)";
var CURTAIN = "cubic-bezier(.76,0,.24,1)";
var fine2 = matchMedia("(hover: hover) and (pointer: fine)").matches;
var calm = () => state.reduced;
var pointer2 = { x: -500, y: -500, nx: 0, ny: 0, sx: 0, sy: 0 };
var geo = { drift: [], marquees: [], reveal: [] };
var cursor = null;
var scrollSign = 1;
var pendingImages = [];
function split(el, mode = "words") {
  if (!el || el.querySelector(".sw")) return el;
  el.dataset.split = mode;
  let index = 0;
  const label = el.textContent.replace(/\s+/g, " ").trim();
  const piece = (text) => {
    const outer = document.createElement("span"), inner = document.createElement("span");
    outer.className = "sw";
    inner.className = "swi";
    inner.style.setProperty("--i", index++);
    inner.textContent = text;
    outer.append(inner);
    return outer;
  };
  const walk = (node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of child.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.append(" ");
            continue;
          }
          if (mode === "chars") {
            const word = document.createElement("span");
            word.className = "sw-word";
            for (const c of part) word.append(piece(c));
            frag.append(word);
          } else frag.append(piece(part));
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") walk(child);
    }
  };
  walk(el);
  if (mode === "chars") {
    const shell = document.createElement("span"), sr = document.createElement("span");
    shell.setAttribute("aria-hidden", "true");
    shell.append(...el.childNodes);
    sr.className = "sr-only";
    sr.textContent = label;
    el.append(sr, shell);
  }
  return el;
}
function revealText(el, delay = 0) {
  if (!el || calm()) return;
  split(el, el.dataset.split === "chars" ? "chars" : "words");
  el.classList.remove("in");
  el.style.setProperty("--o", `${delay}s`);
  void el.offsetWidth;
  requestAnimationFrame(() => el.classList.add("in"));
}
var io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.classList.add("in");
    io.unobserve(e.target);
  }
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
var observe = (el) => {
  if (el && !el.closest("[data-stage]")) io.observe(el);
};
function choreograph(root, { heading, chars = false, skip } = {}) {
  if (!root) return;
  let delay = 0;
  for (const child of root.children) {
    if (skip && child.matches(skip)) continue;
    if (heading && child.matches(heading)) {
      split(child, chars ? "chars" : "words");
      child.style.setProperty("--o", `${delay}s`);
      delay += 0.16;
      continue;
    }
    child.classList.add("fade");
    child.style.setProperty("--d", `${delay}s`);
    delay += 0.08;
  }
  observe(root);
}
function setupReveals() {
  const roots = [[".spread-caption", { heading: "h2" }], [".editorial-copy", { heading: "h2" }], [".focus-copy", { heading: "h2" }], [".campaign-message", { heading: "p" }], [".archive-heading", { heading: "h2" }], [".contemporary-center", { heading: "h2", skip: "img" }], [".craft-title", { heading: "span" }], [".craft-copy", { heading: "p" }], [".last-copy", { heading: "h2", skip: "img" }], [".silk-foot", { heading: "p", chars: true }], [".world-intro-bottom"], [".section-line"], [".footer-top", { skip: ".footer-brand" }], [".footer-bottom"]];
  for (const [s, options] of roots) $$(s).forEach((el) => choreograph(el, options));
  $$("main figcaption").forEach((el) => {
    el.classList.add("fade");
    observe(el);
  });
  const images = [[".editorial-large .image-button", "up"], [".editorial-small .image-button", "down"], [".contemporary-main .image-button", "up"], [".contemporary-center>img", "up"], [".contemporary-side .image-button", "down"], [".last-main .image-button", "up"], [".last-copy>img", "up"], [".spread-detail", "left"]];
  for (const [s, from] of images) $$(s).forEach((el) => {
    el.classList.add("img-reveal");
    el.dataset.from = from;
    if (!el.closest("[data-stage]")) pendingImages.push(el);
  });
}
function roll(el) {
  const node = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
  if (!node) return;
  if (!el.hasAttribute("aria-label")) el.setAttribute("aria-label", el.textContent.replace(/[↗↓↑]/g, "").replace(/\s+/g, " ").trim());
  const wrap = document.createElement("span");
  wrap.className = "roll";
  wrap.setAttribute("aria-hidden", "true");
  for (const side of ["roll-a", "roll-b"]) {
    const row = document.createElement("span");
    row.className = side;
    [...node.textContent.trim()].forEach((c, i) => {
      const s = document.createElement("span");
      s.style.setProperty("--i", i);
      s.textContent = c === " " ? "\xA0" : c;
      row.append(s);
    });
    wrap.append(row);
  }
  node.replaceWith(wrap);
  el.classList.add("roll-host");
}
function runLoader() {
  const html = document.documentElement, loader = $3(".loader");
  if (!loader) return;
  if (!html.classList.contains("is-loading")) {
    loader.remove();
    return;
  }
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  holdIntro();
  const frame = loader.querySelector(".loader-frame"), count = loader.querySelector(".loader-count"), line = loader.querySelector(".loader-line>span");
  const sources = [...new Set(products.map((p) => `assets/${p.image}.webp`))], images = [];
  let loaded = 0, fonts = 0, shown = 0, swap = 0, turn = 0, leaving = false;
  document.fonts?.ready.then(() => fonts = 1);
  for (const src of sources) {
    const img = new Image();
    img.alt = "";
    img.src = src;
    const settle = () => {
      loaded++;
      if (img.naturalWidth) {
        frame.append(img);
        images.push(img);
      }
    };
    (img.decode ? img.decode() : new Promise((ok, no) => {
      img.onload = ok;
      img.onerror = no;
    })).then(settle, settle);
  }
  const start = performance.now();
  function tick(now) {
    const elapsed = now - start, goal = Math.min((loaded + fonts) / (sources.length + 1), elapsed / 1150);
    shown += (goal - shown) * 0.14;
    if (goal >= 1 && shown > 0.985) shown = 1;
    count.textContent = String(Math.round(shown * 100)).padStart(3, "0");
    line.style.transform = `scaleX(${shown.toFixed(4)})`;
    loader.style.setProperty("--p", shown.toFixed(4));
    if (images.length && now - swap > 140) {
      swap = now;
      images.forEach((img, i) => img.classList.toggle("on", i === turn % images.length));
      turn++;
    }
    if (shown >= 1 || elapsed > 4800) return leave();
    requestAnimationFrame(tick);
  }
  function leave() {
    if (leaving) return;
    leaving = true;
    count.textContent = "100";
    line.style.transform = "scaleX(1)";
    loader.style.setProperty("--p", "1");
    loader.classList.add("done");
    setTimeout(() => {
      beginIntro();
      document.dispatchEvent(new Event("vara:intro"));
      const finish = () => {
        html.classList.remove("is-loading");
        loader.remove();
      };
      loader.animate([{ clipPath: "inset(0% 0 0% 0)" }, { clipPath: "inset(50% 0 50% 0)" }], { duration: 1050, easing: CURTAIN, fill: "forwards" }).finished.then(finish, finish);
    }, 480);
  }
  requestAnimationFrame(tick);
}
function initSmoothScroll() {
  if (!fine2 || calm()) return;
  state.smooth = true;
  const html = document.documentElement;
  let target = scrollY, current = scrollY, written = scrollY, running = false, last = 0, tween = null;
  const limit = () => html.scrollHeight - innerHeight;
  const blocked = () => document.body.classList.contains("modal-open") || html.classList.contains("is-loading");
  function step(time) {
    if (!running) return;
    const dt = Math.min(time - last || 16, 48);
    last = time;
    if (tween) {
      const t = clamp4((time - tween.start) / tween.duration);
      current = mix4(tween.from, tween.to, t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      if (t >= 1) {
        tween = null;
        target = current;
      }
    } else {
      current = mix4(current, target, damp(dt, 95));
      if (Math.abs(target - current) < 0.35) current = target;
    }
    written = current;
    scrollTo({ top: current, behavior: "instant" });
    if (tween || current !== target) requestAnimationFrame(step);
    else running = false;
  }
  const run = () => {
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(step);
    }
  };
  addEventListener("wheel", (e) => {
    if (e.ctrlKey || blocked() || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (!running) current = target = scrollY;
    tween = null;
    target = clamp4(target + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1), 0, limit());
    run();
  }, { passive: false });
  addEventListener("scroll", () => {
    if (running && Math.abs(scrollY - written) > 4) {
      running = false;
      tween = null;
    }
    if (!running) current = target = scrollY;
  }, { passive: true });
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.('a[href^="#"]');
    if (!link || link.classList.contains("skip") || e.defaultPrevented) return;
    const hash = link.getAttribute("href"), goal = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!goal) return;
    e.preventDefault();
    const to = hash === "#home" ? 0 : clamp4(goal.getBoundingClientRect().top + scrollY - 90, 0, limit());
    current = scrollY;
    target = to;
    tween = { from: current, to, start: performance.now(), duration: clamp4(Math.abs(to - current) * 0.3, 700, 1800) };
    run();
    history.replaceState(null, "", hash);
  });
}
function initLoupe() {
  const craft = $3(".craft"), photo = $3(".craft-photo");
  if (!craft || !photo) return null;
  const lens = document.createElement("div");
  lens.className = "loupe";
  lens.setAttribute("aria-hidden", "true");
  $3(".craft-photo-wrap").after(lens);
  const Z = 2.6, R = 115;
  let on = false, x = 0, y = 0;
  onFrame((time, dt) => {
    if (!on && !lens.classList.contains("on")) return;
    const c = craft.getBoundingClientRect(), r = photo.getBoundingClientRect();
    x = mix4(x, pointer2.x, damp(dt, 70));
    y = mix4(y, pointer2.y, damp(dt, 70));
    const nw = photo.naturalWidth || 1024, nh = photo.naturalHeight || 1536, s = Math.max(r.width / nw, r.height / nh), rw = nw * s, rh = nh * s, ox = r.left + (r.width - rw) / 2, oy = r.top + (r.height - rh) / 2;
    lens.style.translate = `${(x - c.left).toFixed(1)}px ${(y - c.top).toFixed(1)}px`;
    lens.style.backgroundSize = `${(rw * Z).toFixed(0)}px ${(rh * Z).toFixed(0)}px`;
    lens.style.backgroundPosition = `${(R - (x - ox) * Z).toFixed(1)}px ${(R - (y - oy) * Z).toFixed(1)}px`;
  });
  return { toggle(v) {
    if (v === on) return;
    on = v;
    if (v) {
      x = pointer2.x;
      y = pointer2.y;
    }
    lens.classList.toggle("on", v);
  } };
}
function initCursor() {
  if (!fine2 || calm()) return null;
  const html = document.documentElement, root = document.createElement("div"), label = document.createElement("div");
  root.className = "cursor";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = '<span class="cursor-ring"></span><span class="cursor-dot"></span>';
  label.className = "cursor-label";
  label.setAttribute("aria-hidden", "true");
  label.innerHTML = "<span></span>";
  document.body.append(root, label);
  html.classList.add("has-cursor");
  const ring = root.firstElementChild, dot = root.lastElementChild, text = label.firstElementChild, loupe = initLoupe();
  const VIEW = ".ribbon-card,.archive-card,.image-button,.product-image,.bag-item>button";
  const LABELS = { view: "VIEW", zoom: "ZOOM +", "zoom-out": "CLOSE \u2212", drag: "DRAG" };
  let rx = 0, ry = 0, lx = 0, ly = 0, ringS = 1, dotS = 1, labelS = 0, mode = "", seen = false, pressed = false, lastScroll = 0, lastCheck = 0, wasDragging = false;
  const resolve = (el) => {
    if (!el?.closest) return "";
    if (el.closest("input,select,textarea")) return "text";
    if (state.dragging) return "drag";
    const gallery = el.closest(".product-gallery");
    if (gallery) return gallery.classList.contains("zoomed") ? "zoom-out" : "zoom";
    if (el.closest(VIEW)) return "view";
    if (el.closest("a,button,summary,[role=button],label")) return "link";
    if (el.closest(".ribbon") && state.heroProgress < 0.12) return "drag-hint";
    if (el.closest(".craft")) return "loupe";
    return "";
  };
  const apply = (next) => {
    if (next === mode) return;
    mode = next;
    root.classList.toggle("is-link", mode === "link");
    root.classList.toggle("is-drag", mode === "drag-hint");
    if (LABELS[mode]) text.textContent = LABELS[mode];
    loupe?.toggle(mode === "loupe");
  };
  const recheck = () => apply(resolve(document.elementFromPoint(pointer2.x, pointer2.y)));
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (!seen) {
      seen = true;
      rx = lx = e.clientX;
      ry = ly = e.clientY;
      root.classList.add("on");
    }
    apply(resolve(e.target));
  }, { passive: true });
  document.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
      seen = false;
      root.classList.remove("on");
      apply("");
    }
  });
  addEventListener("pointerdown", () => pressed = true);
  addEventListener("pointerup", () => pressed = false);
  addEventListener("click", () => requestAnimationFrame(recheck), true);
  onFrame((time, dt) => {
    if (!seen) return;
    if (state.dragging !== wasDragging || Math.abs(state.scroll - lastScroll) > 40 && time - lastCheck > 120) {
      wasDragging = state.dragging;
      lastScroll = state.scroll;
      lastCheck = time;
      recheck();
    }
    const { x, y } = pointer2, labelled = !!LABELS[mode];
    rx = mix4(rx, x, damp(dt, 85));
    ry = mix4(ry, y, damp(dt, 85));
    lx = mix4(lx, x, damp(dt, 110));
    ly = mix4(ly, y, damp(dt, 110));
    ringS = mix4(ringS, (labelled || mode === "loupe" || mode === "text" ? 0 : mode === "link" ? 1.7 : mode === "drag-hint" ? 1.25 : 1) * (pressed ? 0.82 : 1), damp(dt, 90));
    dotS = mix4(dotS, mode === "" || mode === "drag-hint" ? 1 : 0, damp(dt, 70));
    labelS = mix4(labelS, labelled ? pressed ? 0.9 : 1 : 0, damp(dt, 100));
    const dx = x - rx, dy = y - ry, stretch = Math.min(Math.hypot(dx, dy) / 90, 0.38), a = Math.atan2(dy, dx);
    ring.style.transform = `translate3d(${rx.toFixed(1)}px,${ry.toFixed(1)}px,0) rotate(${a.toFixed(3)}rad) scale(${(ringS * (1 + stretch)).toFixed(3)},${(ringS * (1 - stretch * 0.45)).toFixed(3)}) rotate(${(-a).toFixed(3)}rad)`;
    dot.style.transform = `translate3d(${x}px,${y}px,0) scale(${dotS.toFixed(3)})`;
    label.style.transform = `translate3d(${lx.toFixed(1)}px,${ly.toFixed(1)}px,0) scale(${labelS.toFixed(3)})`;
  });
  return { host(el) {
    if (el) {
      el.append(root, label);
      html.classList.add("has-cursor");
      root.hidden = label.hidden = false;
      recheck();
    } else {
      html.classList.remove("has-cursor");
      root.hidden = label.hidden = true;
    }
  } };
}
function cursorHost() {
  if (!cursor) return;
  const top = $$("dialog[open]").pop();
  cursor.host(!top ? document.body : top.matches("#shop-dialog,#product-dialog,#menu-dialog") ? top : null);
}
var MAGNET = ".pill,.text-link,.light-link,.icon-button,.bag-button,.menu-button,.motion-control,.footer-explore,.desktop-nav>*,.section-line>button,.archive-footer>button,.hero-bottom>a,.footer-bottom>a,.close-button,.back-button,.product-scene-nav>button,.wish-button";
function initMagnets() {
  if (!fine2 || calm()) return;
  const live = /* @__PURE__ */ new Map();
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest?.(MAGNET);
    if (!el || live.get(el)?.on) return;
    const r = el.getBoundingClientRect(), m = live.get(el) || { x: 0, y: 0, tx: 0, ty: 0 };
    Object.assign(m, { on: true, cx: r.left + r.width / 2 - m.x, cy: r.top + r.height / 2 - m.y, reach: Math.min(18, Math.max(6, Math.min(r.width, r.height) * 0.45)), pull: el.matches(".text-link,.light-link,.footer-explore,.desktop-nav>*") ? 0.2 : 0.35 });
    live.set(el, m);
  });
  document.addEventListener("pointerout", (e) => {
    const el = e.target.closest?.(MAGNET);
    if (!el || el.contains(e.relatedTarget)) return;
    const m = live.get(el);
    if (m) {
      m.on = false;
      m.tx = m.ty = 0;
    }
  });
  addEventListener("pointermove", (e) => {
    for (const m of live.values()) if (m.on) {
      m.tx = clamp4((e.clientX - m.cx) * m.pull, -m.reach, m.reach);
      m.ty = clamp4((e.clientY - m.cy) * m.pull, -m.reach, m.reach);
    }
  }, { passive: true });
  onFrame((time, dt) => {
    for (const [el, m] of live) {
      m.x = mix4(m.x, m.tx, damp(dt, m.on ? 100 : 220));
      m.y = mix4(m.y, m.ty, damp(dt, m.on ? 100 : 220));
      if (!m.on && Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05) {
        el.style.translate = "";
        live.delete(el);
        continue;
      }
      el.style.translate = `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
    }
  });
}
function initTilt() {
  if (!fine2 || calm()) return;
  let current = null;
  const reset = (el) => {
    if (el) {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
  };
  addEventListener("pointermove", (e) => {
    const el = e.target.closest?.(".archive-card,.product-card .product-image");
    if (el !== current) {
      reset(current);
      current = el;
    }
    if (!el) return;
    const r = el.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(nx * 14).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-ny * 12).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
  }, { passive: true });
}
function initFooter() {
  const brand = $3(".footer-brand");
  if (!brand || calm()) return;
  const node = [...brand.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
  if (!node) return;
  brand.setAttribute("aria-label", "V\u0101ra Studio. Back to top");
  const word = document.createElement("span");
  word.className = "fb-word";
  word.setAttribute("aria-hidden", "true");
  const letters = [...node.textContent.trim()].map((c) => {
    const el = document.createElement("span");
    el.className = "fl";
    el.textContent = c;
    word.append(el);
    return { el, lift: 0, target: 0, lean: 0, side: 0 };
  });
  node.replaceWith(word);
  if (fine2) {
    brand.addEventListener("pointermove", (e) => {
      const size = parseFloat(getComputedStyle(word).fontSize);
      for (const l of letters) {
        const r = l.el.getBoundingClientRect(), cx = r.left + r.width / 2, k = clamp4(1 - Math.abs(e.clientX - cx) / (r.width * 1.6));
        l.target = -k * k * size * 0.16;
        l.side = Math.sign(e.clientX - cx) * k;
      }
    });
    brand.addEventListener("pointerleave", () => letters.forEach((l) => {
      l.target = 0;
      l.side = 0;
    }));
  }
  onFrame((time, dt) => {
    if (!geo.footer) return;
    const p = clamp4((state.scroll + state.height - geo.footer.top) / geo.footer.h);
    letters.forEach((l, i) => {
      const rise2 = segment2(p, 0.05 + i * 0.06, 0.55 + i * 0.06);
      l.lift = mix4(l.lift, l.target, damp(dt, 150));
      l.lean = mix4(l.lean, l.side, damp(dt, 150));
      l.el.style.transform = `translateY(${((1 - rise2) * 105).toFixed(2)}%) translateY(${l.lift.toFixed(1)}px) rotate(${(l.lean * -4).toFixed(2)}deg)`;
    });
  });
}
function initMarquees() {
  geo.marquees = $$(".marquee").map((el) => {
    const m = { el, track: el.querySelector(".marquee-track"), unit: 0, dir: Number(el.dataset.dir) || 1, base: el.classList.contains("marquee-small") ? 0.06 : 0.045, offset: 0, slow: 1, hover: false, top: 0, h: 0 };
    el.addEventListener("pointerenter", () => m.hover = true);
    el.addEventListener("pointerleave", () => m.hover = false);
    return m;
  });
}
function fillMarquee(m) {
  const unit = m.track.firstElementChild;
  m.unit = unit.offsetWidth;
  if (!m.unit) return;
  const need = Math.ceil(innerWidth / m.unit) + 2;
  while (m.track.children.length < need) {
    const copy = unit.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    m.track.append(copy);
  }
}
function measure() {
  const y = scrollY, box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { el, top: r.top + y, h: r.height };
  };
  geo.drift = $$(".image-button.img-reveal").map((el) => ({ ...box(el), img: el.querySelector("img") }));
  geo.reveal = pendingImages.map(box);
  geo.world = box($3(".split-heading"));
  geo.craft = box($3(".craft"));
  geo.silk = box($3(".silk-foot"));
  geo.footer = box($3("footer"));
  geo.campaign = box($3("#bridal"));
  if (geo.campaign) geo.campaign.parts = [$3(".campaign-photo"), $3(".word-one"), $3(".word-two")];
  for (const m of geo.marquees) {
    Object.assign(m, box(m.el));
    fillMarquee(m);
  }
}
function tickScene(time, dt) {
  const { scroll, velocity, height, modal } = state, still = calm();
  pointer2.sx = mix4(pointer2.sx, pointer2.nx, damp(dt, 260));
  pointer2.sy = mix4(pointer2.sy, pointer2.ny, damp(dt, 260));
  if (Math.abs(velocity) > 0.01) scrollSign = Math.sign(velocity);
  if (geo.reveal.length) geo.reveal = geo.reveal.filter((g) => {
    if (scroll + height * 0.9 < g.top + Math.min(g.h * 0.15, 120)) return true;
    g.el.classList.add("in");
    pendingImages = pendingImages.filter((el) => el !== g.el);
    return false;
  });
  const skew = still ? 0 : clamp4(velocity * 1.15, -2.6, 2.6);
  for (const g of geo.drift) {
    const d = (scroll + height / 2 - g.top - g.h / 2) / (height + g.h);
    if (Math.abs(d) > 0.62) continue;
    g.img.style.translate = still ? "" : `0 ${(-d * 9).toFixed(2)}%`;
    g.el.style.transform = Math.abs(skew) > 0.03 ? `skewY(${skew.toFixed(2)}deg)` : "";
  }
  if (geo.world && !still) {
    const p = clamp4((scroll + height - geo.world.top) / (height + geo.world.h));
    if (p > 0 && p < 1) {
      const k = (1 - segment2(p, 0.12, 0.5)) * 90, [a, , c] = geo.world.el.children;
      a.style.translate = `${k.toFixed(1)}px 0`;
      c.style.translate = `${(-k).toFixed(1)}px 0`;
    }
  }
  if (geo.craft && !still) {
    const { el, top, h } = geo.craft, through = clamp4((scroll + height - top) / (height + h));
    if (through > 0 && through < 1) {
      const e = smooth3(clamp4((scroll + height - top) / height)), v = ((1 - e) * 10).toFixed(2), s = ((1 - e) * 14).toFixed(2);
      el.style.clipPath = e > 0.999 ? "none" : `inset(${v}% ${s}% 0 ${s}%)`;
      el.querySelector(".craft-photo").style.scale = (1.3 - 0.3 * smooth3(through)).toFixed(4);
      const k = (1 - segment2(through, 0.1, 0.45)) * 70, [a, , c] = el.querySelector(".craft-title").children;
      a.style.translate = `${k.toFixed(1)}px 0`;
      c.style.translate = `${(-k).toFixed(1)}px 0`;
    }
  }
  if (geo.silk && !still) {
    const p = clamp4((scroll + height - geo.silk.top) / (height + geo.silk.h));
    if (p > 0 && p < 1) geo.silk.el.querySelector("p").style.translate = `${((0.5 - p) * 8).toFixed(2)}vw 0`;
  }
  if (fine2 && geo.campaign && !still && scroll > geo.campaign.top - height && scroll < geo.campaign.top + geo.campaign.h) {
    const x = pointer2.sx, y = pointer2.sy, [photo, one, two] = geo.campaign.parts;
    photo.style.translate = `${(-x * 16).toFixed(1)}px ${(-y * 10).toFixed(1)}px`;
    one.style.translate = `${(x * 12).toFixed(1)}px ${(y * 8).toFixed(1)}px`;
    two.style.translate = `${(x * 20).toFixed(1)}px ${(y * 12).toFixed(1)}px`;
  }
  for (const m of geo.marquees) {
    if (!m.unit || scroll + height < m.top - 50 || scroll > m.top + m.h + 50) continue;
    m.slow = mix4(m.slow, m.hover ? 0.15 : 1, damp(dt, 300));
    const speed = (state.paused || still ? 0 : m.base * m.slow) + (still ? 0 : Math.abs(velocity) * 0.35);
    m.offset += speed * dt * m.dir * scrollSign;
    const x = -((m.offset % m.unit + m.unit) % m.unit);
    m.track.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${(-skew * 1.4).toFixed(2)}deg)`;
  }
  if (!modal) {
    const header = $3("#header");
    header.classList.toggle("tucked", scroll < height * 0.9 ? false : velocity > 0.15 ? true : velocity < -0.15 ? false : header.classList.contains("tucked"));
  }
}
var closing = /* @__PURE__ */ new Map();
var isClosing = (dialog) => closing.has(dialog);
var MOTION = {
  shop: { in: [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }], out: [{ clipPath: "inset(0 0 0% 0)" }, { clipPath: "inset(0 0 100% 0)" }], time: [950, 750], easing: [CURTAIN, CURTAIN] },
  menu: { in: [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], out: [{ clipPath: "inset(0 0 0% 0)" }, { clipPath: "inset(0 0 100% 0)" }], time: [900, 700], easing: [CURTAIN, CURTAIN] },
  bag: { in: [{ transform: "translateX(100%)" }, { transform: "none" }], out: [{ transform: "none" }, { transform: "translateX(100%)" }], time: [850, 550], easing: [EASE, "cubic-bezier(.6,0,.8,.3)"] },
  info: { in: [{ opacity: 0, transform: "translateY(28px) scale(.97)" }, { opacity: 1, transform: "none" }], out: [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(14px) scale(.98)" }], time: [750, 350], easing: [EASE, "ease-in"] },
  product: { out: [{ opacity: 1 }, { opacity: 0 }], time: [0, 450], easing: [EASE, "ease-out"] }
};
var kind = (dialog) => dialog.id.replace("-dialog", "");
var fadeBackdrop = (dialog, show, duration) => {
  try {
    return dialog.animate({ opacity: show ? [0, 1] : [1, 0] }, { duration, easing: "ease", fill: show ? "none" : "forwards", pseudoElement: "::backdrop" });
  } catch {
    return null;
  }
};
var rise = (els, delay = 0, step = 55, from = "translateY(28px)") => els.forEach((el, i) => el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 900, delay: delay + i * step, easing: EASE, fill: "backwards" }));
var ENTRANCES = {
  shop: (dialog) => {
    rise($$(":scope>.dialog-top,:scope>.shop-title>.eyebrow,:scope>.shop-toolbar,:scope>.category-tabs,:scope>.subcategories,:scope>.shop-status", dialog), 420, 60);
    revealText($3("#shop-title"), 0.5);
    revealCards(dialog.querySelector(".shop-products"), 650);
    requestAnimationFrame(() => placeIndicator(dialog.querySelector(".category-tabs"), false));
  },
  menu: (dialog) => {
    rise($$(":scope>.dialog-top,:scope>.eyebrow", dialog), 500, 80);
    $$(".menu-links .ml", dialog).forEach((el, i) => el.animate([{ transform: "translateY(115%)" }, { transform: "none" }], { duration: 1100, delay: 330 + i * 70, easing: EASE, fill: "backwards" }));
  },
  bag: (dialog) => rise($$("#bag-content>*:not(.bag-empty),.bag-empty>*", dialog), 300, 60, "translateX(50px)"),
  info: (dialog) => rise($$("#info-content>*", dialog), 180, 60)
};
function dialogIn(dialog) {
  const pending = closing.get(dialog);
  if (pending) {
    closing.delete(dialog);
    pending.forEach((a) => a?.cancel());
  }
  if (calm()) return;
  const m = MOTION[kind(dialog)];
  if (m?.in) {
    dialog.animate(m.in, { duration: m.time[0], easing: m.easing[0] });
    fadeBackdrop(dialog, true, m.time[0] * 0.8);
  }
  ENTRANCES[kind(dialog)]?.(dialog);
}
function dialogOut(dialog, done, instant = false) {
  const pending = closing.get(dialog), m = MOTION[kind(dialog)];
  if (instant || calm() || !m?.out) {
    if (pending) {
      closing.delete(dialog);
      pending.forEach((a) => a?.cancel());
    }
    done();
    return;
  }
  if (pending) return;
  const anims = [dialog.animate(m.out, { duration: m.time[1], easing: m.easing[1], fill: "forwards" }), fadeBackdrop(dialog, false, m.time[1])];
  closing.set(dialog, anims);
  anims[0].finished.then(() => {
    if (closing.get(dialog) !== anims) return;
    closing.delete(dialog);
    done();
    anims.forEach((a) => a?.cancel());
  }).catch(() => {
  });
}
function revealCards(container, delay = 0) {
  if (!container || calm()) return;
  [...container.children].forEach((card, i) => {
    const t = delay + Math.min(i, 8) * 70, frame = card.querySelector(".product-image");
    card.animate([{ opacity: 0, transform: "translateY(60px)" }, { opacity: 1, transform: "none" }], { duration: 1e3, delay: t, easing: EASE, fill: "backwards" });
    frame?.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }], { duration: 1200, delay: t + 60, easing: CURTAIN, fill: "backwards" });
    frame?.querySelector("img")?.animate([{ scale: "1.3" }, { scale: "1" }], { duration: 1600, delay: t + 60, easing: EASE, fill: "backwards" });
  });
}
var lastBar = null;
function placeIndicator(tabs, animate = true) {
  if (!tabs) return;
  const active = tabs.querySelector(".active");
  let bar = tabs.querySelector(".tab-bar");
  if (!bar) {
    bar = document.createElement("span");
    bar.className = "tab-bar";
    bar.setAttribute("aria-hidden", "true");
    tabs.append(bar);
  }
  if (!active || !active.offsetWidth) {
    bar.style.opacity = "0";
    return;
  }
  const next = { x: active.offsetLeft, w: active.offsetWidth };
  if (lastBar && animate && !calm()) {
    bar.style.transition = "none";
    bar.style.transform = `translateX(${lastBar.x}px) scaleX(${lastBar.w})`;
    void bar.offsetWidth;
    bar.style.transition = "";
  }
  bar.style.opacity = "1";
  bar.style.transform = `translateX(${next.x}px) scaleX(${next.w})`;
  lastBar = next;
}
function pop(el) {
  if (!el || calm()) return;
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
  el.addEventListener("animationend", () => el.classList.remove("pop"), { once: true });
}
function bump(el) {
  if (!el || calm()) return;
  el.animate([{ transform: "scale(1)" }, { transform: "scale(1.22)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 600, easing: EASE });
}
function initInteractions() {
  runLoader();
  addEventListener("pointermove", (e) => {
    pointer2.x = e.clientX;
    pointer2.y = e.clientY;
    pointer2.nx = (e.clientX / innerWidth - 0.5) * 2;
    pointer2.ny = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  for (const link of $$(".menu-links>*")) {
    const mask = document.createElement("span");
    mask.className = "ml";
    mask.append(...link.childNodes);
    link.append(mask);
  }
  initMarquees();
  if (!calm()) {
    setupReveals();
    $$(".desktop-nav>*,.pill,.section-line>button,.archive-footer>button,.footer-bottom button").forEach(roll);
  }
  initSmoothScroll();
  initFooter();
  cursor = initCursor();
  initMagnets();
  initTilt();
  const remeasure = () => measure();
  addEventListener("resize", remeasure, { passive: true });
  new ResizeObserver(remeasure).observe(document.body);
  document.fonts?.ready.then(remeasure);
  addEventListener("load", remeasure);
  measure();
  onFrame(tickScene);
}

// source-references/vara-studio-main/dist/app.js
var $4 = (s) => document.querySelector(s);
var $$2 = (s) => [...document.querySelectorAll(s)];
var storage = { read(k, f) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
}, write(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
  }
} };
var storedBag = storage.read("vara-bag", []);
var storedWishlist = storage.read("vara-wishlist", []);
var bag = Array.isArray(storedBag) ? storedBag.filter((x) => x && byId(x.id) && Number.isInteger(x.quantity) && x.quantity > 0).map((x) => ({ ...x, quantity: Math.min(x.quantity, 20) })) : [];
var wishlist = Array.isArray(storedWishlist) ? storedWishlist.filter((id) => byId(id)) : [];
var currentCategory = "All";
var currentSub = "";
var wishlistOnly = false;
var activeProduct = null;
var quantity = 1;
var toastTimer;
var shop = $4("#shop-dialog");
var productDialog = $4("#product-dialog");
var bagDialog = $4("#bag-dialog");
function notify(message) {
  const el = $4(".toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
var shownCount = null;
function sync() {
  storage.write("vara-bag", bag);
  storage.write("vara-wishlist", wishlist);
  const count = bag.reduce((n, x) => n + x.quantity, 0);
  if (shownCount !== null && count !== shownCount) bump($4(".bag-button"));
  shownCount = count;
  $4("#bag-count").textContent = count;
  $4("#wish-count").textContent = wishlist.length || "";
  $$2("[data-wish]").forEach((el) => {
    const saved = wishlist.includes(el.dataset.wish);
    el.classList.toggle("saved", saved);
    el.setAttribute("aria-pressed", String(saved));
    el.setAttribute("aria-label", `${saved ? "Remove from" : "Add to"} wishlist`);
    el.textContent = saved ? "\u2665" : "\u2661";
  });
}
function openDialog(dialog) {
  const replay = !dialog.open || isClosing(dialog);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("modal-open");
  if (replay) dialogIn(dialog);
  cursorHost();
}
function closeDialog(dialog, instant = false) {
  if (!dialog.open) return;
  dialogOut(dialog, () => {
    dialog.close();
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("modal-open");
  }, instant);
}
function closeAll() {
  for (const d of $$2("dialog[open]")) closeDialog(d, true);
}
for (const dialog of $$2("dialog")) {
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("modal-open");
    cursorHost();
  });
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(dialog);
    }
  });
}
function productCard(p) {
  return `<article class="product-card"><button class="product-image" data-product="${p.id}" aria-label="View ${p.name}"><img src="assets/${p.image}.webp" alt="${p.name}: ${p.piece} in ${p.colour.toLowerCase()}" loading="lazy"></button><button class="wish-button" data-wish="${p.id}" aria-label="Add to wishlist" aria-pressed="false">\u2661</button><div class="product-card-title"><button data-product="${p.id}"><h3>${p.name}</h3></button><span>${money(p.price)}</span></div><div class="product-card-sub"><span>${p.line.toUpperCase()} / ${p.colour.toUpperCase()}</span><button data-product="${p.id}">VIEW \u2197</button></div></article>`;
}
function renderShop(animate = false) {
  shop.style.background = collectionTones[currentCategory] || collectionTones.All;
  const previousTitle = $4("#shop-title").textContent;
  const search = $4("#search-input").value.trim().toLowerCase();
  let results = products.filter((p) => (!wishlistOnly || wishlist.includes(p.id)) && (currentCategory === "All" || p.tags.includes(currentCategory)) && (!currentSub || p.tags.some((t) => t.toLowerCase() === currentSub.toLowerCase())) && (!search || `${p.name} ${p.subtitle} ${p.piece} ${p.colour} ${p.material} ${p.tags.join(" ")}`.toLowerCase().includes(search)));
  const sort = $4("#sort-select").value;
  if (sort !== "featured") results = [...results].sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);
  $4("#category-tabs").innerHTML = categories.map((c) => `<button data-category="${c}" class="${c === currentCategory ? "active" : ""}" aria-pressed="${c === currentCategory}">${c === "All" ? "All looks" : c}</button>`).join("");
  $4("#subcategories").innerHTML = (subcategories[currentCategory] || []).map((c) => `<button data-sub="${c}" class="${c === currentSub ? "active" : ""}" aria-pressed="${c === currentSub}">${c}</button>`).join("");
  $4("#shop-title").innerHTML = wishlistOnly ? "Your saved <em>fits.</em>" : currentCategory === "All" ? "The complete <em>edit.</em>" : `The ${currentCategory === "New arrivals" ? "new" : currentCategory.toLowerCase().replace(" ", "-")} <em>edit.</em>`;
  $4("#shop-eyebrow").textContent = wishlistOnly ? "KEEP THE ONES YOU LOVE" : "FIND YOUR FIT";
  $4("#result-count").textContent = `${results.length.toString().padStart(2, "0")} ${results.length === 1 ? "LOOK" : "LOOKS"}`;
  $4("#shop-products").innerHTML = results.length ? results.map(productCard).join("") : `<div class="empty-state"><h3>${wishlistOnly ? "Your next favourite awaits." : "The next drop is on its way."}</h3><p>${search ? "No looks match that search. Try a colour, piece or name." : wishlistOnly ? "Tap the heart on a look to keep it here." : "Nothing in this part of the edit yet. Explore the current drop."}</p><button class="text-link" data-shop="All">Explore all looks <span>\u2197</span></button></div>`;
  if (shop.open) placeIndicator($4("#category-tabs"), animate);
  if (animate) {
    if ($4("#shop-title").textContent !== previousTitle) revealText($4("#shop-title"));
    revealCards($4("#shop-products"));
  }
  sync();
}
function openShop(category = "All", wish = false, searchFocus = false) {
  closeAll();
  currentCategory = category;
  currentSub = "";
  wishlistOnly = wish;
  $4("#search-input").value = "";
  $4("#sort-select").value = "featured";
  renderShop();
  openDialog(shop);
  shop.scrollTop = 0;
  if (searchFocus) setTimeout(() => $4("#search-input").focus(), 60);
}
function toggleWishlist(id) {
  if (!byId(id)) return;
  const saved = wishlist.includes(id);
  wishlist = saved ? wishlist.filter((x) => x !== id) : [...wishlist, id];
  sync();
  if (wishlistOnly && shop.open) renderShop();
  $$2(`[data-wish="${id}"],[data-save-product="${id}"],.wish-header`).forEach(pop);
  if (activeProduct?.id === id) {
    const el = $4(".product-save");
    if (el) el.textContent = wishlist.includes(id) ? "\u2665 Saved to your wishlist" : "\u2661 Save to your wishlist";
  }
  notify(saved ? "Removed from your wishlist" : "Saved to your wishlist");
}
function openProduct(id, origin = null) {
  const p = byId(id);
  if (!p) return;
  activeProduct = p;
  quantity = 1;
  const sourceImage = origin?.querySelector("img");
  const sourceRect = (sourceImage || origin)?.getBoundingClientRect();
  const previousTone = productDialog.open ? getComputedStyle(productDialog).backgroundColor : getComputedStyle(document.body).backgroundColor;
  $4("#product-content").innerHTML = `<div class="product-scene-nav"><button data-close>\u2190 Back to the edit</button><span>V\u0100RA / ${p.line.toUpperCase()}</span><span>0${products.indexOf(p) + 1} \u2014 08</span></div><div class="product-layout"><div class="product-gallery"><img src="assets/${p.image}.webp" alt="${p.name}: ${p.piece} in ${p.colour.toLowerCase()}" tabindex="0" role="button" aria-label="Zoom product image"><span class="zoom-label">SELECT IMAGE TO LOOK CLOSER +</span></div><div class="product-support"><figure class="product-support-top"><img src="assets/${p.image}.webp" alt="${p.name} editorial view"><figcaption>${p.colour.toUpperCase()} / ${p.line.toUpperCase()}</figcaption></figure><figure class="product-support-detail"><img src="assets/${p.image}.webp" alt="${p.name} fit detail"><figcaption>THE FIT / A CLOSER LOOK</figcaption></figure></div><div class="product-details"><span class="eyebrow">THE ${p.category.toUpperCase()} EDIT / 0${products.indexOf(p) + 1}</span><h2>${p.name}</h2><p class="product-subtitle">${p.subtitle}</p><p class="product-price">${money(p.price)}</p><p class="product-concept">Illustrative concept price</p><p class="product-description">${p.description}</p><div class="product-meta"><div><span>THE PIECE</span>${p.piece}</div><div><span>COLOUR</span>${p.colour}</div><div><span>MATERIAL</span>${p.material}</div><div><span>FIT</span>${p.fit}</div></div><div class="product-options"><span>Quantity</span><div class="quantity"><button data-quantity="-1" aria-label="Decrease quantity">\u2212</button><span id="product-quantity">1</span><button data-quantity="1" aria-label="Increase quantity">+</button></div></div><button class="primary-button" id="add-to-bag">Add to bag <span>${money(p.price)} \u2197</span></button><button class="product-save" data-save-product="${p.id}">${wishlist.includes(p.id) ? "\u2665 Saved to your wishlist" : "\u2661 Save to your wishlist"}</button><details><summary>The details</summary><p>This is an illustrative design for the V\u0100RA brand concept. Material composition, sizing and stock would be confirmed for a live product. The photograph shows a styling reference, not a V\u0100RA garment.</p></details><details><summary>Care</summary><p>For a real garment, always follow its care label. Wash denim inside out and cold, keep faux leather away from heat, and hang tailoring to keep its shape.</p></details><details><summary>Delivery & returns</summary><p>This concept store does not accept payments or place orders. Delivery and return terms will be available when a real catalogue is launched.</p></details></div></div>`;
  productDialog.getAnimations().forEach((a) => a.cancel());
  productDialog.style.setProperty("--product-tone", sceneTones[p.id]);
  productDialog.style.background = sceneTones[p.id];
  openDialog(productDialog);
  productDialog.scrollTop = 0;
  animateProductOpening(p, sourceRect, previousTone);
}
var openingSequence = 0;
function animateProductOpening(p, sourceRect, previousTone) {
  const sequence = ++openingSequence;
  for (const old of productDialog.querySelectorAll(".opening-plane")) old.remove();
  const gallery = productDialog.querySelector(".product-gallery");
  const support = productDialog.querySelector(".product-support");
  const details = productDialog.querySelector(".product-details");
  const nav = productDialog.querySelector(".product-scene-nav");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = gallery.getBoundingClientRect();
  const w = innerWidth, h = innerHeight, mobile = w <= 700;
  const source = sourceRect && sourceRect.width > 1 ? sourceRect : { left: w * 0.43, top: h * 0.38, width: w * 0.14, height: h * 0.25 };
  const centre = { left: w * (mobile ? 0.37 : 0.45), top: h * 0.35, width: w * (mobile ? 0.26 : 0.12), height: h * 0.3 };
  const box = (r) => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" });
  gallery.style.visibility = "hidden";
  support.style.opacity = "0";
  details.style.opacity = "0";
  nav.style.opacity = "0";
  productDialog.animate([{ backgroundColor: previousTone }, { backgroundColor: sceneTones[p.id] }], { duration: 1200, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
  const planes = [];
  for (let i = 2; i >= 0; i--) {
    const plane = document.createElement("div");
    plane.className = "opening-plane";
    plane.innerHTML = `<img src="assets/${p.image}.webp" alt="">`;
    plane.style.zIndex = String(80 - i);
    productDialog.append(plane);
    planes.push(plane);
    if (i === 0) {
      const anim = plane.animate([{ ...box(source), offset: 0 }, { ...box(centre), offset: 0.33 }, { ...box(centre), offset: 0.49 }, { ...box(target), offset: 1 }], { duration: 1350, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
      anim.finished.then(() => {
        if (sequence !== openingSequence) return;
        gallery.style.visibility = "";
        plane.remove();
      }).catch(() => {
      });
    } else {
      const destination = i === 1 ? support.querySelector(".product-support-top").getBoundingClientRect() : support.querySelector(".product-support-detail").getBoundingClientRect();
      plane.animate([{ ...box(source), opacity: 0, offset: 0 }, { ...box({ ...centre, top: centre.top + i * 55 }), opacity: 1, offset: 0.34 }, { ...box({ ...centre, top: centre.top + i * 75 }), opacity: 1, offset: 0.53 }, { ...box(destination), opacity: 1, offset: 0.93 }, { ...box(destination), opacity: 0, offset: 1 }], { duration: 1450 + i * 60, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" }).finished.then(() => plane.remove()).catch(() => {
      });
    }
  }
  const fadeIn = (el, delay) => {
    el.animate([{ opacity: 0, transform: "translateY(25px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 650, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
    el.style.opacity = "";
  };
  fadeIn(support, 1100);
  fadeIn(nav, 1e3);
  details.style.opacity = "";
  const name = split(details.querySelector("h2"), "chars");
  name.style.setProperty("--o", ".95s");
  requestAnimationFrame(() => name.classList.add("in"));
  [...details.children].filter((el) => el !== name).forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 980 + i * 55, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
}
function addToBag() {
  if (!activeProduct) return;
  const item = bag.find((x) => x.id === activeProduct.id);
  if (item) item.quantity = Math.min(20, item.quantity + quantity);
  else bag.push({ id: activeProduct.id, quantity });
  sync();
  closeDialog(productDialog);
  renderBag();
  openDialog(bagDialog);
}
function renderBag() {
  const total = bag.reduce((n, x) => n + byId(x.id).price * x.quantity, 0);
  $4("#bag-title-count").textContent = `(${bag.reduce((n, x) => n + x.quantity, 0)})`;
  $4("#bag-content").innerHTML = bag.length ? bag.map((x) => {
    const p = byId(x.id);
    return `<article class="bag-item"><button data-product="${p.id}" aria-label="View ${p.name}"><img src="assets/${p.image}.webp" alt="${p.name}"></button><div><h3>${p.name}</h3><p>${p.line} / ${p.colour}</p><p>${money(p.price * x.quantity)}</p><div class="bag-item-controls"><div class="quantity"><button data-bag-change="${p.id}" data-delta="-1" aria-label="Decrease ${p.name} quantity">\u2212</button><span>${x.quantity}</span><button data-bag-change="${p.id}" data-delta="1" aria-label="Increase ${p.name} quantity">+</button></div><button data-remove="${p.id}">Remove</button></div></div></article>`;
  }).join("") + `<div class="bag-total"><span>Subtotal</span><span>${money(total)}</span></div><p class="bag-note">Illustrative prices. This is a concept store; no payment or order will be processed.</p><button class="primary-button" data-action="checkout">Review your selection <span>\u2197</span></button><button class="product-save" data-shop="All">Continue exploring</button>` : `<div class="bag-empty"><span class="eyebrow">NOTHING IN HERE YET</span><h3>Your bag is empty.</h3><p>Find a fit that feels like you.</p><button class="primary-button" data-shop="All">Shop the drop <span>\u2197</span></button></div>`;
  sync();
}
function showInfo(type) {
  const content = {
    care: ["CARE, WITH INTENTION", "Wear it more.<br>Wash it less.", "Always follow the care label supplied with your garment. Wash denim cold and inside out, and keep faux leather away from direct heat.", "Hang tailoring on a shaped hanger and steam rather than iron. Fewer washes keep colour brighter and fits sharper for longer."],
    delivery: ["DELIVERY & RETURNS", "The details,<br>before the drop.", "V\u0100RA is an independent brand concept. Its catalogue, imagery and prices are illustrative. No stock, shipping, returns or payment service is connected.", "The bag and wishlist let you explore the shopping experience. Nothing you add here places a real order."],
    concept: ["THE V\u0100RA CONCEPT", "Designed in India.<br>Worn everywhere.", "V\u0100RA Studio is a proposed Gen Z fashion label: runway ideas at high-street speed, with new drops every Friday. This site is an interactive concept for it.", "Products, names and prices are illustrative. Photography is from Unsplash by Michael Guertin, Lolita Timoshek, ola szkolda, Alina Matveycheva, Galina Bogdanova, Alexis Maxell and Pesce Huang, used as styling references; the garments shown are not V\u0100RA products."],
    checkout: ["YOUR CURATED SELECTION", "A beautiful<br>beginning.", "Your selection is saved in this browser. This concept is ready to demonstrate the shopping journey, but purchases are not enabled.", "No payment has been collected and no order has been placed."]
  }[type];
  if (!content) return;
  $4("#info-content").innerHTML = `<span class="eyebrow">${content[0]}</span><h2>${content[1]}</h2><p>${content[2]}</p><p>${content[3]}</p>${type === "checkout" ? `<div class="bag-total"><span>${bag.reduce((n, x) => n + x.quantity, 0)} pieces</span><span>${money(bag.reduce((n, x) => n + byId(x.id).price * x.quantity, 0))}</span></div>` : ""}<button class="text-link" data-close>Back to exploring <span>\u2197</span></button>`;
  openDialog($4("#info-dialog"));
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,a");
  if (!el) return;
  if (el.hasAttribute("data-close")) {
    const dialog = el.closest("dialog");
    if (dialog) closeDialog(dialog);
    return;
  }
  if (el.dataset.shop !== void 0) {
    openShop(el.dataset.shop);
    return;
  }
  if (el.dataset.product) {
    openProduct(el.dataset.product, el);
    return;
  }
  if (el.dataset.wish) {
    toggleWishlist(el.dataset.wish);
    return;
  }
  if (el.dataset.saveProduct) {
    toggleWishlist(el.dataset.saveProduct);
    return;
  }
  if (el.dataset.category) {
    currentCategory = el.dataset.category;
    currentSub = "";
    renderShop(true);
    return;
  }
  if (el.dataset.sub) {
    currentSub = currentSub === el.dataset.sub ? "" : el.dataset.sub;
    renderShop(true);
    return;
  }
  if (el.dataset.quantity) {
    quantity = Math.min(20, Math.max(1, quantity + Number(el.dataset.quantity)));
    $4("#product-quantity").textContent = quantity;
    $4("#add-to-bag span").textContent = money(activeProduct.price * quantity) + " \u2197";
    return;
  }
  if (el.dataset.bagChange) {
    const item = bag.find((x) => x.id === el.dataset.bagChange);
    if (item) {
      item.quantity = Math.min(20, item.quantity + Number(el.dataset.delta));
      bag = bag.filter((x) => x.quantity > 0);
      renderBag();
    }
    return;
  }
  if (el.dataset.remove) {
    bag = bag.filter((x) => x.id !== el.dataset.remove);
    renderBag();
    return;
  }
  if (el.dataset.info) {
    showInfo(el.dataset.info);
    return;
  }
  switch (el.dataset.action) {
    case "search":
      openShop("All", false, true);
      break;
    case "wishlist":
      openShop("All", true);
      break;
    case "bag":
      renderBag();
      openDialog(bagDialog);
      break;
    case "menu":
      openDialog($4("#menu-dialog"));
      break;
    case "checkout":
      showInfo("checkout");
      break;
  }
  if (el.id === "add-to-bag") addToBag();
});
$4("#search-input").addEventListener("input", () => renderShop());
$4("#sort-select").addEventListener("change", () => renderShop(true));
$4("#clear-filters").addEventListener("click", () => {
  currentCategory = "All";
  currentSub = "";
  $4("#search-input").value = "";
  $4("#sort-select").value = "featured";
  renderShop(true);
});
productDialog.addEventListener("click", (e) => {
  if (e.target.matches(".product-gallery>img")) e.target.parentElement.classList.toggle("zoomed");
});
productDialog.addEventListener("pointermove", (e) => {
  const gallery = e.target.closest?.(".product-gallery"), img = gallery?.querySelector("img");
  if (!img) return;
  const r = gallery.getBoundingClientRect();
  img.style.transformOrigin = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`;
});
productDialog.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-gallery>img")) {
    e.preventDefault();
    e.target.parentElement.classList.toggle("zoomed");
  }
});
sync();
initMotion();
initInteractions();
initOrnaments();
//# sourceMappingURL=/p/vara-studio-main/_build/module-index.html-0.js.map
