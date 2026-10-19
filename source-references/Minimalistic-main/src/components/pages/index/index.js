import './index.scss'

import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import planetUrl from '@files/Planet.glb?url'

gsap.registerPlugin(ScrollTrigger, SplitText)
ScrollTrigger.config({ ignoreMobileResize: true })

/* -------------------------------------------------------------------------- */
/* Utils                                                                       */
/* -------------------------------------------------------------------------- */

const prefersReducedMotion = () =>
	window.matchMedia &&
	window.matchMedia('(prefers-reduced-motion: reduce)').matches

function clearAllScrollTriggersIfDev() {
	// ScrollTrigger.getAll().forEach(st => st.kill(true))
}

function ensureStickyParentsAreValid() {
	const selectors = [
		'#services',
		'.services',
		'.services__container',
		'.services__stack',
	]

	selectors.forEach(sel => {
		document.querySelectorAll(sel).forEach(el => {
			const cs = getComputedStyle(el)
			if (cs.overflow !== 'visible') el.style.overflow = 'visible'
			if (cs.transform !== 'none') el.style.transform = 'none'
			if (cs.filter !== 'none') el.style.filter = 'none'
		})
	})
}

/* -------------------------------------------------------------------------- */
/* Hero intro (once)                                                           */
/* -------------------------------------------------------------------------- */

function initHeroIntro() {
	const hero = document.querySelector('.hero')
	if (!hero) return

	const inner = hero.querySelector('.inner')
	if (!inner) return

	const subtitle = inner.querySelector('.inner__subtitle')
	const title = inner.querySelector('.inner__title')
	const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))

	// Ensure CSS transforms do not conflict with GSAP
	if (title) title.style.transform = 'translateY(0)'

	if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 12 })
	if (title) gsap.set(title, { autoAlpha: 0, yPercent: 110 })
	if (introLines.length) gsap.set(introLines, { autoAlpha: 0, y: 10 })

	const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
	if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.6 }, 0)
	if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 1.0 }, 0.08)
	if (introLines.length) {
		tl.to(
			introLines,
			{ autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
			0.25
		)
	}

	tl.add(() => {
		if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
		if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })
	})
}

/* -------------------------------------------------------------------------- */
/* Section inners reveal (once)                                                 */
/* -------------------------------------------------------------------------- */

function initInnerRevealsOnce() {
	const inners = Array.from(document.querySelectorAll('.inner'))

	inners.forEach(inner => {
		// Hero is animated separately
		if (inner.closest('.hero')) return

		const subtitle = inner.querySelector('.inner__subtitle')
		const title = inner.querySelector('.inner__title')
		const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))

		// Ensure CSS transforms do not conflict with GSAP
		if (title) title.style.transform = 'translateY(0)'

		if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 14 })
		if (title) gsap.set(title, { autoAlpha: 0, yPercent: 110 })
		if (introLines.length) gsap.set(introLines, { autoAlpha: 0, y: 10 })

		const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })

		if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.55 }, 0)
		if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 0.9 }, 0.05)
		if (introLines.length) {
			tl.to(
				introLines,
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.45,
					stagger: 0.08,
					ease: 'power2.out',
				},
				0.25
			)
		}

		tl.add(() => {
			if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
			if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })
		})

		ScrollTrigger.create({
			trigger: inner,
			start: 'top 80%',
			once: true,
			onEnter: () => tl.play(0),
		})
	})
}

/* -------------------------------------------------------------------------- */
/* Services sticky stack                                                        */
/* -------------------------------------------------------------------------- */

