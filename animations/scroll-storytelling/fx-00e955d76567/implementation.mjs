/** main · ambience (only if an audio asset exists) — fx-00e955d76567
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-00e955d76567","project":"GoT-main","url":"/p/GoT-main/","selector":".nav-audio","trigger":"Scroll position / viewport progression"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
