/** // The incoming copy is stacked out of flow directly over the outgoing one, // so the element's height never changes and nothing r visual treatment — fx-222f6bffb59f
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-222f6bffb59f","project":"jagadeeswar-reddy-kannam-main","url":"/p/jagadeeswar-reddy-kannam-main/","selector":"// The incoming copy is stacked out of flow directly over the outgoing one,\n\t// so the element's height never changes and nothing reflows. It is fully\n\t// opaque so the label settles as an exact copy of what left.\n\t.block:nth-child(2)","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
