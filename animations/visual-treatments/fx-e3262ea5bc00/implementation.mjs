/** [data state] [data in], [data state] .rail rule, [data state] .secnav track, [data state] .secnav dot, [data state] .secnav list a visual treatment — fx-e3262ea5bc00
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-e3262ea5bc00","project":"GIRL-main","url":"/p/GIRL-main/","selector":"[data-state] [data-in],\n  [data-state] .rail__rule,\n  [data-state] .secnav__track,\n  [data-state] .secnav__dot,\n  [data-state] .secnav__list a[aria-current]::after,\n  [data-state] .bts__rule","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
