/** Reversible video scrub transport — fx-641c483e98e1
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-641c483e98e1","project":"radhimaa-main","url":"/p/radhimaa-main/","selector":"","trigger":"Scroll / pointer / video playback"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