function initServicesStickyStack() {
	const stack = document.querySelector('.services__stack')
	if (!stack) return

	ensureStickyParentsAreValid()

	const cards = Array.from(stack.querySelectorAll('.service-card'))
	if (!cards.length) return

	const reduced = prefersReducedMotion()
	const mm = gsap.matchMedia()
	const createdTriggers = []

	// Reveal inner/content only (never animate the sticky element itself)
	if (!reduced) {
		cards.forEach(card => {
			const target =
				card.querySelector('.service-card__inner') ||
				card.querySelector('.service-card__content') ||
				card

			const st = gsap.from(target, {
				y: 120,
				autoAlpha: 0,
				duration: 0.8,
				ease: 'circ.out',
				scrollTrigger: {
					trigger: card,
					start: 'top 85%',
					once: true,
				},
			}).scrollTrigger

			if (st) createdTriggers.push(st)
		})
	}

	// Compute header height for stacked sticky offsets
	const computeHeadHeight = () => {
		const first = cards[0]
		const title = first.querySelector('.service-card__title')
		if (!title) return 96

		const titleRect = title.getBoundingClientRect()
		const cardCS = getComputedStyle(first)
		const pt = parseFloat(cardCS.paddingTop) || 0
		const extraBottom = 22

		return Math.max(70, Math.round(pt + titleRect.height + extraBottom))
	}

	const applyDesktop = () => {
		const len = cards.length
		const headH = computeHeadHeight()

		cards.forEach((card, i) => {
			card.style.position = 'sticky'
			card.style.top = `${i * headH}px`
			card.style.marginBottom = `${(len - i - 1) * headH}px`
			card.style.transform = 'none'
			card.style.willChange = 'auto'
		})
	}

	const applyMobile = () => {
		cards.forEach(card => {
			card.style.position = 'sticky'
			card.style.top = '0px'
			card.style.marginBottom = '0px'
			card.style.transform = 'none'
			card.style.willChange = 'auto'
		})
	}

	mm.add('(min-width: 48rem)', () => {
		requestAnimationFrame(() => {
			applyDesktop()
			requestAnimationFrame(() => ScrollTrigger.refresh())
		})

		let t = 0
		const onResize = () => {
			clearTimeout(t)
			t = setTimeout(() => {
				requestAnimationFrame(() => {
					applyDesktop()
					requestAnimationFrame(() => ScrollTrigger.refresh())
				})
			}, 150)
		}

		window.addEventListener('resize', onResize)

		return () => {
			window.removeEventListener('resize', onResize)
			cards.forEach(card => {
				card.style.position = ''
				card.style.top = ''
				card.style.marginBottom = ''
				card.style.transform = ''
				card.style.willChange = ''
			})
		}
	})

	mm.add('(max-width: 47.999rem)', () => {
		requestAnimationFrame(() => {
			applyMobile()
			requestAnimationFrame(() => ScrollTrigger.refresh())
		})

		return () => {
			cards.forEach(card => {
				card.style.position = ''
				card.style.top = ''
				card.style.marginBottom = ''
				card.style.transform = ''
				card.style.willChange = ''
			})
		}
	})

	return () => {
		createdTriggers.forEach(t => t.kill())
		mm.kill()
	}
}

/* -------------------------------------------------------------------------- */
/* Works list reveal (each item, once)                                          */
/* -------------------------------------------------------------------------- */

function initWorksOnce() {
	const items = Array.from(document.querySelectorAll('.works__item'))
	if (!items.length) return

	const reduced =
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

	items.forEach(item => {
		// Prep
		gsap.set(item, {
			autoAlpha: 0,
			y: 40,
			willChange: 'transform,opacity',
		})

		// Trigger per item
		ScrollTrigger.create({
			trigger: item,
			start: 'top 85%',
			once: true,
			onEnter: () => {
				if (reduced) {
					gsap.set(item, { autoAlpha: 1, y: 0, clearProps: 'willChange' })
					return
				}

				gsap.to(item, {
					autoAlpha: 1,
					y: 0,
					duration: 0.6,
					ease: 'power3.out',
					clearProps: 'willChange',
				})
			},
		})
	})
}

/* -------------------------------------------------------------------------- */
/* About image reveal (once)                                                    */
/* -------------------------------------------------------------------------- */

function initAboutImageOnce() {
	const img = document.getElementById('about-image')
	if (!img) return

	gsap.set(img, { autoAlpha: 0, y: 10 })

	gsap.to(img, {
		autoAlpha: 1,
		y: 0,
		duration: 0.7,
		ease: 'power3.out',
		clearProps: 'transform',
		scrollTrigger: {
			trigger: img,
			start: 'top 85%',
			once: true,
		},
	})
}

