import fs from 'node:fs';
const file='animation-library/research/audit-a.json',a=JSON.parse(fs.readFileSync(file));
const missingAssets=JSON.parse(fs.readFileSync('durga-main/components/assets.json','utf8'));
const variants=Object.values(missingAssets).flatMap(x=>x.variants||[]).map(x=>x.src);
const figures=['durga-face','festival-night','garba-left','garba-right','bridal-monochrome','woman-vermilion','woman-ivory','durga-mata','editorial-bride'].map(x=>'/assets/generated/'+x+'.webp');
const saree=['gold','red','tissue'].map(x=>'/assets/saree/'+x+'.webp');
const blockedFiles=new Set(['components/Motion.tsx','components/OpeningRite.tsx','components/SilkVeil.tsx','components/Experience.tsx']);
for(const e of a.effects){if(!e.recordRole){e.isAnimation=true;e.recordRole='sequence-or-component';}
if(e.project==='durga-main'&&blockedFiles.has(e.file)){
e.blockers.push('Original project has no public/assets directory. Missing original imagery prevents visually faithful reproduction of the image-dependent portions of this sequence.');
if(e.file==='components/SilkVeil.tsx')e.blockers.push('Missing saree textures: '+saree.join(', '));
if(e.file==='components/OpeningRite.tsx')e.blockers.push('Missing generated Durga portrait: /assets/generated/durga-face.webp');}
if(e.project==='cinematic-portofilo-main'&&/src\/(?:scene2\/(?:cards|particles|ribbon|timeline2|universe)|gl\/shaders2)\.js/.test(e.file)){e.activation='dormant-source';e.blockers.push('Procedural scene2 is retained but parked; active src/scene2/boot2.js plays supplied film. A separate original-engine adapter is needed to preview this dormant implementation.');}
if(e.project==='AVENGERS-DOOMSDAY--main'&&e.file==='lib/textParticles.ts'){e.activation='utility-without-active-consumer';e.isAnimation=false;e.recordRole='static-visual-technique';e.category='Static visual techniques';e.blockers.push('Text rasterization utility exists, but source audit found no active renderer consuming it; do not claim particle assembly/shatter is a functioning original effect.');}}
const pr=a.projects.find(p=>p.project==='durga-main');pr.limitations.push('public contains only credits.html. Missing public/assets tree blocks all photo/figure/silk-dependent faithful previews.');pr.missingAssetReferences=[...new Set([...variants,...figures,...saree])];
a.coverage.recordTypes=a.effects.reduce((o,e)=>(o[e.recordRole]=(o[e.recordRole]||0)+1,o),{});
a.coverage.limitations.push('durga-main has no public/assets directory; image-dependent records carry explicit blockers. Complete source is accessible but required original media is not.');
fs.writeFileSync(file,JSON.stringify(a,null,2));
console.log(JSON.stringify({total:a.effects.length,roles:a.coverage.recordTypes,durgaMissing:pr.missingAssetReferences.length,blocked:a.effects.filter(e=>e.blockers.length).length}));
