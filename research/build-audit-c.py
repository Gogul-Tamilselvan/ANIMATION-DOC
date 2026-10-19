import json,re,pathlib
ROOT=pathlib.Path('D:/SKILLS/gireesh')
NAMES=['R-VERIE-A-Waking-Dream-main','radhimaa-main','siaara-main','Software-Developer-main','stepai-main','Telangana-tech-main','thenga-main','vara-studio-main','varasaree-main','velora-code-main','velora-main','VISITE-main']
effects=[];projects=[];texts={}
def add(p,f,needle,name,desc,cat,tech,trigger,details=None,export=None,related=None):
 t=(ROOT/p/f).read_text(encoding='utf-8',errors='replace');pos=t.find(needle)
 if pos<0: print('MISSING',p,f,needle);return
 line=t.count('\n',0,pos)+1
 effects.append(dict(project=p,file=f,line=line,endLine=min(line+60,len(t.splitlines())),name=name,description=desc,category=cat,technology=tech,trigger=trigger,breakdown=details or [desc],dependencies=[x for x in tech if x in ['GSAP','ScrollTrigger','Framer Motion','Three.js','Lenis','Spline','Remotion']],blockers=[],relatedFiles=related or [],**({'exportName':export} if export else {})))
for p in NAMES:
 files=[]
 for f in (ROOT/p).rglob('*'):
  rel=f.relative_to(ROOT/p).as_posix()
  if not f.is_file() or f.suffix.lower() not in ['.css','.js','.jsx','.ts','.tsx','.html','.json','.md']:continue
  if any(x in rel.split('/') for x in ['node_modules','.next','.git','vendor','build','scripts','examples','db','drizzle','tools']):continue
  if rel.startswith('components/ui/') or 'lock' in f.name or f.name.endswith('.min.js'):continue
  if f.stat().st_size>1000000:continue
  files.append(rel);t=f.read_text(encoding='utf-8',errors='replace');texts[(p,rel)]=t
  if f.suffix!='.css':continue
  # Retain offsets so every entry resolves to an actual source declaration.
  clean=re.sub(r'/\*[\s\S]*?\*/',lambda m:' '*len(m[0]),t)
  for m in re.finditer(r'@(?:-webkit-)?keyframes\s+([\w-]+)\s*\{',clean):
   depth=1;i=m.end()
   while i<len(clean) and depth:
    depth+=(clean[i]=='{')-(clean[i]=='}');i+=1
   name=m[1];body=t[m.start():i];uses=[]
   for u in re.finditer(r'[^{}]+\{[^{}]*\banimation(?:-name)?\s*:[^{}]*\b'+re.escape(name)+r'\b[^{}]*\}',clean):uses.append(t[u.start():u.end()].strip())
   line=t.count('\n',0,m.start())+1
   effects.append(dict(project=p,file=rel,line=line,endLine=t.count('\n',0,i)+1,name=name.replace('-',' ').title()+' keyframe effect',description='Source CSS keyframe animation '+name+'.',category='Ambient and keyframe effects',technology=['CSS'],trigger='CSS animation declaration / state class',breakdown=[body]+uses,dependencies=[],blockers=[],relatedFiles=[]))
  for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',clean):
   selector=m[1].strip();body=m[2].strip()
   if selector.startswith('@') or re.fullmatch(r'[\d%,\s]+|from|to',selector):continue
   dynamic=bool(re.search(r'\btransition(?:-[\w-]+)?\s*:',body))
   visual=bool(re.search(r'(?:transform|opacity|filter|clip-path|background|color|width|height|scale|rotate|translate|box-shadow)\s*:',body))
   state=bool(re.search(r':(?:hover|focus|active|checked)|\.is-|\.open|\.visible|\.in-view|\[data-state',selector))
   if not dynamic and not(state and visual):continue
   # Reduction overrides are accessibility behavior, not separate effects.
   if 'prefers-reduced' in selector or re.search(r'animation-duration\s*:\s*0|transition\s*:\s*none',body):continue
   if len(selector)>350:continue
   line=t.count('\n',0,m.start(1))+1
   effects.append(dict(project=p,file=rel,line=line,endLine=t.count('\n',0,m.end())+1,name=selector+' interaction',description='Original CSS interaction for '+selector+'.',category='Hover and state interactions' if state else 'CSS transitions',technology=['CSS'],trigger='Hover/focus/state change' if state else 'Element state or property change',breakdown=[selector+' { '+body+' }'],dependencies=[],selector=selector,blockers=[],relatedFiles=[]))
 projects.append(dict(name=p,filesInspected=files,limitations=['Static authored-source audit only; runtime interaction and responsive verification are performed separately by the main library workflow.','Stock components/ui scaffold excluded from authored animation inventory.']+(['The dist directory is the available authored website implementation; inspected directly.'] if any(s.startswith('dist/') for s in files) else [])))

