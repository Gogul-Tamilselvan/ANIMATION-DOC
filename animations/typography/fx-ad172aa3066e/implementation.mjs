/** // The incoming copy is stacked out of flow directly over the outgoing one, // so the element's height never changes and nothing r visual treatment — fx-ad172aa3066e
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-ad172aa3066e","project":"Minimalistic-main","url":"/p/Minimalistic-main/","selector":"// The incoming copy is stacked out of flow directly over the outgoing one,\n\t// so the element's height never changes and nothing reflows. It is fully\n\t// opaque so the label settles as an exact copy of what left.\n\t.block:nth-child(2)","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
