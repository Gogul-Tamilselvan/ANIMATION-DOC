import pathlib,json
p=pathlib.Path('D:/SKILLS/gireesh/animation-library/research');verification=json.loads((p/'drape-verification.json').read_text('utf-8'));assert verification['passed'];a=json.loads((p/'audit-c.json').read_text('utf-8'))
for e in a['effects']:
 if e['project']=='vara-studio-main' and e['file']=='promo/src/lib/Drape.tsx':
  e['blockers']=[];e['exportName']='DenimDrape';e['previewRoute']='/p/vara-studio-main/drape-preview.html';e['previewRouteStatus']='verified-original-component';e['verificationStatus']='Browser verified: animated canvas pixels, deterministic seeking, play/pause/replay/seek controls,390px responsive layout, zero page errors.';e['verificationReference']='research/drape-verification.json';e['limitations']=['Procedural woven label uses browser font; original missing font assets remain a visual typography limitation.'];e['previewProps']=verification['props']
(p/'audit-c.json').write_text(json.dumps(a,ensure_ascii=False,indent=2),'utf-8');m=json.loads((p/'alternate-previews.json').read_text('utf-8'))
for item in m['mappings']:
 if item['project']=='vara-studio-main':
  item['proceduralDrape'].update(status='browser-verified-original-component',route='/p/vara-studio-main/drape-preview.html',routeImplemented=True,helper='scripts/build-drape-preview.mjs',verification='research/drape-verification.json')
(p/'alternate-previews.json').write_text(json.dumps(m,ensure_ascii=False,indent=2),'utf-8');print('Procedural drape status updated; photographic promo blockers retained.')