/* -------------------------------------------------------------------------- */
/* Footer reveal (once)                                                         */
/* -------------------------------------------------------------------------- */

function initFooterAnimations() {
	const footer = document.querySelector('#footer')
	if (!footer) return

	const reduced =
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

	const subtitle = footer.querySelector('.inner__subtitle')
	const title = footer.querySelector('.inner__title')
	const introLines = footer.querySelectorAll('.inner__intro p')
	const contactItems = footer.querySelectorAll('.contact-list__item')
	const socialLinks = footer.querySelectorAll('.social__link')
	const links = footer.querySelectorAll('.contact-list__link')

	if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 18 })
	if (title) gsap.set(title, { autoAlpha: 0, y: 22 })
	if (introLines.length) gsap.set(introLines, { autoAlpha: 0, y: 14 })

	contactItems.forEach(item => {
		gsap.set(item, {
			autoAlpha: 0,
			y: 22,
		})
	})

	const tl = gsap.timeline({
		paused: true,
		defaults: { ease: 'power2.out' },
	})

	// Header
	if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.75 }, 0)
	if (title) tl.to(title, { autoAlpha: 1, y: 0, duration: 0.95 }, 0.12)

	// Intro lines
	if (introLines.length) {
		tl.to(
			introLines,
			{ autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
			0.32
		)
	}

	// Contacts
	tl.to(
		contactItems,
		{ autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.14 },
		0.55
	)

	// Links micro-reveal
	if (!reduced) {
		tl.fromTo(
			[...links, ...socialLinks],
			{ y: 6, autoAlpha: 0.85 },
			{ y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.04, ease: 'power1.out' },
			0.85
		)
	}

	const st = ScrollTrigger.create({
		trigger: '.footer__container',
		start: 'top bottom-=120',
		once: true,
		onEnter: () => tl.play(0),
	})

	return () => {
		st.kill()
		tl.kill()
	}
}

/* -------------------------------------------------------------------------- */
/* Scrub titles                                                                 */
/* -------------------------------------------------------------------------- */

function initScrubTitles() {
	const t1 = document.querySelector('#title-service-1')
	const t2 = document.querySelector('#title-service-2')
	const t3 = document.querySelector('#title-service-3')
	const t4 = document.querySelector('#title-service-4')

	if (t1)
		gsap.to(t1, { xPercent: 10, scrollTrigger: { trigger: t1, scrub: true } })
	if (t2)
		gsap.to(t2, { xPercent: -20, scrollTrigger: { trigger: t2, scrub: true } })
	if (t3)
		gsap.to(t3, { xPercent: 50, scrollTrigger: { trigger: t3, scrub: true } })
	if (t4)
		gsap.to(t4, { xPercent: -45, scrollTrigger: { trigger: t4, scrub: true } })
}

/* -------------------------------------------------------------------------- */
/* Marquee RAF                                                                  */
/* -------------------------------------------------------------------------- */

