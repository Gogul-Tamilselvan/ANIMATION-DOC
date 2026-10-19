import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import posthtml from 'posthtml';
import expressions from 'posthtml-expressions';
import * as sass from 'sass';
import * as esbuild from 'esbuild';
const base=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const exists=async p=>!!await fs.stat(p).catch(()=>null);
const walk=async dir=>{let out=[];for(const e of await fs.readdir(dir,{withFileTypes:true})){if(e.name==='wordpress'||e.name.startsWith('_'))continue;const p=path.join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p);}return out;};
/** Faithful front-end subset of template_modules: template blocks, local includes,
 * expressions, local JSON fetch, exact data-anim module injection, Sass and assets.
 * No original files or template developer/editor generation are changed. */
export async function buildTemplateProject({sourceRoot,snapshotRoot=sourceRoot,target,url,component=null}){
 const config=(await import(pathToFileURL(path.join(sourceRoot,'template.config.js')).href)).default;
 const src=path.join(snapshotRoot,'src'),modules=path.join(base,'node_modules');
 const aliasEntries=Object.entries(config.aliases).sort((a,b)=>b[0].length-a[0].length);
 const resolveAlias=value=>{for(const [key,rel]of aliasEntries)if(value.startsWith(key))return path.join(snapshotRoot,rel,value.slice(key.length));return value.startsWith('/')?path.join(src,value.slice(1)):path.resolve(src,value);};
 const runtimePath=value=>{for(const [key,rel]of aliasEntries)if(value.startsWith(key))return url+rel.replace(/^src\//,'')+value.slice(key.length);return value.startsWith('/')&&!value.startsWith('//')?url+value.slice(1):value;};
 const visited=new Set();
 const processSource=async(raw,locals={},blocks={})=>{
  let tree=(await posthtml().process(raw)).tree;
  // Resolve local JSON fetch before expressions so response-bound each loops see data.
  const fetchNodes=async nodes=>{for(const n of nodes){if(typeof n!=='object')continue;if(['fetch','remote'].includes(n.tag)&&n.attrs?.url){if(/^https?:/.test(n.attrs.url))throw Error('Remote template fetch requires explicit external-data handling: '+n.attrs.url);const response=JSON.parse(await fs.readFile(resolveAlias(n.attrs.url),'utf8'));const inner=posthtml().process(n.content||[],{sync:true,skipParse:true}).html;n.tag=false;n.content=[await processSource(inner,{...locals,response},blocks)];}else if(n.content)await fetchNodes(n.content);}};
  await fetchNodes(tree);
  tree=(await posthtml([expressions({locals,delimiters:['[[',']]'],strictMode:true})]).process(tree,{skipParse:true})).tree;
  const nodes=async list=>{let result=[];for(const n of list){if(typeof n!=='object'){result.push(n);continue;}if(n.tag==='template'&&n.attrs?.src){const nextLocals={...locals,...JSON.parse(n.attrs.locals||'{}')},nextBlocks={};for(const child of n.content||[])if(child?.tag==='block'&&child.attrs?.name)nextBlocks[child.attrs.name]={type:child.attrs.type||'replace',content:child.content||[]};result.push(await renderFile(resolveAlias(n.attrs.src),nextLocals,nextBlocks));continue;}if(n.tag==='include'&&n.attrs?.src){const nextLocals={...locals,...JSON.parse(n.attrs.locals||'{}')};result.push(await renderFile(resolveAlias(n.attrs.src),nextLocals,blocks));continue;}if(n.tag==='block'){const b=blocks[n.attrs?.name];let contents=n.content||[];if(b)contents=b.type==='prepend'?[...b.content,...contents]:b.type==='append'?[...contents,...b.content]:b.content;result.push(...await nodes(contents));continue;}if(n.content)n.content=await nodes(n.content);if(n.attrs)for(const k of ['src','href','poster','url'])if(n.attrs[k])n.attrs[k]=runtimePath(n.attrs[k]);result.push(n);}return result;};
  return posthtml().process(await nodes(tree),{sync:true,skipParse:true}).html;
 };
 const renderFile=async(file,locals,blocks)=>{visited.add(file);let raw=await fs.readFile(file,'utf8');if(file.endsWith(path.join('head','head.html')))raw=raw.replace(/<head>/i,`<head><link rel="stylesheet" href="@styles/libs/${config.styles.tailwindcss?'tailwind.css':'reset.css'}">`);return processSource(raw,locals,blocks);};
 let html;if(component){const f=resolveAlias(component);html=await processSource(`<!doctype html><html lang="en"><include src="@components/layout/head/head.html" locals='{"title":"Original component preview","preloader":{"enable":"false","once":"false"},"keywords":"","description":"Original source component"}'></include><body><div class="wrapper">${await renderFile(f,{active:'Home',once:'false'},{})}</div><script type="module" src="@js/app.js"></script></body></html>`);}else html=await renderFile(path.join(src,'index.html'),{},{});
 // Reproduce original scripts.js basename + data-anim matching, including plugins.
 const files=await walk(path.join(src,'components'));const injected=[];for(const file of files.filter(f=>f.endsWith('.js')&&!f.includes(path.sep+'plugins'+path.sep))){const name=path.basename(file,'.js');if(new RegExp('\\bdata-anim-'+name+'\\b').test(html)){injected.push(file);for(const plugin of files.filter(f=>f.includes(path.sep+name+path.sep+'plugins'+path.sep)&&f.endsWith('.js'))){if(new RegExp('\\bdata-anim-'+name+'-'+path.basename(plugin,'.js')+'\\b').test(html))injected.push(plugin);}}}
 const scripts=[...html.matchAll(/<script\b[^>]*type=["']module["'][^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/g)].map(m=>m[1]).filter(s=>!/^https?:/.test(s));const css=[...html.matchAll(/<link\b[^>]*href=["']([^"']+\.(?:css|scss))["'][^>]*>/g)].map(m=>m[1]);
 const localFromURL=value=>value.startsWith(url)?path.join(src,value.slice(url.length)):resolveAlias(value);
 const entries=[...new Set([...scripts.map(localFromURL),...css.map(localFromURL),...injected])];await fs.mkdir(target,{recursive:true});
 const prelude='@use "sass:math";\n@use "@styles/includes/index.scss" as *;\n';
 const plugin={name:'faithful-template-assets',setup(build){build.onResolve({filter:/^@(components|js|styles|fonts|img|video|files|pug)(?:\/|$)/},args=>({path:resolveAlias(args.path.replace(/\?url$/,''))}));build.onResolve({filter:/\?url$/},args=>({path:path.resolve(args.resolveDir,args.path.slice(0,-4))}));build.onLoad({filter:/\.scss$/},async args=>{const result=await sass.compileStringAsync(prelude+await fs.readFile(args.path,'utf8'),{url:pathToFileURL(args.path),importers:[{findFileUrl(value){if(value.startsWith('@'))return pathToFileURL(resolveAlias(value));return null;}}],quietDeps:true,logger:sass.Logger.silent});return{contents:result.css,loader:'css',resolveDir:path.dirname(args.path)};});}};
 const filename=component?'component-'+path.basename(component,'.html'):'template';
 await esbuild.build({stdin:{contents:entries.map(e=>`import ${JSON.stringify(e)};`).join('\n')+`\nimport gsap from 'gsap';window.__atlasGSAP=gsap;`,resolveDir:base,loader:'js'},bundle:true,format:'esm',platform:'browser',target:'es2022',nodePaths:[modules],plugins:[plugin],loader:{'.glb':'file','.png':'file','.jpg':'file','.jpeg':'file','.webp':'file','.avif':'file','.svg':'file','.ico':'file','.woff':'file','.woff2':'file','.ttf':'file','.otf':'file','.mp4':'file'},define:{animLogging:'false',animLang:'{}',aliases:JSON.stringify(Object.fromEntries(aliasEntries)), 'process.env.NODE_ENV':'"production"'},outfile:path.join(target,filename+'.js'),assetNames:'assets/[name]-[hash]',publicPath:url+'_build/',logLevel:'silent',sourcemap:true,legalComments:'linked'});
 html=html.replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/g,'').replace(/<link\b[^>]*href=["'][^"']+\.(?:css|scss)["'][^>]*>/g,'');html=html.replace(/<head([^>]*)>/i,`<head$1><base href="${url}"><script src="/preview-runtime.js"></script><link rel="stylesheet" href="${url}_build/${filename}.css">`);html=html.replace('</body>',`<script type="module" src="${url}_build/${filename}.js"></script></body>`);
 if(/<(?:template|include|block|each|fetch)\b|\[\[/.test(html))throw Error('Unresolved template syntax remains');const routes=path.join(target,'routes');await fs.mkdir(routes,{recursive:true});const route=component?filename+'.html':'index.html';await fs.writeFile(path.join(routes,route),html);
 return{status:'built',html:path.join(routes,route),entries:entries.map(x=>path.relative(snapshotRoot,x).replaceAll('\\','/')),sourceFiles:[...visited].map(x=>path.relative(snapshotRoot,x).replaceAll('\\','/')),route:url+(component?route:''),styles:filename+'.css',script:filename+'.js'};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const project=process.argv[2];if(!project)throw Error('Pass project folder name');const root=path.dirname(base);const result=await buildTemplateProject({sourceRoot:path.join(root,project),snapshotRoot:path.join(base,'source-references',project),target:path.join(base,'public/projects',project),url:'/p/'+encodeURIComponent(project)+'/',component:process.argv[3]||null});console.log(JSON.stringify(result,null,2));}