p=NAMES[0]
for file,name,desc,cat in [
 ('src/components/motion/Magnetic.tsx','Spring magnetic attraction','Pointer displacement relative to element center drives spring x/y; pointer leave resets to zero.','Cursor and pointer'),
 ('src/components/motion/Parallax.tsx','Spring scroll parallax wrapper','Section scroll progress maps to positive and negative configurable speed with spring smoothing.','Parallax and depth'),
 ('src/components/motion/Reveal.tsx','Directional viewport reveal variants','Reusable in-view reveal supports direction, distance, delay and once behavior.','Scroll reveals'),
 ('src/components/motion/TextReveal.tsx','Masked staggered text reveal','Split text into lines/words inside clipping wrappers and stagger their upward reveal.','Text and typography'),
 ('src/components/motion/ScrollRevealText.tsx','Scroll progressive word illumination','Each word maps its own scroll interval to an opacity transform.','Text and typography'),
 ('src/components/motion/Stagger.tsx','Viewport stagger container and item','Parent orchestrates delayed children and children use fade-in-up variants.','Scroll reveals'),
 ('src/components/effects/CustomCursor.tsx','Spring cursor with interactive expansion and press','Mouse coordinates drive spring dot/ring; anchors and buttons change active state and mousedown changes pressed state.','Cursor and pointer'),
 ('src/components/effects/Particles.tsx','Seeded floating luminous particles','Seeded per-particle placements and motion create a stable drifting particle layer.','Particles'),
 ('src/components/effects/ScrollProgress.tsx','Spring reading progress bar','Page scroll progress drives spring-smoothed scaleX anchored to left.','Scroll progress'),
 ('src/components/providers/SmoothScrollProvider.tsx','Lenis smooth scroll transport','RAF advances Lenis and context exposes scroll controller; reduced motion changes smooth behavior.','Smooth scrolling'),
 ('src/components/layout/Header.tsx','Scroll-aware glass header and mobile menu','Scroll direction and threshold tuck/show navigation; mobile panel animates entry/exit with burger state.','Navigation'),
 ('src/components/layout/Footer.tsx','Viewport footer giant wordmark reveal','Intersection observer arms footer appearance and staggered wordmark/footer content reveal.','Text and typography'),
 ('src/components/sections/Hero.tsx','Hero staged masked typography','Stagger 0.14 with delayChildren 0.3; headline y 100% to zero in 1.1s expoOut; support copy 0.9s.','Text and typography'),
 ('src/components/sections/Hero.tsx','Pointer-depth hero glow and imagery','Mouse position produces independently sprung glow, image and decorative layers; springs use 90–120 stiffness and 24–30 damping.','Parallax and depth'),
 ('src/components/sections/Gallery.tsx','Gallery image zoom and caption reveal','Image scales to 1.07 over 1200ms; gradient strengthens and caption rises/fades over 500ms on group hover.','Image interactions'),
 ('src/components/sections/Editorial.tsx','Editorial parallax image plates','Editorial plates combine scroll parallax, reveal wrappers and image hover treatments.','Parallax and depth')]:
 add(p,file,'export function' if 'export function' in texts[(p,file)] else 'function',name,desc,cat,['React','Framer Motion']+(['Lenis'] if 'SmoothScroll' in file else []),'Pointer / viewport / scroll according to component')
for variant in ['fadeIn','fadeInUp','fadeInDown','scaleIn','blurIn','maskUp','slideIn']:
 add(p,'src/lib/motion.ts','export const '+variant,variant+' reusable motion variant','Shared variant preserves exact initial/visible properties and luxury/expo easing.','Reusable motion primitives',['Framer Motion'],'Variant state change',export=variant)

p='radhimaa-main'
for f,name,desc,cat,needle in [
 ('hero','Cinematic opening and delayed title ignition','Video readiness gates opening; timed is-settled, is-lit and title-settle states reveal title/caption/header/rails/footer in sequence.','Loading sequences','function open()'),
 ('hero','Damped pointer atmospheric parallax','Pointer coordinates are interpolated by RAF to translate hero layers and lighting.','Parallax and depth','function initPointer'),
 ('hero','Video-time caption sequence','Caption lines mounted from content are shown at video cue times.','Interactive storytelling','function mountCaptions'),
 ('scrub','Reversible video scrub transport','Sticky chapter progress maps to bounded video currentTime; seek coordination prevents queueing and idle RAF parks. Responsive plate sources and visibility observers manage loading.','Video scrubbing','R.scrub ='),
 ('memory','Memory chapter petals blossoms and butterflies','Scroll phase paint(q) synchronizes video, text, layered petals, dust, blossoms, heart and two butterfly flights.','Interactive storytelling','function paint(q)'),
 ('sunrise','Sunrise color and light-shaft chapter','Gamma-shaped timing drives sunrise grading, shaftAt light beams, petal field, dust and mirrored caption lines.','Interactive storytelling','function paint(q)'),
 ('sky','Sky chapter winged atmosphere','Scroll controls plate and color/copy beats while visibility-gated ambient RAF keeps butterfly wings alive after scroll stops.','Interactive storytelling','function paint(q)'),
 ('rain','Rain chapter luminous rain atmosphere','Scroll paint synchronizes plate/color/copy with independently ticking near/far luminous rain and motes.','Interactive storytelling','function paint(q)'),
 ('finale','Finale luminous bloom tableau','Canvas bloom world and chapter levels(q) coordinate the final picture, color and mirrored copy; observer suspends offscreen loop.','Interactive storytelling','function paint(q)'),
 ('petals','Deterministic depth-layer petal field','Seeded sprite field evaluates positions directly at q; baked lit/soft petals, streaks, twirl, opacity and depth layers preserve reverse scrubbing.','Canvas particles','R.petals ='),
 ('wings','Layered butterfly flight and wingbeat renderer','Baked butterfly sprites follow q-derived closed-form flight paths with independently clocked wingbeats, rear/front masking, petals and motes.','Canvas particles','R.wings ='),
 ('lumen','Luminous rain and light sprite renderer','Seeded lifetimes, light profiles and popAt envelopes render luminous near/far rain and motes with face exclusion and responsive mapping.','Canvas particles','R.lumen ='),
 ('bloom','Glowing flowers petals and glints renderer','Baked teardrop flower stages and petals combine closed-form drift/sway/rotation with litAt and seam masks over background plate.','Canvas particles','R.bloom =')]:
 add(p,'assets/js/'+f+'.js',needle,name,desc,cat,['JavaScript','Canvas 2D'] if f in ['petals','wings','lumen','bloom'] else ['JavaScript','CSS','HTML video'],'Scroll / pointer / video playback' if f not in ['petals','wings','lumen','bloom'] else 'Chapter progress q and ambient clock',related=['assets/js/scrub.js'])

