import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
const root=path.resolve(import.meta.dirname,'../..'), out=path.join(root,'animation-library');
const ignore=new Set(['node_modules','.git','.next','.wrangler','.vercel','.openai','.github','coverage']);
const extensions=new Set(['.js','.jsx','.ts','.tsx','.mjs','.cjs','.css','.scss','.sass','.less','.html','.htm','.glsl','.frag','.vert','.wgsl','.svg','.vue','.svelte','.pug','.njk','.php']);
const generated=new Set(['dist','build','out','vendor']);
export async function walk(dir, generatedOK=false){let all=[];for(const f of await fs.readdir(dir,{withFileTypes:true})){if(ignore.has(f.name)||(!generatedOK&&generated.has(f.name)))continue;const p=path.join(dir,f.name);if(f.isDirectory())all.push(...await walk(p,generatedOK));else all.push(p);}return all;}
const rules=[
 ['css-keyframes',/@(?:-webkit-)?keyframes\s+([\w-]+)/g],
 ['css-motion',/(?:^|[;{\s])(?:animation(?:-[\w-]+)?|transition(?:-[\w-]+)?|transform(?:-origin)?|perspective|scroll-behavior|scroll-snap-type|clip-path|mask-image|backdrop-filter|filter)\s*:/g],
 ['state-selector',/[^{}\n]{0,400}(?::hover|:focus(?:-visible|-within)?|:active|\[data-state|\.is-active|\.active|\.open|\.revealed)[^{}\n]{0,400}\{/g],
 ['motion-call',/\b(?:gsap|ScrollTrigger|ScrollSmoother|Flip|anime|TweenMax|TweenLite|TimelineMax|TimelineLite)\s*(?:\.[\w$]+\s*)?\(/g],
 ['motion-component',/<(?:motion|m)\.\w+|\b(?:useSpring|useTransform|useScroll|useMotionValue|useAnimate|useAnimation|useInView|useFrame|useGSAP|useDrag|useGesture)\s*\(/g],
 ['utility-motion',/\b(?:animate-(?:in|out|spin|pulse|bounce|ping|none)|(?:fade|slide|zoom|spin)-(?:in|out)(?:-\d+)?|(?:hover|focus|active|group-hover|peer-checked):(?:scale|rotate|translate|opacity|bg|shadow)[\w-]*|transition-(?:all|colors|opacity|shadow|transform)|duration-\d+|ease-(?:in|out|in-out)|data-\[state=(?:open|closed)\])\b/g],
 ['render-or-observer',/\b(?:requestAnimationFrame|cancelAnimationFrame|IntersectionObserver|ResizeObserver|MutationObserver|setAnimationLoop|animate|setInterval)\s*\(/g],
 ['interaction',/\b(?:addEventListener\s*\(\s*['"](?:scroll|wheel|mouse\w*|pointer\w*|touch\w*|click|key\w*|drag\w*|resize)|on(?:Mouse|Pointer|Touch|Drag|Click|Key|Wheel|Scroll)\w*\s*=)/g],
 ['shader',/\b(?:ShaderMaterial|RawShaderMaterial|WebGLRenderer|WebGPURenderer|vertexShader|fragmentShader|gl_FragColor|void\s+main\s*\(|getContext\s*\(\s*['"](?:webgl2?|2d))/g],
 ['visual-technique',/\b(?:mix-blend-mode|background-blend-mode|stroke-dasharray|stroke-dashoffset|feDisplacementMap|feTurbulence|preserve-3d|animation-timeline|view-timeline|scroll-timeline)\b/g]
];
const projects=[];const files=[];const candidates=[];const assets=[];const hashes={};
for(const d of await fs.readdir(root,{withFileTypes:true})){
 if(!d.isDirectory()||d.name==='animation-library'||d.name.startsWith('.'))continue;
 const dir=path.join(root,d.name);let list=await walk(dir);let source=list.filter(p=>extensions.has(path.extname(p))&&!/\.min\.|(?:^|[\\/])(?:scripts|tools)[\\/]/.test(p));
 const hasPage=source.some(p=>/\.(?:html?|tsx|jsx)$/.test(p)&&!/(?:[\\/]reference[\\/]|[\\/]promo[\\/]|config)/.test(p));
 let fallback=false;if(!hasPage){list=await walk(dir,true);source=list.filter(p=>extensions.has(path.extname(p))&&!/\.min\./.test(p));fallback=true;}
 // Dist-only static projects can include a manifest but no authored application entry.
 let manifest={};try{manifest=JSON.parse(await fs.readFile(path.join(dir,'package.json'),'utf8'));}catch{}
 const project={name:d.name,sourceFiles:source.length,files:[],dependencies:manifest.dependencies||{},scripts:manifest.scripts||{},distributionFallback:fallback,routes:[],licenses:[],entry:null};
 for(const p of list){if(/(?:license|credits|copying)/i.test(path.basename(p)))project.licenses.push(path.relative(dir,p).replaceAll('\\','/'));if(!extensions.has(path.extname(p)))assets.push({project:d.name,file:path.relative(dir,p).replaceAll('\\','/'),bytes:(await fs.stat(p)).size});}
 for(const p of source){const rel=path.relative(dir,p).replaceAll('\\','/');const original=await fs.readFile(p,'utf8');const hash=crypto.createHash('sha256').update(original).digest('hex');hashes[`${d.name}/${rel}`]=hash;const text=original.replace(/data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+/g,'data:embedded-asset');
 const lines=text.split(/\r?\n/);const record={project:d.name,file:rel,lines:lines.length,bytes:Buffer.byteLength(text),sha256:hash,candidates:0};
 if(/(?:^|\/)(?:page\.[jt]sx?|[^/]+\.html?)$/.test(rel)&&!/(?:email|reference|wordpress)/.test(rel))project.routes.push(rel);
 if(path.extname(p)!=='.svg'||/<(?:style|animate|animateTransform|script)\b/.test(text))for(const [kind,regex] of rules){if(kind==='state-selector'&&!/\.(?:css|scss|html?)$/.test(p))continue;regex.lastIndex=0;for(const match of text.matchAll(regex)){const before=text.slice(0,match.index);const line=before.split('\n').length;const id=crypto.createHash('sha1').update(`${d.name}/${rel}:${line}:${kind}:${match.index}`).digest('hex').slice(0,12);candidates.push({id,project:d.name,file:rel,line,kind,match:match[0].trim().slice(0,180),context:lines.slice(Math.max(0,line-3),Math.min(lines.length,line+4)).join('\n').slice(0,2400),status:'requires-semantic-review'});record.candidates++;}}
 files.push(record);project.files.push(rel);
 }
 const choices=['index.html','dist/index.html','invitation.html','src/main.tsx','src/main.jsx','src/main.js','app/page.tsx','src/app/page.tsx','src/app/page.jsx','app/page.jsx','src/app/page.js','src/index.html'];project.entry=choices.find(x=>project.files.includes(x))||project.routes[0]||null;
 projects.push(project);console.log(`${d.name}: ${source.length} files, ${candidates.filter(c=>c.project===d.name).length} motion candidates`);
}
await fs.mkdir(path.join(out,'research'),{recursive:true});
await fs.writeFile(path.join(out,'research/scan.json'),JSON.stringify({created:new Date().toISOString(),projects,files,candidates,assets,hashes},null,2));
await fs.writeFile(path.join(out,'research/candidates.json'),JSON.stringify(candidates,null,2));
console.log(JSON.stringify({projects:projects.length,files:files.length,lines:files.reduce((n,f)=>n+f.lines,0),candidates:candidates.length,projectsWithoutEntry:projects.filter(p=>!p.entry).map(p=>p.name)},null,2));
