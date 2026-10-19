/** // LAYOUT position: sticky; top: 0; // VISUAL background color: $main Color; border top: 2px solid $op White Color; // EFFECTS tra visual treatment — fx-e2cdc27a6bd2
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-e2cdc27a6bd2","project":"Minimalistic-main","url":"/p/Minimalistic-main/","selector":"// LAYOUT\n\tposition: sticky;\n\ttop: 0;\n\n\t// VISUAL\n\tbackground-color: $mainColor;\n\tborder-top: 2px solid $opWhiteColor;\n\n\t// EFFECTS\n\ttransform: none !important;\n\twill-change: auto !important;\n\n\t// SIZE\n\t@include adaptiveValue('padding-top', 24, 20);\n\n\t&:not(:last-child)","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
