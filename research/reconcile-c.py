import json,re,pathlib,collections
R=pathlib.Path('D:/SKILLS/gireesh');P=R/'animation-library/research';a=json.loads((P/'audit-c.json').read_text('utf-8'));s=json.loads((P/'scan.json').read_text('utf-8-sig'));names={p['name'] for p in a['projects']};E=a['effects'];out=[]
original=json.loads((P/'uncovered-c.json').read_text('utf-8'))
texts={};added=[]
def source(p,f):
 k=(p,f)
 if k not in texts:texts[k]=(R/p/f).read_text('utf-8',errors='replace')
 return texts[k]
def add(p,f,needle,name,description,technology,category='Interactive storytelling',selector=None):
 if any(e['project']==p and e['file']==f and e['name']==name for e in E):return
 t=source(p,f);pos=t.find(needle)
 if pos<0:raise ValueError((p,f,needle))
 line=t.count('\n',0,pos)+1;end=min(len(t.splitlines()),line+85)
 e=dict(project=p,file=f,line=line,endLine=end,name=name,description=description,category=category,technology=technology,trigger='Original component state / clock / scroll / pointer as described',breakdown=[description],dependencies=[x for x in technology if x in ['GSAP','ScrollTrigger','Remotion']],blockers=[],relatedFiles=[],code='\n'.join(t.splitlines()[line-1:end]))
 if selector:e['selector']=selector
 E.append(e);added.append(name)
v='stepai-main';f='dist/live/video.js'
for needle,name,desc,sel in [
 ('const CHAPTERS','Nineteen-second responsive channel motion graphic','All WAAPI tracks share19000ms infinite clock and seek/play/pause together. Intro0–2s, five channel chapters and16s closing; wide/tall use separate coordinates, scales and aspect ratios.','#channel-video'),
 ('// Background:','Channel color washes and drifting dot field','Chapter colors and glow interpolate over.7s;16 deterministic background dots drift on timed tracks.','.v-bg'),
 ('const node =','Radial channel node pop and active-channel focus','Five nodes enter from outward radial position/scale.3 at.45+i*.08s to1.1+i*.08; active node scales1.34 while siblings dim.42/scale.9 and glow follows chapter interval.','.v-node'),
 ('const wire =','SVG connection draw and hot-path handoff','Wires draw strokeDashoffset1→0 at.65+i*.07 to1.4+i*.07; active wire traverses1→0→-1 with end19s wipe.','.v-wire'),
 ('function packet','Bidirectional quadratic SVG message packets','Packet samples quadratic Bezier in10 steps over.45s and fades.06s later; node sends trigger hub pulses.','.v-packets'),
 ('const hubFrames','Central hub elastic beat and ripple rings','Hub pops scale0→1 by.75s; message pulses scale1.13 or1.22 closing; ripple rings scale2.2 or3.2 and fade over.7s with.12s ring staggering.','.v-hub'),
 ('const L2 =','Channel cluster closing relocation and masked headline','At16–16.7s cluster moves to responsive final location and scale; fades18.6–19.0. Final words reveal at16.6+i*.07 from110% and exit-110%.','.v-cluster'),
 ("show($('.v-cap-chip'",'Channel caption chips and rotating word masks','Chapter chip pops fromy.8em scale.9 over.4s; caption words enter y110% rotate4deg with.06s stagger/.55s duration and leave-110%.','.v-cap'),
 ('show(panel','Perspective conversation chapter panels','Panels enter x6em rotateY-16deg scale.9 over.55s and exit x-5em rotateY10deg scale.92 over.35s; bubbles/typing/results carry individual data-at timing.','.v-panel'),
 ("const k = Number(bar.dataset.bar)",'Phone conversation waveform bars','Each bar scaleY follows.11s sampled absolute sine with per-bar phase and amplitude; each channel ends atscaleY.2.','.v-bars'),
 ('function onScroll','Channel stage scroll approach zoom','Frame scales.6→1 according to distance from viewport focus; borderRadius28/scale remains visually stable and focus gates autoplay/pause.','#vid-frame')]:
 add(v,f,needle,name,desc,['JavaScript','SVG','Web Animations API'],selector=sel)