p='siaara-main'
for f,needle,name,desc,cat in [
 ('intro','function arrive','Floral logo ring-drawing arrival','Ring strokeDashoffset draws over 1.4s; flowers pop with back.out(1.4), randomized rotation and 1.05s duration.','Loading sequences'),
 ('intro','function startBreath','Breathing logo and drifting flowers','Logo scales to 1.014 in 3.6s sine yoyo; flowers wander random x/y/rotation over 4.5–8s repeats.','Ambient motion'),
 ('intro','function reveal','Fabric curtain and spinning docked logo transition','Ring pulses expand/fade, floral ornaments scatter, shader fabric sweeps via ty/tx/rot/amp; logo rotates -360 and lands in header with overshoot correction.','Page transitions'),
 ('intro','function buildTextReveal','Hero typography swashes and header choreography','Masked headline, supporting text, divider scale, SVG swash stroke draw, header navigation and hero ornaments enter with coordinated timeline offsets.','Text and typography'),
 ('fabric','export function createFabric','WebGL undulating fabric curtain','GLSL fabric renderer deforms textured mesh with state time, amplitude, rotation and translation driven by intro timeline.','WebGL and shaders'),
 ('section2','function buildReveal','New arrivals staggered bottom image wipe','Frames clip from inset(100% 0 0 0), images descend from yPercent7 scale1.045; intro/captions/nav fade up with 0.16s card stagger.','Image reveals'),
 ('section2','function wireSpotlight','New arrivals pointer spotlight','Pointer/focus state sets active garment card and counter; sibling spotlight treatments are controlled with matching CSS classes.','Cards and grids'),
 ('section3','function buildReveal','Orchid collection editorial stagger','Blossoms/leaves fade before 0.14s staggered frame wipe, image normalization, card labels, explore links and footer.','Image reveals'),
 ('section3','function startLiving','Living blossoms and leaves','Blossoms y7 rotate0.4 over8.5s and leaves independent9.5s sine yoyo repeating loops.','Ambient motion'),
 ('section4','function buildReveal','Silhouette collection pill wipe and swash draw','Pill images wipe upward with0.12s stagger, swash stroke draws over1s, labels/nav reveal after props and intro.','Image reveals'),
 ('section4','function startLiving','Lotus and cast-shadow drift','Lotus breathes over10s and shadow shifts x9 over13s with sine.inOut repeat yoyo.','Ambient motion'),
 ('section5','function buildReveal','Best sellers arch spotlight entrance','Items rise26px with0.13s stagger, arch clip wipes, image normalizes, label/shop/nav fade; transform cleanup hands control to CSS spotlight.','Image reveals'),
 ('section5','function startLiving','Best seller bowls and shadow drift','Shadow x8 over12s and bowls independent9.5s sine yoyo loops.','Ambient motion'),
 ('spotlight','', 'Reusable garment spotlight controller','Shared pointer/focus spotlight assigns active card and clears state on leave.','Cards and grids'),
 ('scroll','', 'Lenis GSAP scroll synchronization','Smooth scrolling advances with animation ticker and informs ScrollTrigger; reduced-motion path supported.','Smooth scrolling')]:
 add(p,'js/'+f+'.js',needle,name,desc,cat,['JavaScript','GSAP']+(['WebGL','GLSL'] if f=='fabric' else []),'Load / viewport / pointer according to module')

