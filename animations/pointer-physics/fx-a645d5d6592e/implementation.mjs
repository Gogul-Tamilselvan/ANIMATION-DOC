/** Photographic plate pan, zoom and pointer lean — fx-a645d5d6592e
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-a645d5d6592e","project":"a-small-idea-main","url":"/p/a-small-idea-main/","selector":".plate","trigger":"Pointer interaction; see the original event handlers"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
