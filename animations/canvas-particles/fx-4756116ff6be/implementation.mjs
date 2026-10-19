/** Mission-complete floating frame and additive title glow — fx-4756116ff6be
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-4756116ff6be","project":"HABU--main","url":"/p/HABU--main/","selector":"[data-footer=\"title-glow\"]","trigger":"Ambient time"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