p='Software-Developer-main'
for needle,name,desc,cat in [
 ('const startSequence','Six-second cinematic portfolio opening','Loading/portrait/typographic hero choreography settles after6000ms and then arms pointer interactions.','Loading sequences'),
 ('const tick =','Portrait atmospheric pointer depth','Interpolated pointer coordinates move portrait and atmosphere in distinct depths and position a cursor light; RAF parks when still.','Parallax and depth'),
 ('Notification dismiss','Notification dismissal animation','Close control adds leaving state and waits for animationend before removal.','Micro interactions'),
 ('Theme button','Theme feedback pulse','Theme button receives a refined click feedback pulse.','Micro interactions'),
 ('Section 02 scrub','Pinned about scene and puzzle transition','One pinned stage has phaseA section timeline and phaseB puzzle transition into section03; scroll maps1:1, reversible damped RAF.','Interactive storytelling'),
 ('About Me — three doors','Three-door about detail panels','Selectable about doors open a detail overlay with next-frame is-open class; reduced-motion path retains controls.','Navigation'),
 ('const flashTo','Black flash chapter handoff','Black flash overlay masks entry/exit into selected works; callbacks run at midpoint.','Page transitions'),
 ('MY SELECTED WORKS','Hidden 3D selected-work dolly chapter','Fixed overlay uses an internal scroller to dolly through full-screen glass stages: intro, projects, outro; reversible scrub.','3D and perspective'),
 ('const RB =','Large Spline robot pointer-tracking rig','Supplied robot scene retains lighting/materials; Head/Head2/Neck rig is damped to follow mouse while glass panels use independent scroll camera.','3D and perspective'),
 ('const SR =','Small robot cursor watching chapter','Disables supplied lookAt and applies damped natural-range left/center/right pointer tracking to the rig.','3D and perspective'),
 ('const ED =','Editorial statement and receding skill reel','Statement enters left; skills arrive from right one by one, reel drifts to newest focused item and older items recede.','Interactive storytelling'),
 ('const ftSection','Masked footer statement and column rise','Scroll-reversible footer raises statement lines through masks and drifts footer columns upward.','Text and typography')]:
 add(p,'script.js',needle,name,desc,cat,['JavaScript','CSS']+(['Spline','WebGL'] if 'robot' in name.lower() else []),'Load / scroll / pointer / click according to scene')

p='stepai-main'
for f,needle,name,desc,cat in [
 ('motion.js','export function heroPose','Hero card spread gather travel cascade','Six cards interpolate spread→stack0.22–0.78s→travel0.68–1.2s→diagonal from1.04s with index0.025s delay and1.22s quartic ease. Mobile uses distinct coordinates.','Cards and grids'),
 ('motion.js','export function cardPose','Pinned stack turn fan and resolved grid','Scroll phases arrival.01–.16, turn.18–.34, fan.36–.66 per-card.009 offset, grid.72–.96 per-card-.008; interpolate rotateXYZ/scale/x/y.','3D and perspective'),
 ('motion.js','function prepareText','Masked heading word cascade','TreeWalker wraps text words in mask/inner;38ms delays capped380ms; industry/team/closing cards use85/130ms stagger.','Text and typography'),
 ('motion.js','function playOpening','WAAPI hero line and support entrance','Headlines translateY112% to0,1050ms,1010ms+i90 delay; hero-enter fade14px rise750ms,1360ms+i70 delay.','Loading sequences'),
 ('motion.js','const progress =','Scroll word illumination and journey timeline','Reading words receive smoothstep(i*.021,i*.021+.13,p); timeline segments fill individually; resolved intro fades/slides out as grid copy arrives.','Interactive storytelling'),
 ('motion.js','const storyP','Review theatre deck convergence','Review scale.73→1/y100→0 while back cards converge x±150 and rotate24→10 degrees; smaller mobile offsets.','Cards and grids'),
 ('motion.js','sections.forEach','Feature panel scroll lift and scale','Feature panels approach from75px (24px mobile) and scale.965→1 through smoothstep entry range.','Scroll reveals'),
 ('live/flood.js','export function','Viewport color flood handoff','Sections with data-flood wash page in their color. Smooth enter .85vh to .32vh multiplied by inverse exit .92vh to .42vh sets opacity; strongest zone controls color and browser theme.','Background effects'),
 ('live/explorer.js','function play','Scripted conversation demo player','Timed bubbles, typing indicators, result cards, selectable scenarios and customer responses replay a simulated conversation.','Interactive storytelling'),
 ('live/explorer.js','export function createAutoplay','Visibility-aware demo autoplay timer','RAF progress fills active chip and advances scenario at duration; hover/visibility/reduced-motion control autoplay.','Micro interactions'),
 ('live/inbox.js','function renderList','Inbox FLIP conversation reorder','Measures list positions and animates delta translateY to none over520ms cubic-bezier(.22,1,.36,1).','Layout transitions'),
 ('live/inbox.js','function tween','Inbox statistics tween and activity graph','Stats values interpolate; rolling6s activity buckets redraw sparkline while conversations and typing update.','Data animation'),
 ('live/workflow.js','function travel','SVG workflow packet travel','Packet travels along node edge over640ms using RAF, active state and async run sequencing; cancellation token aborts outstanding choreography.','SVG animation'),
 ('live/finale.js','function update','Pill-to-fullscreen finale curtain','Yellow pill clip expands from39%/33% inset to full screen, radius220 to30px and tilt-4 to0. Teaser scales1 to1.6 and fades; copy rises60px/scales.92 to1; icons stagger from120+i10px with distinct rotations.','Scroll reveals'),
 ('live/header.js','export function','Responsive live header interactions','Header controller coordinates navigation/menu state and motion preference.','Navigation'),
 ('live/footer.js','export function','Footer live interaction states','Footer controller animates dynamic footer interaction feedback.','Micro interactions')]:
 add(p,'dist/'+f,needle,name,desc,cat,['JavaScript','CSS','Web Animations API'],'Load / scroll / simulated conversation / interaction')

