/** Persistent system/time-based light-dark theme switch — fx-6f496a1c7639
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-6f496a1c7639","project":"Minimalistic-main","url":"/p/Minimalistic-main/","selector":"[data-anim-darklite-set]","trigger":"Theme/reset click or system color-scheme change"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
