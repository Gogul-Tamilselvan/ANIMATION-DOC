/** Smoker approach and scene integration — fx-f4cb912141fb
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-f4cb912141fb","project":"-paradise-main","url":"/p/-paradise-main/","selector":"#world","trigger":"Component mount or source timeline clock"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