p='Telangana-tech-main'
add(p,'dist/app.js',"$$('.logo-track')",'Cloned seamless institution logo marquees','Duplicates logo groups with inert/aria-hidden; per-section pause/resume and system/user reduced-motion controls preserve accessible originals.','Marquees',['JavaScript','CSS'],'Continuous / hover / pause button')

p='thenga-main'
for f,needle,name,desc,cat in [
 ('intro.tsx','tl = gsap.timeline','Coconut bounce and impact title opening','Characters rise with.075 stagger; coconut drops with bounce1.25s/rotation-230→0; impact squash1.14x.86x for.07s yoyo, text bounce and expanding ripple.','Loading sequences'),
 ('intro.tsx','tl.to(fronds','Palm crown bloom and logo flight curtain','Fronds fan with1.4s back.out(1.2) center stagger; crown rotates, word/coconut fly to header with360 rotation while circle clip collapses to header location.','Page transitions'),
 ('intro.tsx',".to(drops[i]",'Coconut impact ballistic droplets','Each drop x expands.8s, rises.34s then falls.5s and fades/scales.25s, synchronized to impact.','Particles'),
 ('intro.tsx',".from('.header-actions'",'Hero handoff typography and foliage entrance','Header and eyebrow enter.9s; masked lines1.15s/.12 stagger; support copy1s/.1 stagger; SVG fronds rotate/scale1.7s.','Text and typography'),
 ('page.tsx','gsap.to(state','Pinned coconut-to-can copy chapters','Progress drives hero rotation/fade, source, ingredient, origin, pack and keep copy windows; scrub.85 with independent chapter opacity envelopes.','Interactive storytelling'),
 ('page.tsx',"'.story-photo.one'",'Two-photo heritage parallax','Photo one rotates-8→-4/y75→-45; photo two9→5/y120→-35 with scrub1 from top-bottom to bottom-top.','Parallax and depth'),
 ('page.tsx','onPointerDown={e=>','Draggable flavor carousel and card tilt','Mouse horizontal drag sets scrollLeft after5px threshold; normalized pointer sets card rotation±6/±5deg and resets on leave.','Cards and grids'),
 ('product-scene.tsx','const opening=smooth','3D coconut split and product-can reveal','Scroll.17–.27 opens halves; reveal.56–.69 closes/exits coconut and scales can from.15→1, can rotates across later progress; mouse damp.055 adds subtle rig rotation.','3D and perspective'),
 ('product-scene.tsx','const dropletGeo','Instanced coconut condensation and physical material','120 seeded sphere droplets use instanced mesh; water physical material opacity.72 clearcoat; visible before split; room environment/hemisphere/directional lighting preserve reflective can.','3D rendering'),
 ('flora.tsx','const render =','Layered botanical orbital burst','Front/back fronds, banana leaves, leaflets, nuts and drops share scroll crack/can/splash envelopes; intro backOut bloom, ambient angular drift and depth-dependent pointer parallax.','Particles'),
 ('flora.tsx','const onDown','Click botanical and droplet scatter','14 sparks with randomized polar distances/spin use3-keyframe WAAPI burst and gravity fall over1500–2200ms; remove onfinish.','Particles')]:
 add(p,'app/'+f,needle,name,desc,cat,['React','GSAP','ScrollTrigger']+(['Three.js','WebGL'] if f=='product-scene.tsx' else ['SVG'] if f=='flora.tsx' else []),'Load / scroll / pointer / click')

for p in ['vara-studio-main','varasaree-main']:
 for needle,name,desc,cat in [
  ('const cards=order.map','Projectively warped draggable image ribbon','13 image cards use ribbonPanel quad geometry projected into matrix3d; time carousel phase advances.0006/ms with inertial drag; pointer bend follows vertical coordinate.','3D and perspective'),
  ('const hp=progress','Ribbon-to-editorial hero unfold','Hero progress.14–.82 morphs selected quad to rectangular editorial photo while other cards scatter outward; title fades.05–.35 and spread rises60px.49–.9.','Interactive storytelling'),
  ('const lettersIn','Scattered hero letter assembly','Four large letters converge from distinct viewport offsets in first.65s; projective ribbon intro settles.28–1.05s.','Text and typography'),
  ("const fp=progress",'Focus photograph wipe and full-bleed expansion','Focus phase swap.1–.45 raises inset clip; second phase.5–.94 expands photograph/copy/secondary composition.','Image reveals'),
  ("const cp=progress",'Campaign split typography and photographic zoom','Image scales1.04→1.17 and translates y-3%; oversized words split diagonally and shrink during.15–.72; message reveals.52–.86.','Interactive storytelling'),
  ("const ap=progress",'Archive floating cards with staggered scroll depth','Eight independently positioned/scaled cards move at alternating.9/1.08 speed and rotate±(2+4p) degrees; mobile changes x/scale.','Parallax and depth'),
  ('for(let i=0;i<tones.length','Scroll-interpolated page color atmosphere','Interpolates RGB scene palettes around section boundaries, integrating header scrolled state and page progress scaleX.','Background effects'),
  ('const observer=new','Viewport section reveal observer','One-time visible state at threshold.15 drives authored reveal transitions.','Scroll reveals')]:
  add(p,'dist/motion.js',needle,name,desc,cat,['JavaScript','CSS','matrix3d'],'Scroll / drag / pointer / load',related=['dist/ribbon-geometry.js','dist/styles.css'])

