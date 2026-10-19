import {spawn} from 'node:child_process';import path from 'node:path';
const base=path.resolve(import.meta.dirname,'..');
// Audits and semantic dispositions are maintained research inputs. The scanner
// reopens source files; the builders only mutate the separate library folder.
const tasks=['scan.mjs','build.mjs','source-fonts.mjs','remote-fonts.mjs','dynamic-route-previews.mjs','build-drape-preview.mjs','build-extracted-primitives.mjs','build-template-components.mjs','reference-preview.mjs','ui-lab-previews.mjs','additional-component-previews.mjs','catalog.mjs'];
for(const task of tasks){console.log(`Running ${task}`);const status=await new Promise((resolve,reject)=>{const child=spawn(process.execPath,[path.join(base,'scripts',task)],{cwd:base,stdio:'inherit',windowsHide:true});child.on('error',reject);child.on('exit',resolve)});if(status!==0)throw Error(`${task} failed (${status})`)}
console.log('Rebuilt source previews and catalog. Run the browser verification scripts before asserting new changes work. Newly added source signals remain unresolved until audited.');
