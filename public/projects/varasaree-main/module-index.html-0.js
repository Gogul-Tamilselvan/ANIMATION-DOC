// source-references/varasaree-main/dist/catalog.js
var products = [
  { id: "kumkum", name: "Kumkum", subtitle: "The crimson silk", category: "Silk", weave: "Kanchipuram", material: "Silk", colour: "Crimson", image: "red", price: 24500, tone: "#fcf0ed", tags: ["Silk", "Festive", "Bridal", "Regional", "Kanchipuram", "Wedding", "Reception", "New arrivals"], description: "Deep crimson and luminous gold, composed in generous pleats. An occasion drape with a beautifully traditional point of view." },
  { id: "neel", name: "Neel", subtitle: "The indigo story", category: "Silk", weave: "Banarasi", material: "Silk", colour: "Indigo", image: "blue", price: 18500, tone: "#eef3fa", tags: ["Silk", "Festive", "Regional", "Banarasi", "Reception"], description: "Rich indigo meets the quiet glint of gold. A silk silhouette for evenings that deserve a little more." },
  { id: "harit", name: "Harit", subtitle: "The emerald muse", category: "Silk", weave: "Mysore", material: "Silk", colour: "Emerald", image: "green", price: 16900, tone: "#eff5ee", tags: ["Silk", "Festive", "Regional", "Mysore", "New arrivals"], description: "An emerald drape with a luminous finish and a fine golden border. Strong colour, softened by graceful movement." },
  { id: "mrinal", name: "Mrinal", subtitle: "The everyday poem", category: "Cotton", weave: "Handloom", material: "Cotton", colour: "Ivory", image: "ivory", price: 6800, tone: "#faf6e9", tags: ["Cotton", "Handloom", "Bengal", "Chanderi", "Regional"], description: "A gentle ivory palette, a delicate golden edge, and an unhurried silhouette. A little poetry for ordinary days." },
  { id: "gul", name: "Gul", subtitle: "The blush hour", category: "Contemporary", weave: "Organza", material: "Organza", colour: "Blush", image: "pink", price: 12500, tone: "#fceff4", tags: ["Contemporary", "Organza", "Festive", "Reception", "Designer", "New arrivals"], description: "Air-light layers in a soft blush palette. Delicate botanical details lend a romantic note to a contemporary drape." },
  { id: "sona", name: "Sona", subtitle: "The golden occasion", category: "Festive", weave: "Paithani", material: "Silk", colour: "Gold", image: "gold", price: 28900, tone: "#fcf6e6", tags: ["Silk", "Festive", "Bridal", "Regional", "Paithani", "Wedding"], description: "Warm gold with an expressive woven border. A celebratory silhouette, created for your most luminous moments." },
  { id: "rekha", name: "Rekha", subtitle: "The drawn line", category: "Cotton", weave: "Kalamkari", material: "Cotton", colour: "Ivory & black", image: "black", price: 8900, tone: "#f2f1ed", tags: ["Cotton", "Regional", "Kalamkari", "Designer"], description: "An expressive interplay of ink-dark motifs and warm ivory. A graphic drape with a thoughtful, artistic spirit." },
  { id: "tara", name: "Tara", subtitle: "The lavender light", category: "Contemporary", weave: "Tissue", material: "Tissue", colour: "Lavender", image: "lilac", price: 14900, tone: "#f3eef9", tags: ["Contemporary", "Tissue", "Festive", "Designer", "New arrivals"], description: "A whisper of lavender, a subtle metallic sheen. An elegant tissue drape that changes with the light." }
];
var categories = ["All", "Silk", "Cotton", "Festive", "Contemporary", "Regional"];
var subcategories = { Silk: ["Kanchipuram", "Banarasi", "Mysore", "Raw silk"], Cotton: ["Handloom", "Chanderi", "Kota", "Bengal"], Festive: ["Wedding", "Bridal", "Reception", "Festival"], Contemporary: ["Organza", "Tissue", "Linen", "Designer"], Regional: ["Kanchipuram", "Banarasi", "Chanderi", "Paithani", "Kalamkari", "Jamdani"] };
var money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
var byId = (id) => products.find((p) => p.id === id);
var sceneTones = { kumkum: "#d6a29d", neel: "#aabbd2", harit: "#a7baa4", mrinal: "#d9c9a9", gul: "#dbb5c0", sona: "#ddc18d", rekha: "#b9b4a7", tara: "#c4b5d6" };
var collectionTones = { All: "#f3ece3", Silk: "#c3cddd", Cotton: "#c9d1bd", Festive: "#e2c995", Contemporary: "#dac4d6", Regional: "#cbbca7", Bridal: "#ddb2ac", "New arrivals": "#d2c5de" };

