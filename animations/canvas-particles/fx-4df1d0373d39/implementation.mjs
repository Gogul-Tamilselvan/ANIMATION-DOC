/** Underwater drifting light shafts and breathing glow — fx-4df1d0373d39
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-4df1d0373d39","project":"HABU--main","url":"/p/HABU--main/","selector":"[data-hero=\"glow\"]","trigger":"Mount; continuous ambient timeline"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
