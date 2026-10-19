import fs from 'node:fs/promises';
import path from 'node:path';
import * as esbuild from 'esbuild';
import postcss from 'postcss';
import tailwind4 from '@tailwindcss/postcss';
import tailwind3 from 'tailwindcss-v3';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const base=path.resolve(import.meta.dirname,'..'), root=path.dirname(base), dist=path.join(base,'public'), modules=path.join(base,'node_modules');
const scan=JSON.parse(await fs.readFile(path.join(base,'research/scan.json'),'utf8'));
const exists=async p=>!!await fs.stat(p).catch(()=>null);
await fs.mkdir(path.join(dist,'projects'),{recursive:true});await fs.mkdir(path.join(base,'source-references'),{recursive:true});
const extensionLoaders={'.png':'file','.jpg':'file','.jpeg':'file','.webp':'file','.avif':'file','.gif':'file','.svg':'file','.woff':'file','.woff2':'file','.ttf':'file','.otf':'file','.mp4':'file','.webm':'file','.glb':'file','.gltf':'file','.frag':'text','.vert':'text','.glsl':'text'};
const selected=process.argv[2];const previous=JSON.parse(await fs.readFile(path.join(base,'research/build-results.json'),'utf8').catch(()=>'[]'));const results=selected?previous.filter(p=>p.project!==selected):[...previous];
const ignores=new Set(['node_modules','.git','.next','.wrangler','.vercel','.openai','.github','.claude','.vscode','template_modules']);
async function snapshot(from,to){await fs.mkdir(to,{recursive:true});for(const d of await fs.readdir(from,{withFileTypes:true})){if(ignores.has(d.name)||(d.name.startsWith('.')&&d.name!=='.web')||d.name.endsWith('.zip')||d.name.endsWith('.lock')||/^(?:package-lock\.json|pnpm-lock\.yaml|yarn\.lock)$/.test(d.name))continue;const s=path.join(from,d.name),t=path.join(to,d.name);if(d.isDirectory())await snapshot(s,t);else if(!(await exists(t))||(await fs.stat(t)).size!==(await fs.stat(s)).size)await fs.copyFile(s,t);}}
const shim=`import React from 'react';
export default function Shim({children,...p}){return React.createElement(React.Fragment,null,children)}
export function usePathname(){return location.pathname} export function useRouter(){return {push:p=>location.assign(p),replace:p=>location.replace(p),back:()=>history.back(),refresh:()=>location.reload(),prefetch:()=>{}}} export function useSearchParams(){return new URLSearchParams(location.search)} export function notFound(){throw Error('Route unavailable in browser adapter')} export function redirect(p){location.assign(p)} export const headers=()=>new Headers(); export const cookies=()=>({get:()=>undefined});`;
const fontNames=new Set();for(const p of scan.projects){for(const f of p.files.filter(x=>/\.[jt]sx?$/.test(x))){const s=await fs.readFile(path.join(root,p.name,f),'utf8');for(const m of s.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]next\/font\/google['"]/g))for(const n of m[1].split(','))fontNames.add(n.trim().split(/\s+as\s+/)[0]);}}
for(const p of scan.projects){
 if(selected&&p.name!==selected)continue;
 const previousIndex=results.findIndex(r=>r.project===p.name);if(previousIndex>=0)results.splice(previousIndex,1);
 const src=path.join(root,p.name),snap=path.join(base,'source-references',p.name),id=p.name,url='/p/'+encodeURIComponent(id)+'/',target=path.join(dist,'projects',id);
 const result={project:id,entry:p.entry,routes:[],status:'pending',url,issues:[],adapter:p.entry?.includes('/page.')?'React browser adapter':'Original HTML',builtAt:new Date().toISOString()};
 await fs.mkdir(target,{recursive:true});await snapshot(src,snap);
 // Every source and local asset is retained once, with original paths and attribution.
 const rootDir=p.entry?.startsWith('dist/')?path.join(snap,'dist'):p.entry==='src/index.html'?path.join(snap,'src'):snap;
 result.resourceRoot=path.relative(base,rootDir).replaceAll('\\','/');
 const plugin={name:'original-project',setup(build){
   build.onResolve({filter:/^next(?:\/.*)?$/},args=>({path:args.path,namespace:'next-shim'}));
   build.onLoad({filter:/.*/,namespace:'next-shim'},args=>{
    if(args.path==='next/image')return {contents:`import React from 'react';export default function Image({src,alt='',fill,priority,quality,placeholder,blurDataURL,loader,unoptimized,sizes,...p}){return React.createElement('img',{...p,alt,src:typeof src==='object'?src.src:src,sizes,style:{...(fill?{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}:{}),...p.style}})}`,loader:'jsx',resolveDir:base};
    if(args.path==='next/link')return {contents:`import React from 'react';export default function Link({href,children,prefetch,replace,scroll,legacyBehavior,...p}){return React.createElement('a',{...p,href:typeof href==='object'?href.pathname:href},children)}`,loader:'jsx',resolveDir:base};
    if(args.path==='next/font/google'||args.path==='next/font/local')return {contents:`const font=(p={})=>({className:'',variable:'',style:{fontFamily:'sans-serif'}});export default font;`+[...fontNames].map(n=>`export const ${n}=font;`).join('\n'),loader:'js'};
    if(args.path==='next/dynamic')return {contents:`import React from 'react';export default function dynamic(fn,opts={}){const C=React.lazy(()=>fn().then(m=>typeof m==='function'?{default:m}:m));return p=>React.createElement(React.Suspense,{fallback:opts.loading?React.createElement(opts.loading):null},React.createElement(C,p))}`,resolveDir:base};
    return {contents:shim,loader:'jsx',resolveDir:base};
   });
   build.onResolve({filter:/^@\//},args=>build.resolve(path.join(snap,existsSrc?'src':'',args.path.slice(2)),{kind:args.kind,resolveDir:base}));
   build.onResolve({filter:/^~\//},args=>build.resolve(path.join(snap,existsSrc?'src':'',args.path.slice(2)),{kind:args.kind,resolveDir:base}));
   build.onResolve({filter:/^\/p\//},args=>({path:args.path,external:true}));
   build.onResolve({filter:/^\//},async args=>{const rel=args.path.slice(1);const asset=await exists(path.join(rootDir,'public',rel))?path.join(rootDir,'public',rel):path.join(rootDir,rel);return build.resolve(asset,{kind:args.kind,resolveDir:base});});
   build.onLoad({filter:/\.[jt]sx?$/},async args=>{
    if(!args.path.startsWith(snap))return;
    let text=await fs.readFile(args.path,'utf8');
    // Next layouts retain providers and global chrome without nesting HTML documents.
    if(/(?:^|[\\/])layout\.[jt]sx?$/.test(args.path))text=text.replace(/<html\b/g,'<div data-original-html=""').replace(/<\/html>/g,'</div>').replace(/<body\b/g,'<div data-original-body=""').replace(/<\/body>/g,'</div>').replace(/<head\b/g,'<div hidden').replace(/<\/head>/g,'</div>');
    const hasGlob=text.includes('import.meta.glob');
    if(hasGlob)text=text.replace(/import\.meta\.glob\(\s*(['"])(.*?)\1\s*,\s*\{[\s\S]*?\}\s*,?\s*\)/g,(call,quote,pattern)=>{const matches=require('node:fs').globSync(pattern.replace(/^\//,''),{cwd:snap});const values={};for(const file of matches){const rel=file.replaceAll('\\','/');values['/'+rel]=rel.endsWith('.json')?JSON.parse(require('node:fs').readFileSync(path.join(snap,file),'utf8')):url+rel;}return JSON.stringify(values);});
    if(!hasGlob)text=text.replace(/(["'`])\/(?!\/)(?=[A-Za-z_])/g,`$1${url}`);
    text=text.replace(/import\.meta\.env\.(\w+)/g,(m,n)=>n==='DEV'?'false':n==='PROD'?'true':n==='BASE_URL'?JSON.stringify(url):'undefined');
    return {contents:text,loader:/\.[jt]sx$/.test(args.path)?(args.path.endsWith('tsx')?'tsx':'jsx'):args.path.endsWith('.ts')?'ts':'jsx',resolveDir:path.dirname(args.path)};
   });
   build.onLoad({filter:/\.css$/},async args=>{
    if(args.path.endsWith('.module.css'))return;
    let css=await fs.readFile(args.path,'utf8');
    if(/@import\s+["']tailwindcss["']|@tailwind\b/.test(css)){
     try {if(/@tailwind\b/.test(css)){
       const configFile=['tailwind.config.js','tailwind.config.ts','tailwind.config.mjs'].map(f=>path.join(snap,f)).find(f=>require('node:fs').existsSync(f));
       let config={};if(configFile){let mod=await esbuild.build({entryPoints:[configFile],bundle:true,platform:'node',format:'cjs',write:false,nodePaths:[modules],logLevel:'silent'});const configOut=path.join(target,'tw-config.cjs');await fs.writeFile(configOut,mod.outputFiles[0].text);config=require(configOut);config=config.default||config;}
       css=(await postcss([tailwind3({...config,content:[path.join(snap,'**/*.{js,jsx,ts,tsx,html}')],corePlugins:{...config.corePlugins,preflight:true}})]).process(css,{from:args.path})).css;
     }else css=(await postcss([tailwind4({base:snap,optimize:false})]).process(css,{from:args.path})).css;
     }catch(e){result.issues.push('Tailwind: '+e.message);}
    }
    css=css.replace(/url\(\s*(["']?)\/(?!\/)/g,`url($1${url}`);
    return {contents:css,loader:'css',resolveDir:path.dirname(args.path)};
   });
 }};
 const existsSrc=await exists(path.join(snap,'src'));
const opts={bundle:true,format:'esm',platform:'browser',target:'es2022',jsx:'automatic',nodePaths:[modules],plugins:[plugin],loader:extensionLoaders,define:{'process.env.NODE_ENV':'"production"','process.env':'{}','global':'globalThis'},logLevel:'silent',assetNames:'assets/[name]-[hash]',publicPath:url+'_build/',sourcemap:true,legalComments:'linked'};
 try{
 if(p.entry==='src/index.html'){
  const {buildTemplateProject}=await import('./template-build.mjs');const built=await buildTemplateProject({sourceRoot:src,snapshotRoot:snap,target,url});result.adapter='Original template frontend pipeline';result.routes.push({source:p.entry,path:'',url:built.route});result.templateBuild=built;result.status='built';results.push(result);console.log(`${id}: built (original template assembly)`);await fs.writeFile(path.join(base,'research/build-results.json'),JSON.stringify(results,null,2));continue;
 }
 if(/(?:app\/page\.[jt]sx?|src\/main\.[jt]sx?)$/.test(p.entry)){
   const isNext=p.entry.includes('/page.');const layouts=['app/layout.tsx','src/app/layout.tsx','src/app/layout.js','app/layout.jsx','src/app/layout.jsx'].filter(f=>p.files.includes(f));
   const pages=isNext?p.files.filter(f=>/(?:^|\/)page\.[jt]sx?$/.test(f)&&!f.includes('api/')):[p.entry];
   for(const page of pages){const route=isNext?page.replace(/^(?:src\/)?app\//,'').replace(/page\.[jt]sx?$/,'').replace(/\([^/]+\)\//g,''):'';if(route.includes('[')){result.issues.push('Dynamic route requires parameters: '+page);continue;}
    const bundleName=(route||'index').replaceAll('/','-');const outfile=path.join(target,bundleName+'.js');
    let contents=isNext?`import React from 'react';import {createRoot} from 'react-dom/client';import Page from ${JSON.stringify(path.join(snap,page))};`+ (layouts.length?`import Layout from ${JSON.stringify(path.join(snap,layouts[0]))};`:'')+`import gsap from 'gsap';window.__atlasGSAP=gsap;const app=React.createElement(Page);createRoot(document.getElementById('root')).render(${layouts.length?'React.createElement(Layout,null,app)':'app'});`:`import ${JSON.stringify(path.join(snap,page))};import gsap from 'gsap';window.__atlasGSAP=gsap;`;
    await esbuild.build({...opts,stdin:{contents,loader:'jsx',resolveDir:base},outfile});
    const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="${url}${route}"><title>${id} · source preview</title><script src="/preview-runtime.js"></script>${await exists(outfile.replace('.js','.css'))?`<link rel="stylesheet" href="${url}_build/${bundleName}.css">`:''}</head><body><div id="root"></div><script type="module" src="${url}_build/${bundleName}.js"></script></body></html>`;
    const routeDir=path.join(target,'routes',route);await fs.mkdir(routeDir,{recursive:true});await fs.writeFile(path.join(routeDir,'index.html'),html);result.routes.push({source:page,path:route,url:url+route});
   }
   result.issues.push('Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.');
 } else {
   let html=await fs.readFile(path.join(snap,p.entry),'utf8');
   if(p.entry==='src/index.html'&&/<(?:include|extends)\b|{%|{{/.test(html))throw Error('Template entry requires the original Animstart posthtml/Nunjucks/PHP build pipeline; template fragments are retained but not substituted.');
   const htmlFiles=p.files.filter(f=>f.endsWith('.html')&&(p.entry.startsWith('dist/')?f.startsWith('dist/'):!f.includes('/components/')));
   for(const file of htmlFiles){let html=await fs.readFile(path.join(snap,file),'utf8');const fileRoot=path.dirname(path.join(snap,file));const rel=path.relative(rootDir,path.join(snap,file)).replaceAll('\\','/');if(rel.startsWith('..'))continue;
    const scriptRegex=/<script\b([^>]*?)type=["']module["']([^>]*?)>([\s\S]*?)<\/script>/g;let match;let replacements=[];let count=0;
    while((match=scriptRegex.exec(html))){const attrs=match[1]+match[2],scriptSrc=attrs.match(/src=["']([^"']+)["']/)?.[1];if(scriptSrc&&/^https?:/.test(scriptSrc))continue;
     const filename='module-'+rel.replaceAll('/','-')+'-'+count+++'.js';const outfile=path.join(target,filename);
     if(scriptSrc)await esbuild.build({...opts,entryPoints:[path.join(scriptSrc.startsWith('/')?rootDir:fileRoot,scriptSrc.replace(/^\//,''))],outfile});else if(match[3].trim())await esbuild.build({...opts,stdin:{contents:match[3],loader:'js',resolveDir:fileRoot},outfile});else continue;
     replacements.push([match[0],`<script type="module" src="${url}_build/${filename}"></script>${await exists(outfile.replace('.js','.css'))?`<link rel="stylesheet" href="${url}_build/${filename.replace('.js','.css')}">`:''}`]);
    }
    for(const [a,b]of replacements)html=html.replace(a,b);
    html=html.replace(/((?:src|href|poster)=['"])\/(?!\/|p\/)/g,`$1${url}`);
    html=html.replace(/<head([^>]*)>/i,`<head$1><base href="${url}${rel.includes('/')?rel.slice(0,rel.lastIndexOf('/')+1):''}"><script src="/preview-runtime.js"></script>`);
    const htmlPath=path.join(target,'routes',rel);await fs.mkdir(path.dirname(htmlPath),{recursive:true});await fs.writeFile(htmlPath,html);result.routes.push({source:file,path:rel,url:url+(file===p.entry?'':rel)});
   }
   if(p.entry!=='index.html')await fs.copyFile(path.join(target,'routes',path.relative(rootDir,path.join(snap,p.entry))),path.join(target,'routes/index.html'));
 }
 result.status='built';
 }catch(e){result.status='blocked';result.issues.push(e.errors?.map(e=>e.text+' '+(e.location?.file||'')).join('\n')||e.message);}
 results.push(result);console.log(`${id}: ${result.status}${result.status==='blocked'?' — '+result.issues.at(-1):''}`);
 await fs.writeFile(path.join(base,'research/build-results.json'),JSON.stringify(results,null,2));
}
console.log(JSON.stringify({built:results.filter(p=>p.status==='built').length,blocked:results.filter(p=>p.status==='blocked').length}));
if(!selected||selected==='stepai-main'){const {buildStepsVideoPreview}=await import('./alternate-steps-preview.mjs');const route=await buildStepsVideoPreview();const p=results.find(p=>p.project==='stepai-main');if(p&&!p.routes.some(r=>r.url===route.url))p.routes.push({source:'dist/live/video.js',path:'video-preview.html',url:route.url});await fs.writeFile(path.join(base,'research/build-results.json'),JSON.stringify(results,null,2));}
