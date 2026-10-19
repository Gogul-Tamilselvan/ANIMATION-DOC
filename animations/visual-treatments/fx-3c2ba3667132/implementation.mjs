/** // LAYOUT display: flex; align items: center; justify content: center; // SIZE @include adaptive Value('width', 50, 30); @include  visual treatment — fx-3c2ba3667132
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-3c2ba3667132","project":"jagadeeswar-reddy-kannam-main","url":"/p/jagadeeswar-reddy-kannam-main/","selector":"// LAYOUT\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: center;\n\n\t// SIZE\n\t@include adaptiveValue('width', 50, 30);\n\t@include adaptiveValue('height', 60, 40);\n\n\t// EFFECTS\n\ttransform: rotate(90deg);\n\ttransition: transform 1s cubic-bezier(0.075, 0.82, 0.165, 1);\n\n\t&.active","trigger":"Mount, timeline, or component state"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
