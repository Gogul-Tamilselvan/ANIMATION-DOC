import fs from 'node:fs/promises';
import path from 'node:path';
import * as esbuild from 'esbuild';
const base=path.resolve(import.meta.dirname,'..'),modules=path.join(base,'node_modules');
export async function buildDynamicRoutePreviews(){
 const project='-Gireesh-Portfolio-master',snap=path.join(base,'source-references',project),target=path.join(base,'public/projects',project),url='/p/'+project+'/';
 const source=await fs.readFile(path.join(snap,'content/projects.ts'),'utf8');
 const slugs=[...source.matchAll(/\bslug:\s*"([^"]+)"/g)].map(m=>m[1]);
 const plugin={name:'original-case-browser-adapter',setup(build){
  build.onResolve({filter:/^next\//},a=>({path:a.path,namespace:'next-case'}));
  build.onLoad({filter:/.*/,namespace:'next-case'},a=>{
   if(a.path==='next/link')return{contents:`import React from 'react';export default function Link({href,children,prefetch,replace,scroll,legacyBehavior,...p}){return React.createElement('a',{...p,href:typeof href==='object'?href.pathname:href},children)}`,loader:'jsx',resolveDir:base};
   if(a.path==='next/font/google')return{contents:`const font=()=>({className:'',variable:'',style:{fontFamily:'sans-serif'}});export const Inter=font,Instrument_Serif=font,Caveat=font;`,loader:'js'};
   return{contents:`export function usePathname(){return location.pathname}export function notFound(){throw Error('Unknown original case slug')}`,loader:'js'};
  });
  build.onResolve({filter:/^@\//},a=>build.resolve(path.join(snap,a.path.slice(2)),{kind:a.kind,resolveDir:base}));
  build.onLoad({filter:/\.[jt]sx?$/},async a=>{
   if(!a.path.startsWith(snap))return;
   let text=await fs.readFile(a.path,'utf8');
   if(/[\\/]layout\.[jt]sx?$/.test(a.path))text=text.replace(/<html\b/g,'<div data-original-html=""').replace(/<\/html>/g,'</div>').replace(/<body\b/g,'<div data-original-body=""').replace(/<\/body>/g,'</div>');
   text=text.replace(/(["'`])\/(?!\/)(?=[A-Za-z_])/g,`$1${url}`);
   return{contents:text,loader:a.path.endsWith('.tsx')?'tsx':a.path.endsWith('.ts')?'ts':'jsx',resolveDir:path.dirname(a.path)};
  });
 }};
 await fs.mkdir(target,{recursive:true});
 const contents=`import React from 'react';import {createRoot} from 'react-dom/client';import CaseView from ${JSON.stringify(path.join(snap,'app/work/[slug]/CaseView.tsx'))};import Layout from ${JSON.stringify(path.join(snap,'app/layout.tsx'))};import {PROJECTS} from ${JSON.stringify(path.join(snap,'content/projects.ts'))};import gsap from 'gsap';window.__atlasGSAP=gsap;const slug=decodeURIComponent(location.pathname.replace(/\\/$/,'').split('/').pop());if(!PROJECTS.some(p=>p.slug===slug))throw Error('Unknown original case slug: '+slug);createRoot(document.getElementById('root')).render(React.createElement(Layout,null,React.createElement(CaseView,{slug})));`;
 await esbuild.build({stdin:{contents,loader:'jsx',resolveDir:base},outfile:path.join(target,'dynamic-case.js'),bundle:true,format:'esm',platform:'browser',target:'es2022',jsx:'automatic',nodePaths:[modules],plugins:[plugin],define:{'process.env.NODE_ENV':'"production"','process.env':'{}','global':'globalThis'},sourcemap:true,legalComments:'linked',logLevel:'silent'});
 const routes=[];
 for(const slug of slugs){const route='work/'+slug+'/',folder=path.join(target,'routes',route);await fs.mkdir(folder,{recursive:true});await fs.writeFile(path.join(folder,'index.html'),`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${slug} · original case study</title><base href="${url}${route}"><script src="/preview-runtime.js"></script><link rel="stylesheet" href="${url}_build/dynamic-case.css"></head><body><div id="root"></div><script type="module" src="${url}_build/dynamic-case.js"></script></body></html>`);routes.push({source:'app/work/[slug]/page.tsx',clientSource:'app/work/[slug]/CaseView.tsx',path:route,url:url+route,params:{slug}});}
 const result={project,sourceRoute:'app/work/[slug]/page.tsx',slugs,routes,status:'compiled-not-browser-verified',implementation:'Original server page only awaits params, checks PROJECTS and renders CaseView. Adapter performs the same lookup and renders exact CaseView with slug under original Layout (LanguageProvider + SmoothScroll).',requiredProps:{CaseView:{slug:'one of PROJECTS[*].slug'},CaseStudy:{params:'Promise.resolve({slug}) (server signature only)'}},limitations:['Original metadata generation remains server-only.','next/font uses same fallback adapter as primary previews.','All 14 routes share original behavior but differ in real project cover/content.','Does not edit central build-results.json; caller should append routes to project build result.']};
 await fs.writeFile(path.join(base,'research/dynamic-routes.json'),JSON.stringify(result,null,2));return result;
}
if(process.argv[1]&&path.resolve(process.argv[1])===import.meta.filename)console.log(JSON.stringify(await buildDynamicRoutePreviews()));