function runMarqueesRAF() {
	const marquees = Array.from(document.querySelectorAll('.marquee'))
	if (!marquees.length) return

	let lastY = window.pageYOffset
	let scrollDirDown = true
	let lastDirDown = true

	const states = []
	let rafId = 0
	let running = true

	function setup(marquee) {
		const inner = marquee.querySelector('.marquee__inner')
		if (!inner) return null

		// Reset previous state
		gsap.killTweensOf(inner)
		gsap.set(inner, { clearProps: 'transform' })
		inner.querySelectorAll('[data-clone="1"]').forEach(n => n.remove())

		const originals = Array.from(inner.children)
		if (!originals.length) return null

		const cw = marquee.clientWidth
		const sw = inner.scrollWidth
		if (!cw || !sw) return null

		const packWidth = inner.scrollWidth
		const target = cw * 3

		let guard = 0
		while (inner.scrollWidth < target && guard < 60) {
			for (const node of originals) {
				const c = node.cloneNode(true)
				c.setAttribute('data-clone', '1')
				inner.appendChild(c)
			}
			guard++
		}

		inner.style.transform = 'translate3d(0px,0,0)'

		const reverse = marquee.classList.contains('marquee--reverse')
		const baseDir = reverse ? 1 : -1

		// Cache arrows (avoid DOM queries in rAF)
		const arrows = Array.from(marquee.querySelectorAll('.arrow'))

		return {
			marquee,
			inner,
			arrows,
			packWidth,
			x: 0,
			baseDir,
			speed: 90,
		}
	}

	for (const m of marquees) {
		const s = setup(m)
		if (s) states.push(s)
	}
	if (!states.length) return

	window.addEventListener(
		'scroll',
		() => {
			const y = window.pageYOffset
			scrollDirDown = y > lastY
			lastY = y
		},
		{ passive: true }
	)

	let resizeTimer = 0
	window.addEventListener('resize', () => {
		clearTimeout(resizeTimer)
		resizeTimer = setTimeout(() => {
			states.length = 0
			for (const m of marquees) {
				const s = setup(m)
				if (s) states.push(s)
			}
		}, 150)
	})

	document.addEventListener('visibilitychange', () => {
		running = document.visibilityState === 'visible'
		if (running) {
			lastY = window.pageYOffset
			lastDirDown = scrollDirDown
			rafId = requestAnimationFrame(tick)
		} else {
			cancelAnimationFrame(rafId)
		}
	})

	let prevTs = performance.now()
	function tick(ts) {
		if (!running) return

		const dt = (ts - prevTs) / 1000
		prevTs = ts

		// Toggle arrow direction only when direction changes
		if (scrollDirDown !== lastDirDown) {
			for (const s of states) {
				for (const a of s.arrows) a.classList.toggle('active', !scrollDirDown)
			}
			lastDirDown = scrollDirDown
		}

		for (const s of states) {
			const dir = s.baseDir * (scrollDirDown ? 1 : -1)
			s.x += dir * s.speed * dt

			if (s.x <= -s.packWidth) s.x += s.packWidth
			if (s.x >= 0) s.x -= s.packWidth

			s.inner.style.transform = `translate3d(${s.x}px,0,0)`
		}

		rafId = requestAnimationFrame(tick)
	}

	rafId = requestAnimationFrame(tick)
}

/* -------------------------------------------------------------------------- */
/* Contact summary (SplitText on enter, no blur)                                */
/* -------------------------------------------------------------------------- */

function initContactSummary() {
	const section = document.querySelector('#contact-summary')
	if (!section) return

	const reduced =
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

	const quote = section.querySelector('.contact-summary__quote-text')
	if (!quote) return

	let split = null
	let tl = null
	let played = false

	// Keep it hidden until it is triggered
	gsap.set(quote, { autoAlpha: 0 })

	const buildAndPlay = () => {
		if (played) return
		played = true

		// Make sure it is visible before SplitText mutates the DOM
		gsap.set(quote, { autoAlpha: 1 })

		if (!reduced) {
			split = new SplitText(quote, {
				type: 'lines,words',
				linesClass: 'split-line',
				wordsClass: 'split-word',
			})

			gsap.set(split.lines, { overflow: 'hidden' })
			gsap.set(split.words, {
				yPercent: 120,
				autoAlpha: 0,
				willChange: 'transform,opacity',
			})
		}

		tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

		if (!reduced && split) {
			tl.to(split.words, {
				yPercent: 0,
				autoAlpha: 1,
				duration: 0.9,
				stagger: { each: 0.03, from: 'start' },
				clearProps: 'willChange',
			})
		} else {
			tl.fromTo(
				quote,
				{ autoAlpha: 0, y: 10 },
				{ autoAlpha: 1, y: 0, duration: 0.45 }
			)
		}
	}

	const st = ScrollTrigger.create({
		trigger: section,
		start: 'top 85%',
		once: true,
		onEnter: buildAndPlay,
		onEnterBack: buildAndPlay,
	})

	// If the page loads already past the trigger point, play immediately
	if (st.progress > 0) buildAndPlay()

	return () => {
		st.kill()
		tl?.kill()
		if (split) split.revert()
		split = null
	}
}

/* -------------------------------------------------------------------------- */
/* Planet model (fetched and parsed once, handed out as clones)                 */
/* -------------------------------------------------------------------------- */

let planetRequest = null

