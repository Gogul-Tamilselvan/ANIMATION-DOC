import fs from 'node:fs/promises';
import path from 'node:path';
const base=path.resolve(import.meta.dirname,'..');

/** Keep the original authored container, CSS and animation module intact. */
export async function buildStepsVideoPreview(){
 const source=await fs.readFile(path.join(base,'source-references/stepai-main/dist/index.html'),'utf8');
 const marker=source.indexOf('id="channel-video"');
 if(marker<0)throw new Error('Original channel-video container missing');
 const start=source.lastIndexOf('<div',marker);
 const divs=/<\/?div\b[^>]*>/g;divs.lastIndex=start;let depth=0,end=-1,match;
 while((match=divs.exec(source))){depth+=match[0].startsWith('</')?-1:1;if(depth===0){end=divs.lastIndex;break;}}
 if(end<0)throw new Error('Original video container could not be balanced');
 const original=source.slice(start,end);
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="/p/stepai-main/"><title>Steps AI · original channel animation</title><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="motion.css"><link rel="stylesheet" href="live.css"><script src="/preview-runtime.js"></script><style>html,body{margin:0;min-height:100%;background:#fcfcfc}body{display:grid;min-height:100svh;padding:88px 16px 30px;place-items:center}.vid{width:min(1100px,100%);margin:0 auto}.vid-controls{position:relative}@media(max-width:699px){body{padding-top:24px}.vid{max-width:400px}}</style></head><body>${original}<script type="module">import {initVideo} from './live/video.js';import {CHANNELS,DEMOS} from './data.js';initVideo({reduced:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,CHANNELS,DEMOS});</script></body></html>`;
 const target=path.join(base,'public/projects/stepai-main/routes/video-preview.html');
 await fs.mkdir(path.dirname(target),{recursive:true});await fs.writeFile(target,html);
 return {url:'/p/stepai-main/video-preview.html',target,originalSource:'stepai-main/dist/live/video.js'};
}
if(process.argv[1]&&path.resolve(process.argv[1])===import.meta.filename)console.log(JSON.stringify(await buildStepsVideoPreview()));
