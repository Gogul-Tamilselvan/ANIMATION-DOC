import http from 'node:http';import fs from 'node:fs/promises';import {createReadStream} from 'node:fs';import path from 'node:path';
const base=path.resolve(import.meta.dirname,'..'),pub=path.join(base,'public'),port=Number(process.env.PORT||4173);
const sourceFonts=JSON.parse(await fs.readFile(path.join(base,'research/source-fonts.json'),'utf8').catch(()=>'{}'));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.otf':'font/otf','.mp4':'video/mp4','.webm':'video/webm','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.ogg':'audio/ogg','.md':'text/plain; charset=utf-8'};
const safe=(root,p)=>{const x=path.resolve(root,p);if(x!==root&&!x.startsWith(root+path.sep))throw Error('Outside library');return x};
const fileExists=async p=>(await fs.stat(p).catch(()=>null))?.isFile();
let cachedBuilds=[];async function readBuilds(){try{cachedBuilds=JSON.parse(await fs.readFile(path.join(base,'research/build-results.json'),'utf8'))}catch{}return cachedBuilds}
http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');let name=decodeURIComponent(url.pathname);let file;
 // Some original Vite asset helpers already prepend BASE_URL; retain their paths
 // while accepting a source literal rewritten with that same project prefix.
 name=name.replace(/^\/p\/([^/]+)\/p\/\1\//,'/p/$1/');
 if(name.split('/').some(segment=>segment.startsWith('.')&&segment!=='.web')){res.writeHead(404);res.end('Not found');return;}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 if(name.startsWith('/p/')){const [, ,project,...parts]=name.split('/');const rel=parts.join('/')||'index.html';const results=await readBuilds();const r=results.find(r=>r.project===project);if(!r)throw Error('Unknown project');
   const buildRoot=safe(path.join(pub,'projects'),project),sourceRoot=safe(base,r.resourceRoot);
   if(rel.startsWith('_build/'))file=safe(buildRoot,rel.slice(7));else{const routes=path.join(buildRoot,'routes');let candidates=[safe(routes,rel),safe(routes,path.join(rel,'index.html')),safe(sourceRoot,rel),safe(path.join(sourceRoot,'public'),rel)];for(const p of candidates)if(await fileExists(p)){file=p;break;}}
   if(!file&&r.status==='blocked'){res.writeHead(422,{'Content-Type':'text/html; charset=utf-8'});res.end(`<body style="background:#161819;color:#e5e7e8;font:16px system-ui;padding:50px"><h1>Original preview needs its build pipeline</h1><pre style="white-space:pre-wrap">${r.issues.join('\n').replaceAll('<','&lt;')}</pre></body>`);return;}
 }else if(name.startsWith('/source/'))file=safe(path.join(base,'source-references'),name.slice(8));
 else if(name.startsWith('/source-references/'))file=safe(path.join(base,'source-references'),name.slice(19));
 else if(name.startsWith('/skills/'))file=safe(path.join(base,'skills'),name.slice(8));
 else if(name.startsWith('/documentation/'))file=safe(path.join(base,'documentation'),name.slice(15));
 else if(name.startsWith('/animations/'))file=safe(path.join(base,'animations'),name.slice(12));
 else if(name.startsWith('/components/'))file=safe(path.join(base,'components'),name.slice(12));
 else if(name.startsWith('/scripts/'))file=safe(path.join(base,'scripts'),name.slice(9));
 else if(name==='/research/verification.json')file=path.join(base,'research/verification.json');
 else file=safe(pub,name==='/'?'index.html':name.slice(1));
 if((!file||!await fileExists(file))&&req.headers.referer){const ref=new URL(req.headers.referer);const match=ref.pathname.match(/^\/p\/([^/]+)\//);if(match){const results=await readBuilds();const r=results.find(r=>r.project===decodeURIComponent(match[1]));if(r){const sr=safe(base,r.resourceRoot);for(const candidate of [safe(sr,name.slice(1)),safe(path.join(sr,'public'),name.slice(1))])if(await fileExists(candidate)){file=candidate;break;}}}}
 if(!file||!await fileExists(file)){res.writeHead(404);res.end('Not found');return;}
 const ext=path.extname(file);if(/\.(?:mp4|webm|mp3|ogg|m4a|wav|aac|mov)$/.test(file)){const total=(await fs.stat(file)).size;const m=req.headers.range?.match(/bytes=(\d+)-(\d*)/);let start=0,end=total-1;if(m){start=+m[1];end=Math.min(m[2]?+m[2]:total-1,total-1);if(start>end){res.writeHead(416,{'Content-Range':`bytes */${total}`});res.end();return;}}res.writeHead(m?206:200,{'Content-Type':mime[ext]||({'.m4a':'audio/mp4','.wav':'audio/wav','.aac':'audio/aac','.mov':'video/quicktime'})[ext]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes',...(m?{'Content-Range':`bytes ${start}-${end}/${total}`}:{})});if(req.method==='HEAD'){res.end();return;}const stream=createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);return;}
 let data=await fs.readFile(file);const fonts=name.startsWith('/p/')?sourceFonts.projects?.find(p=>p.project===name.split('/')[2]):null;
 if(fonts&&ext==='.html'){let html=data.toString();if(fonts.remoteStyleSheets?.length)html=html.replace(/<link\b[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css[^"']*["'][^>]*>/g,'');data=Buffer.from(html.replace('</head>',`<link rel="stylesheet" href="${fonts.url}"></head>`).replace(/<body\b/,'<body data-atlas-source-font=""'));}
 if(fonts?.remoteStyleSheets?.length&&ext==='.css')data=Buffer.from(data.toString().replace(/@import\s+(?:url\(\s*)?["']https:\/\/fonts\.googleapis\.com\/css[^"']*["']\s*\)?\s*;/g,''));
 if(name.startsWith('/p/')&&['.js','.css'].includes(ext)&&!name.includes('/_build/')){const prefix=name.split('/').slice(0,3).join('/')+'/';let s=data.toString();s=ext==='.css'?s.replace(/url\(\s*(['"]?)\/(?!\/)/g,`url($1${prefix}`):s.replace(/(["'`])\/(?!\/)(?=(?:assets|images|fonts|videos|media|models|textures|audio)\/)/g,`$1${prefix}`);data=Buffer.from(s);}
 res.setHeader('Content-Type',mime[ext]||'application/octet-stream');res.setHeader('Cache-Control','no-cache');res.setHeader('X-Content-Type-Options','nosniff');
 // Local videos use byte ranges, required for the original scroll-scrub behavior.
 if(req.headers.range&&/\.(?:mp4|webm|mp3|ogg)$/.test(file)){const m=req.headers.range.match(/bytes=(\d+)-(\d*)/);if(m){const start=+m[1],end=Math.min(m[2]?+m[2]:data.length-1,data.length-1);res.writeHead(206,{'Content-Range':`bytes ${start}-${end}/${data.length}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});res.end(data.subarray(start,end+1));return;}}
 res.writeHead(200,{'Content-Length':data.length});res.end(req.method==='HEAD'?undefined:data);
 }catch(e){res.writeHead(400,{'Content-Type':'text/plain'});res.end(e.message)}}).listen(port,'127.0.0.1',()=>console.log(`Motion Atlas: http://127.0.0.1:${port}`));