// source-references/varasaree-main/dist/ribbon-geometry.js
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

// source-references/varasaree-main/dist/motion.js
var $ = (s) => document.querySelector(s);
var clamp2 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
var mix2 = (a, b, t) => a + (b - a) * t;
var smooth = (t) => t * t * (3 - 2 * t);
var segment = (p, a, b) => smooth(clamp2((p - a) / (b - a)));
var rgb = (h) => h.match(/[a-f\d]{2}/gi).map((v) => parseInt(v, 16));
var motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
var reduced = motionPreference.matches;
var paused = reduced;
function initMotion() {
  const ribbon = $("#ribbon"), hero = $("#home"), focus = $("#cotton"), campaign = $("#bridal"), archiveScene = $("#collections");
  const order = [5, 2, 1, 4, 7, 3, 0, 6, 5, 2, 7, 1, 4];
  const cards = order.map((i, index) => {
    const p = products[i], el = document.createElement("button");
    el.className = "ribbon-card";
    el.dataset.product = p.id;
    el.setAttribute("aria-label", `Discover ${p.name}, ${p.weave} saree`);
    el.innerHTML = `<img src="assets/${p.image}.webp" alt="${p.name} ${p.colour} saree" draggable="false" ${index === 6 ? 'fetchpriority="high"' : ""}><span class="ribbon-card-label">${p.name.toUpperCase()} / ${p.weave.toUpperCase()}</span>`;
    ribbon.append(el);
    return el;
  });
  const archivePositions = [{ x: 9, y: 26, s: 0.85 }, { x: 77, y: 22, s: 0.93 }, { x: 36, y: 43, s: 0.9 }, { x: 64, y: 62, s: 1 }, { x: 8, y: 84, s: 1 }, { x: 81, y: 103, s: 0.82 }, { x: 39, y: 115, s: 0.8 }, { x: 59, y: 133, s: 0.75 }];
  const archiveCards = products.map((p, i) => {
    const el = document.createElement("button");
    el.className = "archive-card";
    el.dataset.product = p.id;
    el.setAttribute("aria-label", `Discover ${p.name}, ${p.weave}`);
    el.innerHTML = `<img src="assets/${p.image}.webp" alt="${p.name} saree" loading="lazy"><span>${p.weave.toUpperCase()} <span>0${i + 1}</span></span>`;
    $("#archive").append(el);
    return el;
  });
  let width = innerWidth, height = innerHeight, scroll = scrollY, phase = 0, dragging = false, dragStart = 0, dragDistance = 0, phaseStart = 0, hovering = false, lastTime = 0, startTime = performance.now(), ambientTime = 0, pointerBend = 0, dragVelocity = 0, previousDrag = 0;
  let ranges = {}, pageHeight = 1, tones = [], parallax = [], craftTop = 0, craftHeight = 1;
  function measure() {
    width = innerWidth;
    height = innerHeight;
    pageHeight = document.documentElement.scrollHeight - height;
    for (const [key, el] of Object.entries({ hero, focus, campaign, archive: archiveScene })) ranges[key] = { top: el.offsetTop, length: Math.max(1, el.offsetHeight - height) };
    tones = [...document.querySelectorAll("[data-tone]")].map((el) => ({ top: el.offsetTop - height * 0.45, colour: rgb(el.dataset.tone) }));
    parallax = [...document.querySelectorAll(".parallax")].map((el) => ({ el, top: el.getBoundingClientRect().top + scrollY, h: el.offsetHeight, speed: Number(el.dataset.speed) || 0 }));
    craftTop = $(".craft").offsetTop;
    craftHeight = $(".craft").offsetHeight;
  }
  const resizeObserver = new ResizeObserver(measure);
  resizeObserver.observe(document.querySelector("main"));
  addEventListener("resize", measure, { passive: true });
  document.fonts.ready.then(measure);
  measure();
  const progress = (name) => clamp2((scroll - ranges[name].top) / ranges[name].length);
  const heroTitle = $(".hero-title"), heroTop = $(".hero-top"), heroBottom = $(".hero-bottom"), spread = $(".hero-spread"), letters = [...document.querySelectorAll(".hero-letter")];
  const focusPhoto = $(".focus-photo"), focusBack = $(".focus-back"), focusSecondary = $(".focus-secondary"), focusCopy = $(".focus-copy"), focusSides = [...document.querySelectorAll(".focus-side")];
  const campaignPhoto = $(".campaign-photo"), campaignOne = $(".word-one"), campaignTwo = $(".word-two"), campaignMessage = $(".campaign-message");
  const archiveHeading = $(".archive-heading"), header = $("#header"), progressBar = $(".page-progress>span"), craftPhoto = $(".craft-photo-wrap");
  let lastExpanded = false;
  function frame(time) {
    const dt = Math.min(time - lastTime || 16, 48);
    lastTime = time;
    const isModal = document.body.classList.contains("modal-open");
    scroll = reduced ? scrollY : mix2(scroll, scrollY, 1 - Math.exp(-dt / 90));
    if (Math.abs(scroll - scrollY) < 0.05) scroll = scrollY;
    const hp = progress("hero"), unfold = segment(hp, 0.14, 0.82), out = segment(hp, 0.05, 0.35), mobile = width <= 700;
    const intro = reduced ? 1 : segment((time - startTime) / 1e3, 0.28, 1.05);
    if (!paused && !isModal) {
      ambientTime += dt;
      if (!dragging && hp < 0.1) phase += dt * 6e-4;
    }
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
        const shifted = quad.map(([x, y]) => [x + (x - width / 2) * unfold * 0.45, y + unfold * (i % 2 ? 100 : -100)]);
        el.style.transform = `matrix3d(${quadMatrix(shifted, baseW, baseH).join(",")})`;
        el.style.opacity = String(clamp2((6.8 - Math.abs(n)) * 2) * (1 - segment(hp, 0.13, 0.55)) * intro);
        el.style.zIndex = String(Math.round(15 - Math.abs(n)));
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
    const lettersIn = reduced ? 1 : segment((time - startTime) / 1e3, 0, 0.65);
    letters.forEach((el, i) => {
      const starts = [[width * 0.31, height * 0.27], [-width * 0.25, height * 0.27], [0, -height * 0.28], [-width * 0.29, -height * 0.28]];
      el.style.opacity = String(1 - out);
      el.style.transform = `translate(${starts[i][0] * (1 - lettersIn)}px,${starts[i][1] * (1 - lettersIn)}px)`;
    });
    const spreadAmount = segment(hp, 0.49, 0.9);
    spread.style.opacity = String(spreadAmount);
    spread.style.transform = `translateY(${(1 - spreadAmount) * 60}px)`;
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
    focusCopy.inert = expand <= 0.8;
    const cp = progress("campaign"), split = segment(cp, 0.15, 0.72), message = segment(cp, 0.52, 0.86);
    campaignPhoto.style.transform = `scale(${mix2(1.04, 1.17, cp)}) translateY(${-cp * 3}%)`;
    campaignOne.style.transform = `translate(${-width * 0.27 * split}px,${-height * 0.32 * split}px) scale(${mix2(1, mobile ? 0.65 : 0.5, split)})`;
    campaignTwo.style.transform = `translate(${width * 0.28 * split}px,${height * 0.33 * split}px) scale(${mix2(1, mobile ? 0.85 : 0.7, split)})`;
    campaignMessage.style.opacity = String(message);
    campaignMessage.style.transform = `translate(-50%,${mix2(-38, -50, message)}%)`;
    campaignMessage.style.pointerEvents = message > 0.8 ? "auto" : "none";
    campaignMessage.inert = message <= 0.8;
    const ap = progress("archive");
    archiveCards.forEach((el, i) => {
      const p = archivePositions[i], x = mobile ? Math.min(p.x, 72) : p.x;
      el.style.left = `${x}%`;
      el.style.top = `${p.y}%`;
      el.style.transform = `translateY(${-ap * height * (mobile ? 1.03 : 1.1) * (i % 2 ? 0.9 : 1.08)}px) scale(${mobile ? 1 : p.s}) rotate(${(i % 2 ? 1 : -1) * (2 + ap * 2)}deg)`;
    });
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
    if (hp > 0 && scroll < ranges.hero.top + ranges.hero.length + height * 0.5) {
      const rose = rgb("#dfb6af");
      tone = tone.map((v, j) => mix2(v, rose[j], unfold));
    }
    document.body.style.setProperty("--page", `rgb(${tone.map(Math.round).join(",")})`);
    header.classList.toggle("scrolled", scroll > height * 0.12);
    progressBar.style.transform = `scaleX(${clamp2(scroll / pageHeight)})`;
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

// source-references/varasaree-main/dist/app.js
var $2 = (s) => document.querySelector(s);
var $$ = (s) => [...document.querySelectorAll(s)];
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
var shop = $2("#shop-dialog");
var productDialog = $2("#product-dialog");
var bagDialog = $2("#bag-dialog");
function notify(message) {
  const el = $2(".toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
function sync() {
  storage.write("vara-bag", bag);
  storage.write("vara-wishlist", wishlist);
  $2("#bag-count").textContent = bag.reduce((n, x) => n + x.quantity, 0);
  $2("#wish-count").textContent = wishlist.length || "";
  $$("[data-wish]").forEach((el) => {
    const saved = wishlist.includes(el.dataset.wish);
    el.classList.toggle("saved", saved);
    el.setAttribute("aria-pressed", String(saved));
    el.setAttribute("aria-label", `${saved ? "Remove from" : "Add to"} wishlist`);
    el.textContent = saved ? "\u2665" : "\u2661";
  });
}
function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("modal-open");
}
function closeDialog(dialog) {
  dialog.close();
  if (!document.querySelector("dialog[open]")) document.body.classList.remove("modal-open");
}
function closeAll() {
  for (const d of $$("dialog[open]")) closeDialog(d);
}
for (const dialog of $$("dialog")) {
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("modal-open");
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeDialog(dialog);
    }
  });
}
function productCard(p) {
  return `<article class="product-card"><button class="product-image" data-product="${p.id}" aria-label="View ${p.name}"><img src="assets/${p.image}.webp" alt="${p.name}, ${p.colour} ${p.weave} saree" loading="lazy"></button><button class="wish-button" data-wish="${p.id}" aria-label="Add to wishlist" aria-pressed="false">\u2661</button><div class="product-card-title"><button data-product="${p.id}"><h3>${p.name}</h3></button><span>${money(p.price)}</span></div><div class="product-card-sub"><span>${p.weave.toUpperCase()} / ${p.colour.toUpperCase()}</span><button data-product="${p.id}">VIEW \u2197</button></div></article>`;
}
function renderShop() {
  shop.style.background = collectionTones[currentCategory] || collectionTones.All;
  const search = $2("#search-input").value.trim().toLowerCase();
  let results = products.filter((p) => (!wishlistOnly || wishlist.includes(p.id)) && (currentCategory === "All" || p.tags.includes(currentCategory)) && (!currentSub || p.tags.some((t) => t.toLowerCase() === currentSub.toLowerCase())) && (!search || `${p.name} ${p.subtitle} ${p.weave} ${p.colour} ${p.material} ${p.tags.join(" ")}`.toLowerCase().includes(search)));
  const sort = $2("#sort-select").value;
  if (sort !== "featured") results = [...results].sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);
  $2("#category-tabs").innerHTML = categories.map((c) => `<button data-category="${c}" class="${c === currentCategory ? "active" : ""}" aria-pressed="${c === currentCategory}">${c === "All" ? "All sarees" : c}</button>`).join("");
  $2("#subcategories").innerHTML = (subcategories[currentCategory] || []).map((c) => `<button data-sub="${c}" class="${c === currentSub ? "active" : ""}" aria-pressed="${c === currentSub}">${c}</button>`).join("");
  $2("#shop-title").innerHTML = wishlistOnly ? "Your saved <em>stories.</em>" : currentCategory === "All" ? "The complete <em>edit.</em>" : `${currentCategory === "New arrivals" ? "The new" : currentCategory} <em>edit.</em>`;
  $2("#shop-eyebrow").textContent = wishlistOnly ? "KEEP THE ONES YOU LOVE" : "FIND YOUR DRAPE";
  $2("#result-count").textContent = `${results.length.toString().padStart(2, "0")} ${results.length === 1 ? "DRAPE" : "DRAPES"}`;
  $2("#shop-products").innerHTML = results.length ? results.map(productCard).join("") : `<div class="empty-state"><h3>${wishlistOnly ? "Your next favourite awaits." : "A new story is on its way."}</h3><p>${search ? "No sarees match that search. Try a colour, material, or name." : wishlistOnly ? "Tap the heart on a saree to keep it here." : "This part of the concept edit has no designs yet. Explore the current collection."}</p><button class="text-link" data-shop="All">Explore all sarees <span>\u2197</span></button></div>`;
  sync();
}
function openShop(category = "All", wish = false, searchFocus = false) {
  closeAll();
  currentCategory = category;
  currentSub = "";
  wishlistOnly = wish;
  $2("#search-input").value = "";
  $2("#sort-select").value = "featured";
  renderShop();
  openDialog(shop);
  shop.scrollTop = 0;
  if (searchFocus) setTimeout(() => $2("#search-input").focus(), 60);
}
function toggleWishlist(id) {
  if (!byId(id)) return;
  const saved = wishlist.includes(id);
  wishlist = saved ? wishlist.filter((x) => x !== id) : [...wishlist, id];
  sync();
  if (wishlistOnly && shop.open) renderShop();
  if (activeProduct?.id === id) {
    const el = $2(".product-save");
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
  $2("#product-content").innerHTML = `<div class="product-scene-nav"><button data-close>\u2190 Back to the edit</button><span>V\u0100RA / ${p.weave.toUpperCase()}</span><span>0${products.indexOf(p) + 1} \u2014 08</span></div><div class="product-layout"><div class="product-gallery"><img src="assets/${p.image}.webp" alt="${p.name} saree in ${p.colour}" tabindex="0" role="button" aria-label="Zoom product image"><span class="zoom-label">SELECT IMAGE TO LOOK CLOSER +</span></div><div class="product-support"><figure class="product-support-top"><img src="assets/${p.image}.webp" alt="${p.name} editorial view"><figcaption>${p.colour.toUpperCase()} / ${p.weave.toUpperCase()}</figcaption></figure><figure class="product-support-detail"><img src="assets/${p.image}.webp" alt="${p.name} drape and border detail"><figcaption>THE DRAPE / A CLOSER LOOK</figcaption></figure></div><div class="product-details"><span class="eyebrow">THE ${p.category.toUpperCase()} EDIT / 0${products.indexOf(p) + 1}</span><h2>${p.name}</h2><p class="product-subtitle">${p.subtitle}</p><p class="product-price">${money(p.price)}</p><p class="product-concept">Illustrative concept price</p><p class="product-description">${p.description}</p><div class="product-meta"><div><span>WEAVE INSPIRATION</span>${p.weave}</div><div><span>COLOUR</span>${p.colour}</div><div><span>MATERIAL DIRECTION</span>${p.material}</div><div><span>DRAPE</span>Unstitched saree</div></div><div class="product-options"><span>Quantity</span><div class="quantity"><button data-quantity="-1" aria-label="Decrease quantity">\u2212</button><span id="product-quantity">1</span><button data-quantity="1" aria-label="Increase quantity">+</button></div></div><button class="primary-button" id="add-to-bag">Add to bag <span>${money(p.price)} \u2197</span></button><button class="product-save" data-save-product="${p.id}">${wishlist.includes(p.id) ? "\u2665 Saved to your wishlist" : "\u2661 Save to your wishlist"}</button><details><summary>The details</summary><p>This is an illustrative design for the V\u0100RA brand concept. Material composition, dimensions, blouse inclusions and stock would be confirmed for a live product.</p></details><details><summary>Saree care</summary><p>For a real garment, always follow its care label. Delicate silk, embroidery and zari typically need specialist care. Store clean and dry, away from direct sunlight.</p></details><details><summary>Delivery & returns</summary><p>This concept store does not accept payments or place orders. Delivery and return terms will be available when a real catalogue is launched.</p></details></div></div>`;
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
  fadeIn(details, 1e3);
  fadeIn(nav, 1e3);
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
  $2("#bag-title-count").textContent = `(${bag.reduce((n, x) => n + x.quantity, 0)})`;
  $2("#bag-content").innerHTML = bag.length ? bag.map((x) => {
    const p = byId(x.id);
    return `<article class="bag-item"><button data-product="${p.id}" aria-label="View ${p.name}"><img src="assets/${p.image}.webp" alt="${p.name}"></button><div><h3>${p.name}</h3><p>${p.weave} / ${p.colour}</p><p>${money(p.price * x.quantity)}</p><div class="bag-item-controls"><div class="quantity"><button data-bag-change="${p.id}" data-delta="-1" aria-label="Decrease ${p.name} quantity">\u2212</button><span>${x.quantity}</span><button data-bag-change="${p.id}" data-delta="1" aria-label="Increase ${p.name} quantity">+</button></div><button data-remove="${p.id}">Remove</button></div></div></article>`;
  }).join("") + `<div class="bag-total"><span>Subtotal</span><span>${money(total)}</span></div><p class="bag-note">Illustrative prices. This is a concept store; no payment or order will be processed.</p><button class="primary-button" data-action="checkout">Review your selection <span>\u2197</span></button><button class="product-save" data-shop="All">Continue exploring</button>` : `<div class="bag-empty"><span class="eyebrow">A STORY WAITING TO BE WORN</span><h3>Your bag is empty.</h3><p>Find a drape that feels like you.</p><button class="primary-button" data-shop="All">Explore the collection <span>\u2197</span></button></div>`;
  sync();
}
function showInfo(type) {
  const content = {
    care: ["CARE, WITH INTENTION", "A little care.<br>A lasting story.", "Always follow the care label supplied with your garment. A real silk, zari or embroidered saree may require specialist cleaning.", "Store garments clean and dry, away from direct sunlight. For specific cleaning and ironing instructions, consult the garment maker."],
    delivery: ["DELIVERY & RETURNS", "The details,<br>before the drape.", "V\u0100RA is an independent brand concept. Its catalogue, imagery and prices are illustrative. No stock, shipping, returns or payment service is connected.", "The bag and wishlist let you explore the shopping experience. Nothing you add here places a real order."],
    concept: ["THE V\u0100RA CONCEPT", "Rooted in India.<br>Woven for the world.", "V\u0100RA is a proposed Indian saree house, created as an interactive fashion experience. It celebrates silk, cotton, festive colour and contemporary draping.", "This is an illustrative catalogue with AI-generated editorial imagery and example prices. Regional weave names describe the creative direction; no material authenticity, provenance or inventory is certified."],
    checkout: ["YOUR CURATED SELECTION", "A beautiful<br>beginning.", "Your selection is saved in this browser. This concept is ready to demonstrate the shopping journey, but purchases are not enabled.", "No payment has been collected and no order has been placed."]
  }[type];
  if (!content) return;
  $2("#info-content").innerHTML = `<span class="eyebrow">${content[0]}</span><h2>${content[1]}</h2><p>${content[2]}</p><p>${content[3]}</p>${type === "checkout" ? `<div class="bag-total"><span>${bag.reduce((n, x) => n + x.quantity, 0)} drapes</span><span>${money(bag.reduce((n, x) => n + byId(x.id).price * x.quantity, 0))}</span></div>` : ""}<button class="text-link" data-close>Back to exploring <span>\u2197</span></button>`;
  openDialog($2("#info-dialog"));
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
    renderShop();
    return;
  }
  if (el.dataset.sub) {
    currentSub = currentSub === el.dataset.sub ? "" : el.dataset.sub;
    renderShop();
    return;
  }
  if (el.dataset.quantity) {
    quantity = Math.min(20, Math.max(1, quantity + Number(el.dataset.quantity)));
    $2("#product-quantity").textContent = quantity;
    $2("#add-to-bag span").textContent = money(activeProduct.price * quantity) + " \u2197";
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
      openDialog($2("#menu-dialog"));
      break;
    case "checkout":
      showInfo("checkout");
      break;
  }
  if (el.id === "add-to-bag") addToBag();
});
$2("#search-input").addEventListener("input", renderShop);
$2("#sort-select").addEventListener("change", renderShop);
$2("#clear-filters").addEventListener("click", () => {
  currentCategory = "All";
  currentSub = "";
  $2("#search-input").value = "";
  $2("#sort-select").value = "featured";
  renderShop();
});
productDialog.addEventListener("click", (e) => {
  if (e.target.matches(".product-gallery>img")) e.target.parentElement.classList.toggle("zoomed");
});
productDialog.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".product-gallery>img")) {
    e.preventDefault();
    e.target.parentElement.classList.toggle("zoomed");
  }
});
sync();
initMotion();
//# sourceMappingURL=/p/varasaree-main/_build/module-index.html-0.js.map