// The .glb is ~18MB, so it is only ever parsed once. clone() shares the source
// geometry and materials, so a second scene costs little beyond its own nodes.
function loadPlanet() {
	if (!planetRequest) {
		planetRequest = new Promise((resolve, reject) => {
			new GLTFLoader().load(planetUrl, resolve, undefined, reject)
		})
	}
	return planetRequest.then(gltf => gltf.scene.clone(true))
}

/* -------------------------------------------------------------------------- */
/* THREE Scene (60fps when visible + responsive scaling)                        */
/* -------------------------------------------------------------------------- */

function initThreeScene() {
	const canvas = document.getElementById('scene')
	if (!canvas) return

	const parent = canvas.parentElement
	const scene = new THREE.Scene()

	const camera = new THREE.PerspectiveCamera(17.5, 1, 1, 20)
	camera.position.set(0, 0, -10)
	camera.lookAt(0, 0, 0)

	const renderer = new THREE.WebGLRenderer({
		canvas,
		antialias: true,
		alpha: true,
	})
	renderer.outputColorSpace = THREE.SRGBColorSpace
	renderer.toneMapping = THREE.ACESFilmicToneMapping
	renderer.toneMappingExposure = 1.25
	renderer.powerPreference = 'high-performance'

	const shapeContainer = new THREE.Group()
	const spheresContainer = new THREE.Group()
	shapeContainer.add(spheresContainer)
	scene.add(shapeContainer)

	// Base scale captured after model is arranged
	let baseScale = 1

	// Smooth responsive scaling state
	let currentResponsiveScale = 1

	function applyResponsiveScale(w) {
		// No measurable width yet - keep the current scale rather than
		// collapsing to the smallest breakpoint tier.
		if (!w) return

		let target = 1
		if (w <= 480) target = 0.66
		else if (w <= 768) target = 0.78
		else if (w <= 1024) target = 0.9
		else target = 1

		if (Math.abs(target - currentResponsiveScale) < 0.01) return
		currentResponsiveScale = target

		gsap.to(shapeContainer.scale, {
			x: baseScale * target,
			y: baseScale * target,
			z: baseScale * target,
			duration: 0.35,
			ease: 'power2.out',
			overwrite: true,
		})
	}

	function resize() {
		const w = parent.clientWidth
		const h = parent.clientHeight || window.innerHeight

		// The hero can measure 0 at DOMContentLoaded (page restored into a
		// background tab, window minimised). Sizing the renderer to 0 leaves
		// camera.aspect as NaN and nothing is ever drawn, so wait for the
		// ResizeObserver below to report real dimensions instead.
		if (!w || !h) return

		camera.aspect = w / h
		camera.updateProjectionMatrix()

		renderer.setSize(w, h, false)
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

		applyResponsiveScale(w)
	}

	resize()
	window.addEventListener('resize', () => requestAnimationFrame(resize))

	// Picks up the first non-zero measurement and any later layout change.
	const resizeObserver = new ResizeObserver(() => requestAnimationFrame(resize))
	resizeObserver.observe(parent)

	scene.add(new THREE.AmbientLight(0xffffff, 0.85))

	const light = new THREE.DirectionalLight(0xffffff, 0.85)
	light.position.set(0, 5, -9)
	scene.add(light)

	const clock = new THREE.Clock()

	let floatEnabled = false
	let floatPhase = 0
	let floatAmp = 0
	const base = { y: 0, rx: 0, rz: 0 }

	const FLOAT_SPEED = 0.5
	const FLOAT_Y = 0.06
	const FLOAT_RX = 0.04
	const FLOAT_RZ = 0.03

	loadPlanet()
		.then(root => {
			const sphere1 = root.getObjectByName('Sphere')
			const sphere2 = root.getObjectByName('Sphere2')
			const ring = root.getObjectByName('Ring')

			if (sphere1) spheresContainer.add(sphere1)
			if (sphere2) spheresContainer.add(sphere2)

			if (sphere2) {
				sphere2.position.set(0.647, 1.03, -0.724)
				sphere2.scale.setScalar(0.223)
			}

			if (ring) {
				shapeContainer.add(ring)
				ring.rotation.set(-0.124, 0.123, -0.778)
				ring.scale.setScalar(2)
			}

			// Capture base scale and apply responsive scale after model setup
			baseScale = shapeContainer.scale.x || 1
			applyResponsiveScale(parent.clientWidth)

			const tl = gsap.timeline()
			tl.from(shapeContainer.position, {
				y: 5,
				duration: 2.4,
				ease: 'circ.out',
			})
			tl.from(
				spheresContainer.rotation,
				{ y: Math.PI, z: -Math.PI, duration: 8, ease: 'power1.inOut' },
				'-=40%'
			)

			tl.eventCallback('onComplete', () => {
				base.y = shapeContainer.position.y
				base.rx = shapeContainer.rotation.x
				base.rz = shapeContainer.rotation.z

				floatPhase = -clock.getElapsedTime() * FLOAT_SPEED
				floatEnabled = true
				floatAmp = 0

				gsap.to(
					{ v: 0 },
					{
						v: 1,
						duration: 0.8,
						ease: 'power2.out',
						onUpdate() {
							floatAmp = this.targets()[0].v
						},
					}
				)
			})
		})
		.catch(err => {
			console.error('[hero] 3D model failed to load:', planetUrl, err)
		})

	// Render only when visible (no FPS throttling)
	let pageVisible = document.visibilityState === 'visible'
	let inView = true
	let rafId = 0

	const io = new IntersectionObserver(
		entries => {
			inView = entries[0]?.isIntersecting ?? true
			if (pageVisible && inView) start()
			else stop()
		},
		{ threshold: 0.01 }
	)
	io.observe(canvas)

	document.addEventListener('visibilitychange', () => {
		pageVisible = document.visibilityState === 'visible'
		if (pageVisible && inView) {
			resize()
			start()
		} else stop()
	})

	function start() {
		if (rafId) return
		rafId = requestAnimationFrame(loop)
	}

	function stop() {
		if (!rafId) return
		cancelAnimationFrame(rafId)
		rafId = 0
	}

	function loop() {
		rafId = requestAnimationFrame(loop)
		if (!pageVisible || !inView) return

		const t = clock.getElapsedTime()

		if (floatEnabled) {
			const tt = t + floatPhase
			shapeContainer.position.y =
				base.y + Math.sin(tt * FLOAT_SPEED) * (FLOAT_Y * floatAmp)
			shapeContainer.rotation.x =
				base.rx + Math.sin(tt * FLOAT_SPEED) * (FLOAT_RX * floatAmp)
			shapeContainer.rotation.z =
				base.rz + Math.sin(tt * (FLOAT_SPEED * 0.8)) * (FLOAT_RZ * floatAmp)
		}

		renderer.render(scene, camera)
	}

	start()

	return () => {
		stop()
		io.disconnect()
		resizeObserver.disconnect()
		renderer.dispose()
	}
}

