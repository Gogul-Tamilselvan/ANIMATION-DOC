import json,pathlib
p=pathlib.Path('D:/SKILLS/gireesh/animation-library/research');a=json.loads((p/'audit-c.json').read_text('utf-8'));n=0
exports={'Opening.tsx':'Intro','Ribbon.tsx':'Ribbon','Edits.tsx':'DenimEdit','Finale.tsx':'ColourMenu'}
fx={'RGB':'rgbSplit','shake':'Shake','flash':'Flash','grain':'Grain','HUD':'Hud','cursor':'Cursor','confetti':'Confetti','tape':'Tape'}
for e in a['effects']:
 if e['project']!='vara-studio-main' or not e['file'].startswith('promo/src/'):continue
 n+=1;e['alternatePreviewMapping']='research/alternate-previews.json';e['previewRouteStatus']='alternate-route-required';e['blockers']=[]
 if '/scenes/' in e['file']:
  e['exportName']=exports.get(e['file'].split('/')[-1]);e['blockers']=['The original promo/public directory is intentionally absent (promo/README.md): product photographs, Editorial/Interface font files, noise.png and soundtrack.wav are not committed. The website dist/assets directory is absent too.','Primary website route does not render this Remotion scene. A dedicated @remotion/player route with900-frame composition or correct SceneStart context is required; exact source exports/ranges are mapped in research/alternate-previews.json.']
 elif e['file'].endswith('fx.tsx'):
  e['exportName']=next((value for key,value in fx.items() if key.lower() in e['name'].lower()),None)
  e['blockers']=['A dedicated Remotion Player preview must render this original export; the primary website route contains a different implementation. Exact props and visible frame ranges are in research/alternate-previews.json.','fx.tsx performs top-level @remotion/fonts loading of three missing original font files; restore compatible originals or explicitly mark fallback-font rendering.']
  if e['exportName']=='Grain':e['blockers'].append('Exact original noise.png is missing. Grain visual fidelity cannot be verified without the source texture.')
 elif e['file'].endswith('Drape.tsx'):
  e['exportName']='DenimDrape';e['blockers']=['The original procedural component can run without photographic assets, but requires its own Remotion Player route. Primary website route does not render this frame-driven variant. Exact required top/bottom props and defaults are mapped in research/alternate-previews.json.']
(p/'audit-c.json').write_text(json.dumps(a,ensure_ascii=False,indent=2),'utf-8');print('Annotated',n,'promo entries with concrete alternate-route and asset limitations.')