add(v,'dist/live/workflow.js','// ---------- Drag to rearrange','Workflow node drag and wire rerouting','Fine-pointer drag begins after5px threshold, clamps node center inside canvas by half dimensions, updates percentage--x/--y and redraws SVG; click tests flow, reset restores home coordinates.',['JavaScript','SVG'],'Drag interactions','.workflow')
add(v,'dist/app.js',"$('#industry-next')",'Industry carousel next previous navigation','Buttons scroll rail by measured card width plus gap; scroll handler updates disabled boundary states and card selection opens scenario.',['JavaScript','CSS'],'Horizontal scrolling','#industry-rail')
v='vara-studio-main';f='promo/src/lib/fx.tsx'
for needle,name,desc in [('export const rgbSplit','Promo RGB text channel split','Text shadows offset red and cyan channels by amount pixels, bypassing amounts below.2.'),('export const Shake','Promo kick and impact camera shake','Frame hash drives deterministic x/y/rotation shake with7*kick+26*impact+14*build amplitude; kick/impact zoom adds.012/.05.'),('export const Flash','Promo musical white hit flash','Screen-blended white fill uses maximum of7-frame impact pulse and scaled3-frame soft beat pulses.'),('export const Grain','Promo deterministic animated grain','Noise image background position changes by frame hash across512px at.09 opacity overlay blend.'),('export const Hud','Promo live timecode and progress HUD','Scene label selects frame intervals; timecode uses30fps frame clock, opacity appears4–14f and bottom bar fillsf/899.'),('export const Cursor','Promo keyframed elastic cursor and click ripple','Cursor interpolates keys with quadratic in/out; velocity stretches ring capped.5, click pulse shrinks35%, ripple expands and fades14frames.'),('export const Confetti','Promo seeded ballistic confetti and rain','120 default particles use seeded origin/velocity/spin, exponential1.4 drag and520*t² gravity; hearts/stars/sequins/strips flip scaleYcos and holographic gradients.'),('export const Tape','Promo diagonal kinetic text tape','Tape enters±2600px over12frames cubic-out while inner text scrolls modulo1400 at configurable per-frame speed and angle.')]:
 add(v,f,needle,name,desc,['React','Remotion'],'Video composition')
add(v,'promo/src/lib/Drape.tsx','const wave','Frame-driven denim drape and moving cloth light','Three weighted sine waves deform waistband/raw hem via8px strip sampling. Pleat gradients and soft-light washes/screen diagonal glint update deterministically each frame.',['React','Remotion','Canvas 2D'],'Canvas effects')
for v in ['velora-main','velora-code-main']:
 add(v,'app/page.tsx','".world-image img"','World landscape vertical parallax','World photo yPercent-10→10 with scale1.15, scrub1 from top-bottom to bottom-top.',['React','GSAP','ScrollTrigger'],'Parallax and depth','.world-image img')
 add(v,'app/page.tsx','".closing-image"','Closing perfume landscape zoom settle','Closing image scale1.2→1 with scrub1 across top-bottom to bottom-bottom.',['React','GSAP','ScrollTrigger'],'Parallax and depth','.closing-image')
add('velora-code-main','app/page.tsx','".world-image",','World landscape aperture expansion','Scroll scrub1 expands clip inset18% 12% round12px to full rectangular image from top85% to top15%.',['React','GSAP','ScrollTrigger'],'Image reveals','.world-image')
add('siaara-main','js/search.js','export function initSearch','Fullscreen product-search overlay choreography','Open removes visibility guard and adds is-open/menu-open. Input focuses140ms later; close removes classes and delays visibilityhidden500ms to allow CSS exit. Escape and close controls share lifecycle.',['JavaScript','CSS'],'Navigation','#searchOverlay')
add('Telangana-tech-main','dist/app.js',"const revealObserver",'TGTS one-time viewport reveal','IntersectionObserver threshold.08 adds visible and unobserves; device/user motion preferences gate initial hidden state.',['JavaScript','CSS'],'Scroll reveals','.reveal')

