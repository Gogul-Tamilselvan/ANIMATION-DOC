/** #grain animation — fx-fe518aac8b9e
 * Preserves original context. Isolated extraction is not certified. */
import {mountOriginalScene} from '../../../components/original-scene.mjs';
export const config={"id":"fx-fe518aac8b9e","project":"GoT-main","url":"/p/GoT-main/","selector":"#grain","trigger":"Continuous / element mounted"};
export default function mount(container,options={}){return mountOriginalScene(container,{...config,...options});}