p='vara-studio-main'
for needle,name,desc,cat in [
 ('function runLoader','Asset-aware loader filmstrip and split curtain','Images and fonts drive eased percent meter gated by1150ms; photographic loader exits via inset(50% 0 50% 0) over1050ms cubic-bezier(.76,0,.24,1).','Loading sequences'),
 ('function initSmoothScroll','Custom damped wheel and anchor scrolling','RAF exponential damping advances wheel target; anchors use cubic ease with distance-scaled700–1800ms duration and block during modal/loading.','Smooth scrolling'),
 ('function initLoupe','Craft image inspection loupe','Pointer-centered circular magnifier uses2.6x image projection and115px radius, correct object-cover image offsets.','Image interactions'),
 ('function initCursor','Elastic directional ring and labeled cursor','Ring stretches by movement direction up to.38 with counterrotation; independent dot/label damping switches VIEW,ZOOM,CLOSE,DRAG/loupe modes.','Cursor and pointer'),
 ('function initMagnets','Damped magnetic controls','Delegated pointer listeners pull interactive controls within clamped reach and exponentially return to zero.','Cursor and pointer'),
 ('function initTilt','Archive and product card pointer tilt','Normalized pointer sets --rx/--ry on archive and product image elements; resets when leaving.','3D and perspective'),
 ('function initFooter','Scroll-rise footer letters with pointer wave','Footer letters reveal with staggered progress; pointer proximity produces squared lift and±4deg leaning with150ms damping.','Text and typography'),
 ('function initMarquees','Bidirectional velocity-reactive marquee system','Clones units to fill viewport; base speeds.045/.06 plus scroll velocity boost; hover slows and direction is configurable.','Marquees'),
 ('function tickScene','Editorial drift craft iris and responsive scene accents','Frame hook applies velocity skew clamped±2.6, parallax drift, craft inset reveal/scale1.3→1, split craft title and horizontal silk text drift.','Interactive storytelling'),
 ('const MOTION=','Shop bottom-up curtain dialog','Shop opens clip inset100% top→0 over950ms and closes toward bottom over750ms with curtain ease; coordinated backdrop.','Navigation'),
 ('menu:{in:','Menu top-down curtain and staggered links','Menu opens900ms/closes700ms; masked links rise115% over1100ms delayed330+i70ms; header content delayed500ms.','Navigation'),
 ('info:{in:','Info modal floating scale entrance','Info modal rises28px/scales.97 with opacity over750ms and exits14px/.98 over350ms; coordinated backdrop.','Layout transitions'),
 ('function roll','Dual-row rolling character links','Accessible link text duplicated into per-character rows with --i stagger; CSS swaps rows on interaction.','Text and typography')]:
 add(p,'dist/interactions.js',needle,name,desc,cat,['JavaScript','CSS','Web Animations API'],'Load / pointer / scroll / dialog state')
for needle,name,desc in [('function initDrape','Procedural denim cloth drape','Canvas strip/pleat renderer samples generated denim twill, layered folds/light and frayed edges; scroll and clock modulate cloth geometry.'),('function initConfetti','Canvas celebratory confetti','Original canvas confetti system hooks into shared frame clock and scene progress.'),('function initSparkles','Canvas garment sparkle field','Original sparkle renderer uses frame time and scene visibility for luminous accents.')]:
 add(p,'dist/ornaments.js',needle,name,desc,'Canvas effects',['Canvas 2D','JavaScript'],'Shared motion frame / scene progress',related=['dist/denim-art.js','dist/motion.js'])
# Remotion promo is a separate authored animation surface, not an application build output.
for f in ['Opening','Ribbon','Edits','Finale']:
 add(p,'promo/src/scenes/'+f+'.tsx','',f+' Remotion promo scene','Frame-driven '+f.lower()+' scene uses authored Remotion timing, interpolation, drape rendering and design layers; preserve frame-based transitions.','Video composition',['React','Remotion'],'Remotion frame clock',related=['promo/src/Promo.tsx','promo/src/lib/timing.ts','promo/src/lib/fx.tsx'])