add('siaara-main','js/main.js','function scrollToTarget','Section anchor scroll and history choreography','Navigation moves with Lenis duration1.5s; fallback native smooth scrolling and1700ms stalled-scroll recovery. Back/forward restore section and intro completion gates initial hash jump.',['JavaScript','Lenis'],'Smooth scrolling')
add('siaara-main','js/main.js','function openMenu','Mobile menu scroll locking and delayed exit','Open adds CSS is-open/menu-open, stops Lenis and exposes menu; close restarts Lenis after intro and waits500ms before hiding visibility. Escape and links dismiss.',['JavaScript','CSS'],'Navigation','#mobileMenu')
add('siaara-main','js/main.js','function initHeaderState','Scroll threshold header tone change','past-hero toggles after scroll exceeds.82 viewport height; scroll listener and600ms fallback maintain header visual state.',['JavaScript','CSS'],'Navigation')
add('thenga-main','components/ui/dialog.tsx','function DialogOverlay','Coconut product dialog backdrop fade','Actually imported Radix dialog overlay fades black50% backdrop in/out by state classes.',['React','Radix UI','CSS'],'Layout transitions','[data-slot=dialog-overlay]')
add('thenga-main','components/ui/dialog.tsx','function DialogContent','Coconut product dialog scale fade and close affordance','Product modal uses200ms zoom95% plus opacity entrance/exit via Radix state classes; close control opacity.7 to1 hover transition and focus ring.',['React','Radix UI','CSS'],'Layout transitions','[data-slot=dialog-content]')
for project in a['projects']:
 if project['name']=='thenga-main':
  project['filesInspected']=sorted(set(project['filesInspected']+['components/ui/dialog.tsx']))
  project['limitations']=[x.replace('Stock components/ui scaffold excluded from authored animation inventory.','Unused stock components/ui scaffold excluded; the imported product dialog is inspected and inventoried.') for x in project['limitations']]
