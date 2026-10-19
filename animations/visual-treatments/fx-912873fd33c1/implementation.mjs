/** .story *, .story *::before, .story *::after visual treatment — fx-912873fd33c1
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-912873fd33c1","project":"GIRL-main","url":"/p/GIRL-main/","selector":".story *, .story *::before, .story *::after","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
