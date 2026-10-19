(()=>{
 const originalRAF=window.requestAnimationFrame.bind(window),originalCancel=window.cancelAnimationFrame.bind(window);
 let paused=false,speed=1,logical=performance.now(),last=logical,nextId=1;const waiting=new Map(),native=new Map();
 window.requestAnimationFrame=fn=>{const id=nextId++;waiting.set(id,fn);if(!paused)schedule(id);return id};
 function schedule(id){native.set(id,originalRAF(t=>{native.delete(id);const fn=waiting.get(id);waiting.delete(id);if(!fn)return;const dt=t-last;logical+=Math.max(0,dt)*speed;last=t;fn(logical)}))}
 window.cancelAnimationFrame=id=>{waiting.delete(id);if(native.has(id))originalCancel(native.get(id));native.delete(id)};
 const report=(type,data={})=>parent.postMessage({atlas:true,type,...data},location.origin);
 const applyNewAnimationRate=event=>{for(const animation of event.target.getAnimations?.()||[]){animation.playbackRate=speed;if(paused)animation.pause()}};
 document.addEventListener('animationstart',applyNewAnimationRate,true);document.addEventListener('transitionrun',applyNewAnimationRate,true);
 function motion(action,rate){if(rate)speed=rate;paused=action==='pause';if(paused){for(const n of native.values())originalCancel(n);native.clear()}else{last=performance.now();for(const id of waiting.keys())if(!native.has(id))schedule(id)}
 document.getAnimations().forEach(a=>{a.playbackRate=speed;paused?a.pause():a.play()});
 document.querySelectorAll('video,audio').forEach(v=>{v.playbackRate=speed;if(paused)v.pause()});
 const gs=window.__atlasGSAP||window.gsap;gs?.globalTimeline?.timeScale(speed);gs?.globalTimeline?.paused(paused);
 const custom=window.__atlasTransport;custom?.[paused?'pause':'resume']?.();custom?.speed?.(speed);
 document.documentElement.classList.toggle('atlas-paused',paused);document.documentElement.style.setProperty('--atlas-play-state',paused?'paused':'running');report('transport',{paused,speed});}
 window.__atlasFindTargets=selector=>{const clean=selector.split(',')[0].trim().replace(/::[\w-]+(?:\([^)]*\))?/g,'').replace(/:(?:hover|active|focus-visible|focus-within|focus)(?![\w-])/g,'');let els=[...document.querySelectorAll(clean)];if(!els.length){const moduleSelector=clean.replace(/\.([a-zA-Z_][\w-]*)/g,(all,name)=>`:is(.${CSS.escape(name)},[class$="_${name}"],[class*="_${name} "])`);els=[...document.querySelectorAll(moduleSelector)];}return els};
 function focus(selector){if(!selector)return report('focus',{matched:0});try{const els=window.__atlasFindTargets(selector);const el=els.find(e=>e.getBoundingClientRect().width>0)||els[0];el?.scrollIntoView({behavior:'instant',block:'center'});report('focus',{matched:els.length,selector,visible:el?el.getBoundingClientRect().width>0:false});}catch(e){report('focus',{matched:0,selector,error:e.message})}}
 window.addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin||!e.data?.atlas)return;const d=e.data;if(d.action==='pause'||d.action==='resume'||d.action==='speed')motion(d.action==='speed'?(paused?'pause':'resume'):d.action,d.speed);if(d.action==='focus')focus(d.selector);if(d.action==='scroll'){window.__atlasTransport?.scroll?.(d.progress);const max=document.documentElement.scrollHeight-innerHeight;window.scrollTo({top:max*d.progress,behavior:'instant'});const gs=window.__atlasGSAP||window.gsap;gs?.plugins?.ScrollTrigger?.update?.()}});
 window.addEventListener('error',e=>report('error',{message:e.message,source:e.filename,line:e.lineno}));window.addEventListener('unhandledrejection',e=>report('error',{message:String(e.reason?.message||e.reason)}));
 // Preview forms are local specimens; submissions cannot create orders or send messages.
 document.addEventListener('submit',e=>{e.preventDefault();report('form',{message:'Form submission disabled in the reference library.'})},true);
 document.addEventListener('DOMContentLoaded',()=>{const style=document.createElement('style');style.textContent='html.atlas-paused *,html.atlas-paused *::before,html.atlas-paused *::after{animation-play-state:paused!important}';document.head.append(style);report('ready',{title:document.title});setTimeout(()=>{const body=document.querySelector('[data-original-body]'),html=document.querySelector('[data-original-html]');if(body)document.body.className=body.className;if(html)document.documentElement.className=html.className;report('scene',{height:document.documentElement.scrollHeight,animations:document.getAnimations().length,canvas:document.querySelectorAll('canvas').length})},1800)});
})();