def ref(e):return dict(project=e['project'],file=e['file'],line=e['line'],name=e['name'])
for c in original:
 p,f,l=c['project'],c['file'],c['line'];t=source(p,f);lines=t.splitlines();ln=lines[l-1] if l<=len(lines) else '';related=[e for e in E if e['project']==p and e['file']==f]
 d=dict(id=c['id'],project=p,file=f,line=l)
 hit=next((e for e in related if e['line']<=l<=e['endLine']),None)
 if hit:d.update(disposition='covered-by-related-entry',effect=ref(hit),reason='Signal belongs to the recorded scene/component source span.');out.append(d);continue
 if f=='src/components/sections/CTA.tsx':
  e=next(e for e in E if e['project']==p and 'SmoothScrollProvider' in e['file']);d.update(disposition='covered-by-related-entry',effect=ref(e),reason='CTA buttons invoke shared Lenis scrollTo(0) or scrollTo gallery with -80px offset; ambient aurora is inventoried in Tailwind configuration.');out.append(d);continue
 if f.startswith('components/ui/'):
  d.update(disposition='nonvisual-tooling',reason='Unimported stock shadcn scaffold. Project page and authored components do not use this optional UI component; implementation lives in bundled toolkit rather than authored site motion.');out.append(d);continue
 if f.startswith('reference/'):
  d.update(disposition='nonvisual-tooling',reason='Archived standalone reference bundles generated framework/vendor code and embedded assets; active authored dist source is available and audited. This is preserved design-reference material, not an additional deployed route.');out.append(d);continue
 if any(x in f for x in ['verify-motion','/scripts/','/test','probe']):
  d.update(disposition='nonvisual-tooling',reason='Probe/verification tooling exercises existing effects; it does not render a website effect.');out.append(d);continue
 if f.endswith('.css'):
  # Identify the concrete smallest containing rule or keyframe, keeping declarations accurate.
  offset=sum(len(x)+1 for x in lines[:l-1]);start=t.rfind('{',0,offset+max(0,ln.find(c['match']))+1);end=t.find('}',offset)
  if start>=0 and end>=0:
   selstart=max(t.rfind('}',0,start),t.rfind('{',0,start))+1;sel=t[selstart:start].strip();body=t[start+1:end];code=sel+' {'+body+'}'
  else:sel='';body=ln;code=ln
  # Animation usage belongs to its keyframe effect even outside that definition span.
  key=next((e for e in E if e['project']==p and e.get('keyframeName') and re.search(r'\b'+re.escape(e['keyframeName'])+r'\b',body)),None)
  if key:d.update(disposition='covered-by-related-entry',effect=ref(key),reason='CSS rule applies or configures the named keyframe recorded separately.');out.append(d);continue
  if re.search(r'\banimation(?:-name)?\s*:',body) and not re.search(r'animation\s*:\s*none',body):
   name=sel+' animation application';add(p,f,sel,name,'CSS animation application retained verbatim; timing and referenced names are in implementation code.',['CSS'],'Ambient and keyframe effects',sel)
   E[-1]['code']=code;E[-1]['breakdown']=[code];d.update(disposition='covered-by-related-entry',effect=ref(E[-1]),reason='Newly inventoried previously missing CSS animation application.');out.append(d);continue
  if ('@keyframes' in ln or c['kind']=='css-keyframes'):
   name=re.search(r'@keyframes\s+([\w-]+)',ln)
   if name:
    key=next((e for e in E if e['project']==p and e.get('keyframeName')==name[1]),None)
    if key:d.update(disposition='covered-by-related-entry',effect=ref(key),reason='Same keyframe definition already inventoried; scanner line begins before CSS parser selector offset.');out.append(d);continue
  # State transitions not inside source spans can still point at the same selector's entry.
  match=next((e for e in related if e.get('selector') and (sel==e['selector'] or (sel and sel in e['selector']))),None)
  if match:d.update(disposition='covered-by-related-entry',effect=ref(match),reason='Declaration belongs to the same CSS selector family; candidate location was outside the stored excerpt boundary.');out.append(d);continue
  if re.search(r'\btransition(?:-[\w-]+)?\s*:',body) and not re.search(r'transition\s*:\s*(?:none|0s)',body):
   add(p,f,sel,sel+' transition rule','Original transition declaration and associated presentation properties preserved verbatim.',['CSS'],'CSS transitions',sel);E[-1]['code']=code;E[-1]['breakdown']=[code];d.update(disposition='covered-by-related-entry',effect=ref(E[-1]),reason='Newly inventoried transition rule.');out.append(d);continue
  d.update(disposition='static-declaration',reason='CSS '+c['match']+' is a static layout/presentation, state override, or reduced-motion rule. No independent timed or input-driven animation is defined by this declaration. Exact source: '+ln.strip()[:330]);out.append(d);continue
 # Function hooks, template classes, render setup and cleanup support existing module effects.
 if related:
  near=min(related,key=lambda e:abs(e['line']-l));d.update(disposition='covered-by-related-entry',effect=ref(near),reason='Supporting listener, renderer setup/cleanup, shader declaration, or state/template binding in this original effect module; the module is retained by its scene preview. Signal: '+c['match']);out.append(d);continue
 if f.endswith('software-renderer.ts'):
  e=next(e for e in E if e['project']==p and e['file']=='app/product-scene.tsx');d.update(disposition='covered-by-related-entry',effect=ref(e),reason='Software fallback renderer supports the same coconut/can scene; render scheduling and texture rasterization are rendering infrastructure.');out.append(d);continue
 if f.endswith(('denim-art.js','saree-art.js')):
  d.update(disposition='static-declaration',reason='Procedural texture/art generation uses Canvas transforms to bake static artwork; animated drape rendering is inventoried independently.');out.append(d);continue
 if '/hooks/' in f or f.endswith('/util.js'):
  d.update(disposition='nonvisual-tooling',reason='Shared pointer/scroll/visibility observer utility supplies data to separately inventoried components; this module does not render a standalone visual effect.');out.append(d);continue
 if f.endswith(('JourneyPlanner.tsx','ExperienceDialog.tsx','NatureExperience.tsx')):
  css=next((e for e in E if e['project']==p and e['file']=='app/globals.css' and ('dialog' in e.get('selector','') or 'menu' in e.get('selector',''))),None)
  if css:d.update(disposition='covered-by-related-entry',effect=ref(css),reason='React form/dialog/menu/hotspot state invokes CSS-rendered interaction already inventoried. Audio creation, storage and downloads are non-motion behavior.');out.append(d);continue
 if f.endswith(('i18n.js','index.html','layout.tsx')):
  d.update(disposition='static-declaration',reason='Markup/template, language state or media declaration configures separately inventoried scene layers; signal alone does not create an independent animation.');out.append(d);continue
 d.update(disposition='needs-entry',reason='Requires further semantic inspection: '+c['context'][:350]);out.append(d)
(P/'audit-c.json').write_text(json.dumps(a,ensure_ascii=False,indent=2),'utf-8')
(P/'reconcile-c.json').write_text(json.dumps(dict(projects=sorted(names),uncoveredCandidates=len(original),addedEffects=[e['name'] for e in E[1117:]],newEffectCount=len(E)-1117,totalAuditEffects=len(E),unresolvedCandidates=sum(d['disposition']=='needs-entry' for d in out),counts=dict(collections.Counter(d['disposition'] for d in out)),candidates=out),ensure_ascii=False,indent=2),'utf-8')
print('Uncovered',len(original),'added',len(added),'effects',len(E));print(collections.Counter(d['disposition'] for d in out));print('\n'.join(str((d['project'],d['file'],d['line'])) for d in out if d['disposition']=='needs-entry'))
