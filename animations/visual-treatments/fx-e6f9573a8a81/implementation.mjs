/** .behind.is lit .behind scene, .behind.is lit .behind wall, .behind.is lit .behind rail, .behind.is lit .behind foot visual treatment — fx-e6f9573a8a81
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-e6f9573a8a81","project":"GIRL-main","url":"/p/GIRL-main/","selector":".behind.is-lit .behind__scene,\n.behind.is-lit .behind__wall,\n.behind.is-lit .behind__rail,\n.behind.is-lit .behind__foot","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