for p in ['velora-main','velora-code-main']:
 for needle,name,desc,cat in [
  ('const ctx = gsap.context','Hero photograph zoom parallax','Hero photo animates with scrub1.2 while hero copy and wordmark use separate.6/.8 scrub layers.','Parallax and depth'),
  ('".scent-card"','Staggered scent card scroll ascent','Each scent card fromTo uses per-card scroll-trigger and scrub.8 to settle editorial card layout.','Cards and grids'),
  ('".reveal-line"','Masked perfume typography line rise','Masked reveal lines translate upward over1.2s with scroll-trigger entry.','Text and typography'),
  ('const tl = gsap.timeline','Pinned perfume bottle ritual','Desktop min800px pin choreographs bottle y-25 rotate5 scale1.06 with background xPercent8 and copy y-35 over2.2 normalized timeline.','Interactive storytelling'),
  ('duration: 1.05','Lenis perfume editorial scrolling','Lenis duration1.05 coordinates GSAP ticker/ScrollTrigger; cleanup removes ticker and destroys instance.','Smooth scrolling'),
  ('duration: 1.6','Elastic pointer-hover product drift','Product hover moves element in response to local pointer and resets with1.6s interpolation.','Cursor and pointer')]:
  add(p,'app/page.tsx',needle,name,desc,cat,['React','GSAP','ScrollTrigger','Lenis'],'Scroll / pointer')
 if p=='velora-code-main':
  for needle,name,desc,cat in [
   ('function tilt','Perspective pointer tilt','Pointer normalizes local center and GSAP rotates X/Y over.6s; leave resets.9s power3.out.','3D and perspective'),
   ('function magnet','Elastic magnetic links','Pointer displacement attracts over.5s; leave springs to origin.8s elastic.out(1,.4).','Cursor and pointer'),
   ('function Cursor','Smooth branded pointer','GSAP quickTo x/y duration.45 power3 follows pointer and state changes.','Cursor and pointer'),
   ('const slide = gsap.to','Pinned horizontal perfume moments rail','Track translates across computed overflow with pin/scrub1; each image receives containerAnimation parallax and progress line fills onUpdate.','Horizontal scrolling'),
   ('const skew = gsap.quickTo','Velocity-reactive perfume marquee skew','Marquee row skewX responds to scroll velocity/-260 clamped±8 and quickTo.6s power3.','Marquees'),
   ('".journal-picture"','Journal image mask reveal','Journal pictures fromTo with1.6s duration and independent ScrollTrigger.','Image reveals')]:
   add(p,'app/page.tsx',needle,name,desc,cat,['React','GSAP','ScrollTrigger'],'Pointer / scroll')

p='VISITE-main'
for needle,name,desc,cat in [
 ('const load=','Nature opening word masks and illustration settle','Header fades/rises1s; words y115% rotate3→0 duration1.35 stagger.07; supporting text1s/.12 stagger; scene scale1.06→1 over2.4s.','Loading sequences'),
 ('if(art)','Illustrated scene background parallax','Art yPercent-5→7 over top-bottom to bottom-top with scrub1.3.','Parallax and depth'),
 ('if(foreground)','Foreground reeds layered parallax','Foreground y65→-32 over scene passage with scrub1.','Parallax and depth'),
 ('if(flock)','Bird flock cross-scene diagonal flight','Flock xPercent-40→50 and y40→-60 with scrub1.6.','SVG animation'),
 ("'.reveal'",'Nature section viewport reveal','Opacity0/y42→1/y0 duration1.1 power3.out from top91% once.','Scroll reveals'),
 ("'.manifesto-line'",'Manifesto scroll line illumination','Line opacity.22→1 stagger.2 scrub1 across top68% to bottom68%.','Text and typography'),
 ("'.reading-progress'",'Nature reading progress','Root scroll sets progress scaleX1 with scrub.3.','Scroll progress'),
 ('const move=','Hero sunlight pointer drift','Pointer maps viewport center to x±17.5/y±12.5 over1.6s with overwrite auto.','Background effects'),
 ('const lenis =','Nature smooth anchored scrolling','Lenis1.15 smoothWheel/syncTouchfalse with -65px anchor offset and modal scroll exclusion.','Smooth scrolling')]:
 add(p,'components/nature/useNatureMotion.ts',needle,name,desc,cat,['React','GSAP','ScrollTrigger','Lenis'],'Load / scroll / pointer',related=['app/globals.css','components/nature/Atmosphere.tsx'])

for p in ['vara-studio-main','varasaree-main']:
 add(p,'dist/app.js','function animateProductOpening','Product source-to-gallery shared-image flight','Product plane flies from source card through center hold offsets.33/.49 to destination over1350ms. Companion ghost planes fan with1450+i60ms; dialog background shifts1200ms and details rise650ms.','Page transitions',['JavaScript','Web Animations API'],'Product card click',related=['dist/styles.css'])
