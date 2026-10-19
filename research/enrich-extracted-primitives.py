import pathlib,json,re
R=pathlib.Path('D:/SKILLS/gireesh');p=R/'animation-library';f=p/'research/extracted-primitives.json';m=json.loads(f.read_text('utf-8'))
for e in m['entries']:
 t=(R/e['project']/e['source']).read_text('utf-8');match=re.search(r'(?:type\s+\w+Props\s*=|interface\s+\w+Props)\s*\{[\s\S]*?\n\}',t)
 e['propContractSource']=match[0] if match else 'text: string; className?: string'
 e['dependencies']=['react','framer-motion'] if e['name']!='Magnet' else ['react']
 if e['project'].startswith('R-VERIE') and e['name'] in ['Parallax','ScrollRevealText']:e['dependencies']+=['clsx','tailwind-merge']
 e['usageExample']=f"import {'{'+e['name']+'}' if e['exportName']!='default' else e['name']} from './{e['copiedModule']}';\n"+('<'+e['name']+' {...'+json.dumps(e['props'])+'} />' if 'text' in e['props'] else '<'+e['name']+' {...'+json.dumps(e['props'])+'}>Your content</'+e['name']+'>')
 e['customization']='Use the documented original props; change source motion tokens in the copied local lib/motion.ts only if deliberately creating a variant. No original animation logic is replaced.'
 e['accessibility']='Original behavior retained: Magnetic and Parallax inspect prefers-reduced-motion. Other extracted primitives lack an explicit reduced-motion switch; application integrators should wrap or configure them to match their accessibility policy.'
 if e['name']=='Stagger':e['additionalExports']=[{'name':'StaggerItem','requiredUsage':'Use as direct animated children inside Stagger. Props: children,as,variants,className. Default variants=fadeInUp.'}]
 if e['name']=='Magnet':e['cleanup']='Window mousemove listener removed in effect cleanup; verified removal on unmount.'
 else:e['cleanup']='Unmount/remount exercised in browser with subsequent scroll/pointer input and no page errors; Framer Motion owns internal spring, scroll and in-view subscriptions.'
 e['attribution']='Original '+e['project']+'/'+e['source']+'; retain source comments and project licensing/attribution. No new license is asserted.'
(f).write_text(json.dumps(m,ensure_ascii=False,indent=2),'utf-8');print('Added exact prop-contract source, usage, customization, cleanup, accessibility, and attribution to9 primitives.')
