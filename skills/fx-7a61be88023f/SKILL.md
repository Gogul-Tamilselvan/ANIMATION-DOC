---
name: fx-7a61be88023f
description: "Recreate product scene · Product Scene from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# product scene · Product Scene

Use the [implementation guide](../../documentation/fx-7a61be88023f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/product-scene.tsx) around lines 12–56; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- jar.current.style.transform=`translate(-50%,${reduced?0:-arrive*height*(mobile?.45:.57)}px)`;
- if(title.current&&!reduced){title.current.style.opacity=String(1-arrive);title.current.style.transform=`translateY(${-arrive*65}px)`;}
- el.style.setProperty("--arrival",String(arrive));el.style.setProperty("--spin",String(reduced?0:spin));
- <h1 ref={title} id="product-title" className={`product-title ${product.lines[0].length>9?"long-title":""}`}>{product.lines.map((line,i)=><span className="title-mask" key={line}><span style={{animationDelay:`${100+i*100}ms`}}>{line}</span></span>)}</h1>

Keep the original requestAnimationFrame / React implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-7a61be88023f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