add('siaara-main','js/commerce.js','function enterCards','Commerce product-grid staggered entrance','Cards receive pc-enter then pc-in after double RAF; clean state on transition completion and timeout fallbacks.','Cards and grids',['JavaScript','CSS'],'Grid rendering / filter change')
add('siaara-main','js/contact.js','function buildReveals','Contact image side wipes and editorial stagger','Contact hero clips from right and photo scale1.06/x3 normalizes; copy/props reveal, shadow x9/12s and florals y-5/rotate1/9s loop. Secondary form blocks and location photo/quote/map have distinct reveal timelines.','Image reveals',['GSAP','ScrollTrigger'],'Scroll viewport')
add('stepai-main','dist/app.js','function showReview','Review carousel tilted fade swap','Review card fades from.2 and y12px rotate1deg into settled card over450ms cubic-bezier(.22,1,.36,1).','Cards and grids',['JavaScript','Web Animations API'],'Review selection')
for f,needle,name,desc,cat in [
 ('Button.tsx','const buttonVariants','Gold sheen and hover press button','Primary sheen translates from-100% to100% over900ms; hover lifts2px and press scales.97 with.4s luxury ease. Secondary glass, outline, ghost and underline visual variants.','Buttons'),
 ('Button.tsx','const Spinner','SVG loading spinner','Button replaces icon with continuously rotating partial circle SVG in loading state.','Loading sequences'),
 ('GlassCard.tsx','export const GlassCard','Glass card gold and sky hover glow','Card lifts8px over.5s, gold/sky radial glow fades700ms, border/shadow transition600ms.','Cards and grids'),
 ('ScrollIndicator.tsx','export function','Descending gold scroll mote','Gold mote loops y-16 to56 over2s with cubic-bezier(.4,0,.2,1) inside clipped1px track.','Scroll cues')]:
 add(NAMES[0],'src/components/ui/'+f,needle,name,desc,cat,['React','Framer Motion','CSS'],'Hover / press / loading / continuous')
add(NAMES[0],'src/components/sections/Experience.tsx','<Stagger stagger','Experience icon and hairline hover','Card stagger.12s; hover changes icon border/text/blur500ms and draws bottom hairline scaleX0 to1 over700ms.','Cards and grids',['React','Framer Motion','CSS'],'Viewport / hover')
for k,desc in [('float','Vertical float to-18px over6s'),('float-slow','Three-phase XY drift14s'),('shimmer','TranslateX200% over2.5s'),('twinkle','Opacity.2 to1/scale.85 to1 over4s'),('gold-pulse','Opacity.5 to1/scale1 to1.05 over4s'),('aurora','Glow x-6 to6%,y0 to-4%,rotate0 to8deg,opacity.55 to.85 over18s'),('scroll-hint','TranslateY12px and fade envelope2s'),('spin-slow','Continuous22s linear rotation'),('marquee','Continuous40s linear marquee')]:
 config=(ROOT/NAMES[0]/'tailwind.config.ts').read_text()
 add(NAMES[0],'tailwind.config.ts','"'+k+'"' if '"'+k+'"' in config else k+':',k+' configured keyframes',desc+'; configured reusable Tailwind animation primitive.','Ambient and keyframe effects',['Tailwind CSS','CSS'],'Animation utility class')
for needle,name,desc,cat in [('function pulse','SVG logo light pulse','Dash offset advances.0105/ms at damped speed1+hover3.2+boost; scroll/message bus accelerate pulse, boost decays520ms/speed damps170ms.','SVG animation'),('function glideTo','Navigation sliding pill','Pointer/focus measures link width and x relative to nav to position glider.','Navigation'),('function swap','Live header vertical ticker','Current text rises-120%/fades240ms then incoming text rises from120% over460ms; cancels prior animations.','Text and typography'),("bus.on('exchange'",'Mega-menu question answer swap','Question/answer exit y-6 over200ms then enter y8 over380ms, answer delayed220ms.','Text and typography')]:
 add('stepai-main','dist/live/header.js',needle,name,desc,cat,['JavaScript','CSS','Web Animations API'],'Pointer / scroll / demo bus')
for needle,name,desc,cat in [('letters.forEach((el, i) => {','Footer letter stairs and pointer wave','Letters climb60+i16 percent with.07 progress stagger; pointer proximity lifts16% letter-height and fills blue with.16/.12 damping; idle wave4200ms/90ms letter offsets.','Text and typography'),('const mx =','Footer tilted mark and magnetic up icon','Pointer sets perspective700 rotateY28*mx/rotateX-22*my; up icon pulls within120px by displacement*.35.','Cursor and pointer'),('const glide =','Footer column sliding link highlight','Pointer/focus sets y=offsetTop-4, height+8 and width+24; hide on leave/blur.','Navigation')]:
 add('stepai-main','dist/live/footer.js',needle,name,desc,cat,['JavaScript','CSS'],'Scroll / pointer / idle')
# Carry exact source text and DOM target hints into the central preview builder.
for e in effects:
 t=(ROOT/e['project']/e['file']).read_text(encoding='utf-8',errors='replace')
 if e['technology']==['CSS']:
  e['code']=e['breakdown'][0]
  km=re.search(r'@(?:-webkit-)?keyframes\s+([\w-]+)',e['code'])
  if km:e['keyframeName']=km[1]
 else:
  lines=t.splitlines();e['code']='\n'.join(lines[e['line']-1:e['endLine']])
  candidates=re.findall(r'''['"](\.[\w-]+(?:[ .>#:+][\w.># :+-]+)?)['"]''',e['code'])
  if candidates:e['selector']=candidates[0]
out=ROOT/'animation-library/research/audit-c.json';out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(json.dumps(dict(projects=projects,effects=effects),ensure_ascii=False,indent=2),encoding='utf-8')
print('PROJECTS',len(projects),'EFFECTS',len(effects),'FILES',sum(len(p['filesInspected']) for p in projects))
for p in NAMES: print(p,sum(e['project']==p for e in effects))
