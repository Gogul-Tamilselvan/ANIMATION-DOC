/** Invitation complete cinematic interaction engine — fx-e942083ad72f
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-e942083ad72f","project":"a-small-idea-main","url":"/p/a-small-idea-main/","selector":"#sAsk, #afterAmb, #loader, #meta, #askDates, #tWhen, #cursor, .cursor__dot, .cursor__ring, #cursorLabel, .wi, .plate__pan","trigger":"User click, tap, or press"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