/* -------------------------------------------------------------------------- */
/* Menu THREE scene (only renders while the navigation panel is open)           */
/* -------------------------------------------------------------------------- */

function initMenuScene() {
	const canvas = document.getElementById('menu-scene')
	if (!canvas) return

	const parent = canvas.parentElement
	const docEl = document.documentElement
	const scene = new THREE.Scene()

	const camera = new THREE.PerspectiveCamera(17.5, 1, 1, 20)
	camera.position.set(0, 0, -10)
	camera.lookAt(0, 0, 0)

	const renderer = new THREE.WebGLRenderer({
		canvas,
		antialias: true,
		alpha: true,
	})
	renderer.outputColorSpace = THREE.SRGBColorSpace
	renderer.toneMapping = THREE.ACESFilmicToneMapping
	renderer.toneMappingExposure = 1.1
	renderer.powerPreference = 'high-performance'

	const shapeContainer = new THREE.Group()
	const spheresContainer = new THREE.Group()
	shapeContainer.add(spheresContainer)
	scene.add(shapeContainer)

	// The camera looks down world +Z, so screen-right is world -X. The planet
	// sits in the empty band to the right of the nav links, above the
	// e-mail/location block. X is recomputed on resize so the offset stays
	// proportional to the panel rather than drifting off a narrow one.
	const OFFSET_X_RATIO = 0.28
	const BASE_Y = -0.29
	const BASE_SCALE = 0.46
	shapeContainer.position.set(0, BASE_Y, 0)

	let currentResponsiveScale = 1
	// Half the model's width at scale 1. Replaced with a real measurement once
	// the model is in the scene; the fallback only has to be roughly right for
	// the frames before that.
	let modelHalfWidth = 0.9

	function applyResponsiveScale(w) {
		if (!w) return

		let target = 1
		if (w <= 480) target = 0.7
		else if (w <= 768) target = 0.82
		else target = 1

		if (Math.abs(target - currentResponsiveScale) < 0.01) return
		currentResponsiveScale = target

		gsap.to(shapeContainer.scale, {
			x: BASE_SCALE * target,
			y: BASE_SCALE * target,
			z: BASE_SCALE * target,
			duration: 0.35,
			ease: 'power2.out',
			overwrite: true,
		})
	}

	function resize() {
		const w = parent.clientWidth
		const h = parent.clientHeight

		if (!w || !h) return

		camera.aspect = w / h
		camera.updateProjectionMatrix()

		renderer.setSize(w, h, false)
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

		applyResponsiveScale(w)
		positionHorizontally()
	}

	// Offsets the planet towards the right of the panel, but never so far that
	// it leaves the frustum - on a narrow full-width panel the clamp wins.
	function positionHorizontally() {
		const visibleHeight =
			2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.length()
		const visibleWidth = visibleHeight * camera.aspect
		const scale = BASE_SCALE * currentResponsiveScale
		const maxOffset = Math.max(0, visibleWidth / 2 - modelHalfWidth * scale)

		shapeContainer.position.x = -Math.min(
			visibleWidth * OFFSET_X_RATIO,
			maxOffset
		)
	}

	resize()
	window.addEventListener('resize', () => requestAnimationFrame(resize))

	const resizeObserver = new ResizeObserver(() => requestAnimationFrame(resize))
	resizeObserver.observe(parent)

	// Deliberately dimmer than the hero so the white nav links keep their
	// contrast against the panel.
	scene.add(new THREE.AmbientLight(0xffffff, 0.38))

	const light = new THREE.DirectionalLight(0xffffff, 0.65)
	light.position.set(0, 5, -9)
	scene.add(light)

	const clock = new THREE.Clock()
	const reduceMotion = prefersReducedMotion()

	const SPIN_SPEED = 0.12
	const FLOAT_SPEED = 0.45
	const FLOAT_Y = 0.05

	let ready = false
	let floatEnabled = false
	let spin = 0
	let floatTime = 0
	let rafId = 0

	const isOpen = () => docEl.hasAttribute('data-anim-menu-open')

	function playIntro() {
		floatEnabled = false

		if (reduceMotion) {
			shapeContainer.position.y = BASE_Y
			return
		}

		gsap.fromTo(
			shapeContainer.position,
			{ y: BASE_Y - 1.4 },
			{
				y: BASE_Y,
				duration: 1.1,
				ease: 'circ.out',
				overwrite: true,
				onComplete() {
					floatTime = 0
					floatEnabled = true
				},
			}
		)
	}

	loadPlanet()
		.then(model => {
			const sphere1 = model.getObjectByName('Sphere')
			const sphere2 = model.getObjectByName('Sphere2')
			const ring = model.getObjectByName('Ring')

			if (sphere1) spheresContainer.add(sphere1)
			if (sphere2) spheresContainer.add(sphere2)

			if (sphere2) {
				sphere2.position.set(0.647, 1.03, -0.724)
				sphere2.scale.setScalar(0.223)
			}

			if (ring) {
				shapeContainer.add(ring)
				ring.rotation.set(-0.124, 0.123, -0.778)
				ring.scale.setScalar(2)
			}

			shapeContainer.scale.setScalar(BASE_SCALE)
			applyResponsiveScale(parent.clientWidth)

			const size = new THREE.Vector3()
			new THREE.Box3().setFromObject(shapeContainer).getSize(size)
			modelHalfWidth = size.x / 2 / (shapeContainer.scale.x || 1)
			positionHorizontally()

			ready = true
			if (isOpen()) playIntro()
		})
		.catch(err => {
			console.error('[menu] 3D model failed to load:', planetUrl, err)
		})

	function loop() {
		rafId = requestAnimationFrame(loop)

		// Clamped so a long pause between menu openings cannot jump the
		// animation forward on the first frame back.
		const dt = Math.min(clock.getDelta(), 0.05)

		if (!reduceMotion) {
			spin += dt * SPIN_SPEED
			spheresContainer.rotation.y = spin

			if (floatEnabled) {
				floatTime += dt
				shapeContainer.position.y =
					BASE_Y + Math.sin(floatTime * FLOAT_SPEED) * FLOAT_Y
			}
		}

		renderer.render(scene, camera)
	}

	function start() {
		if (rafId) return
		clock.getDelta()
		rafId = requestAnimationFrame(loop)
	}

	function stop() {
		if (!rafId) return
		cancelAnimationFrame(rafId)
		rafId = 0
	}

	function sync() {
		if (isOpen() && document.visibilityState === 'visible') {
			resize()
			start()
		} else {
			stop()
		}
	}

	let wasOpen = isOpen()

	const menuObserver = new MutationObserver(() => {
		const open = isOpen()
		if (open && !wasOpen && ready) playIntro()
		wasOpen = open
		sync()
	})
	menuObserver.observe(docEl, {
		attributes: true,
		attributeFilter: ['data-anim-menu-open'],
	})

	document.addEventListener('visibilitychange', sync)

	sync()

	return () => {
		stop()
		menuObserver.disconnect()
		resizeObserver.disconnect()
		renderer.dispose()
	}
}

