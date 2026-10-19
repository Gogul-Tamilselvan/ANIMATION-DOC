/** Elastic pointer-hover product drift — fx-3773925dff53
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-3773925dff53","project":"velora-code-main","url":"/p/velora-code-main/","selector":".world-image img","trigger":"Scroll / pointer"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
