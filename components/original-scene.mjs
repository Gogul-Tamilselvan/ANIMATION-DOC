/** Portable original-context player. Host the /p source assets and preview-runtime.js with it. */
export function mountOriginalScene(container,config={}){
 const iframe=document.createElement('iframe');iframe.title=config.name||config.id||'Original animation preview';iframe.src=config.url;iframe.setAttribute('sandbox','allow-scripts allow-same-origin');iframe.style.cssText='width:100%;height:100%;min-height:420px;border:0;background:#111';container.append(iframe);
 const send=(action,options={})=>iframe.contentWindow?.postMessage({atlas:true,action,...options},location.origin);
 const ready=()=>{if(config.selector)setTimeout(()=>send('focus',{selector:config.selector}),2000)};iframe.addEventListener('load',ready);
 return {iframe,pause:()=>send('pause'),resume:()=>send('resume'),speed:rate=>send('speed',{speed:rate}),focus:()=>send('focus',{selector:config.selector}),scroll:progress=>send('scroll',{progress}),replay:()=>{iframe.src=config.url},destroy:()=>{iframe.removeEventListener('load',ready);iframe.remove()}};
}