/* -------------------------------------------------------------------------- */
/* Text-roll reveal (hover on pointer devices, tap on touch)                    */
/* -------------------------------------------------------------------------- */

document.querySelectorAll('.hv-effect').forEach(element => {
	const text = element.textContent.trim()
	element.textContent = ''

	const wrapper = document.createElement('div')
	wrapper.classList.add('block-wrapper')

	const block1 = document.createElement('div')
	block1.classList.add('block')

	const block2 = document.createElement('div')
	block2.classList.add('block')

	for (let i = 0; i < text.length; i++) {
		const char = text[i] === ' ' ? '\u00A0' : text[i]

		const span1 = document.createElement('span')
		span1.classList.add('letter')
		span1.textContent = char

		const span2 = span1.cloneNode(true)
		block1.appendChild(span1)
		block2.appendChild(span2)
	}

	wrapper.appendChild(block1)
	wrapper.appendChild(block2)
	element.appendChild(wrapper)
})

// Touch has no hover, so a tap drives the same states a pointer would. Keyed
// off pointerType rather than a device check, so a hybrid laptop gets hover
// from its mouse and this from a finger.
const TOUCH_STATES = [
	{ selector: '.hv-effect', className: '--rolling' },
	{ selector: '.works__item', className: '--tapped' },
]
const TOUCH_STATE_HOLD = 700

document.addEventListener(
	'pointerdown',
	e => {
		if (e.pointerType === 'mouse') return

		TOUCH_STATES.forEach(({ selector, className }) => {
			const element = e.target.closest(selector)
			if (!element) return

			clearTimeout(element.touchStateTimer)
			element.classList.add(className)
			element.touchStateTimer = setTimeout(
				() => element.classList.remove(className),
				TOUCH_STATE_HOLD
			)
		})
	},
	{ passive: true }
)

/* -------------------------------------------------------------------------- */
/* Boot                                                                        */
/* -------------------------------------------------------------------------- */

function boot() {
	clearAllScrollTriggersIfDev()

	if (prefersReducedMotion()) {
		runMarqueesRAF()
		initThreeScene()
		initMenuScene()
		return
	}

	initHeroIntro()
	initInnerRevealsOnce()
	initServicesStickyStack()
	initWorksOnce()
	initAboutImageOnce()
	initFooterAnimations()
	initScrubTitles()
	initContactSummary()
	runMarqueesRAF()
	initThreeScene()
	initMenuScene()

	ScrollTrigger.refresh()
}

window.addEventListener('DOMContentLoaded', boot, { once: true })




