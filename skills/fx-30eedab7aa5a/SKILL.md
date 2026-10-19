---
name: fx-30eedab7aa5a
description: "Recreate Motion — original sequence from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Motion — original sequence

Use the [implementation guide](../../documentation/fx-30eedab7aa5a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/components/Motion.tsx) around lines 1–130; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.intro-durga-face, .intro-cel-stage, .intro-cel-lamp, [data-rise-figure], [data-rise-panel], [data-rise-text], .chapter-echo, .chapter-colour-wipe, .bride-halo, .emotion-card, .footer-mandala, .footer-blessing,.footer-col`.

- Original authored Motion motion and interactions. Inspect the attached complete source, local imports and styles together.
- const entrance=gsap.timeline({paused:true,defaults:{ease:'power3.out'}});
- entrance.from('.intro-rangoli-layer',{scale:.8,opacity:0,duration:2.4,stagger:.18,ease:'power2.out'},0)
- .from('.intro-durga-face',{yPercent:105,duration:1.85},0)
- .from('.intro-halo',{scale:.3,opacity:0,duration:2.2,ease:'power2.out'},.6)
- .from('.intro-hero-title span',{y:50,opacity:0,duration:1.1,stagger:.1},.7)
- .from('.intro-hero-kicker,.intro-hero-note,.intro-hero-scroll',{y:25,opacity:0,duration:.8,stagger:.1},1.25);
- gsap.timeline({scrollTrigger:{trigger:'.intro-hero',start:'top top',end:'bottom bottom',scrub:.75}})
- .to('.intro-portrait',{yPercent:-15,ease:'none'},0)
- .to('.intro-hero-rangoli,.intro-hero-rangoli-inner',{scale:1.22,ease:'none'},0)
- .to('.intro-hero-title,.intro-hero-note,.intro-hero-kicker,.intro-hero-scroll,.intro-hero-foot',{opacity:0,y:-35,ease:'none'},0);
- gsap.timeline({scrollTrigger:{trigger:'.intro-celebration',start:'top 75%',end:'bottom bottom',scrub:.8,invalidateOnRefresh:true}})
- .fromTo('.intro-dancer-left',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},0)
- .fromTo('.intro-dancer-right',{yPercent:115},{yPercent:0,duration:1.4,ease:'power2.out'},.15)
- .fromTo('.intro-cel-lamp',{scale:0,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2.2)'},1.15)
- .fromTo('.intro-cel-reveal',{clipPath:()=>`circle(0% at ${origin()})`},{clipPath:()=>`circle(150% at ${origin()})`,duration:2.1,ease:'power1.in'},1.7)
- .fromTo('.intro-courtyard',{scale:1.3},{scale:1,duration:2.3,ease:'power1.out'},1.7)
- .to('.intro-cel-base',{opacity:0,duration:.8},2.4)
- .fromTo('.intro-dance-heading',{y:45,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.1)
- .fromTo('.intro-dance-bottom',{y:30,opacity:0},{y:0,opacity:1,duration:.8,ease:'power2.out'},3.3)
- .to({},{duration:.4});
- const tl=gsap.timeline({scrollTrigger:{trigger:chapter,start:chapter.dataset.riseStart||'top 82%',end:chapter.dataset.riseEnd||'top 8%',scrub:.75,invalidateOnRefresh:true}});
- if(wipe?.dataset.wipe==='depth')tl.fromTo(wipe,{x:0,xPercent:0,scale:.18,opacity:0,borderRadius:'50%'},{scale:1,opacity:1,borderRadius:'0%',duration:1.25,ease:'power2.out'},0);
- else if(wipe)tl.fromTo(wipe,{xPercent:100},{xPercent:0,duration:.9,ease:'power2.inOut'},0);
- if(figures.length)tl.fromTo(figures,{yPercent:125},{yPercent:0,duration:1.5,stagger:.13,ease:'power2.out'},side?.2:0);
- if(panels.length)tl.fromTo(panels,{yPercent:95},{yPercent:0,duration:1.5,ease:'power2.out'},0);
- if(words.length&&side)tl.fromTo(words,{xPercent:side*65,opacity:0},{xPercent:0,opacity:1,duration:1.35,ease:'power2.out'},0);
- else if(words.length)tl.fromTo(words,{yPercent:50,opacity:.35},{yPercent:0,opacity:1,duration:1.1,ease:'power2.out'},.2);
- if(echo&&side)tl.fromTo(echo,{xPercent:side*95},{xPercent:-side*4,duration:1.75,ease:'power1.out'},0);
- gsap.timeline({scrollTrigger:{trigger:'.editorial',start:'top 38%',end:'top -8%',scrub:1}})
- .fromTo('.editorial-title > span:first-child',{xPercent:-35,opacity:0},{xPercent:0,opacity:1,ease:'power2.out'},0)
- .fromTo('.editorial-title > span:last-child',{xPercent:35,opacity:0},{xPercent:0,opacity:1,ease:'power2.out'},0);
- gsap.fromTo('.bride-halo',{scale:.3,opacity:0},{scale:1,opacity:1,ease:'power2.out',scrollTrigger:{trigger:'.editorial',start:'top 30%',end:'top -30%',scrub:1}});
- gsap.from(el,{y:45,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});
- gsap.fromTo(el,{yPercent:-4,scale:1.1},{yPercent:4,scale:1.1,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1}});
- gsap.timeline({scrollTrigger:{trigger:'.monochrome-frame',start:'top 70%',end:'top 5%',scrub:1}})

Keep the original React / GSAP / ScrollTrigger / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-30eedab7aa5a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.; Original photo/generated-figure asset tree is absent. Controller source and target DOM are complete but image-dependent visual result is incomplete.
