# Product source-to-gallery shared-image flight

ID: fx-4acbff8791d5

## Visual preview
[Open the original live scene](/p/varasaree-main/). Trigger: Product card click. Target: .opening-plane. Status: target absent in tested states.

## Description
Product plane flies from source card through center hold offsets.33/.49 to destination over1350ms. Companion ghost planes fan with1450+i60ms; dialog background shifts1200ms and details rise650ms.

Record type: motion / transition. Category: Transitions / Page transitions.

## Original source and attribution
[varasaree-main/dist/app.js:50](../source-references/varasaree-main/dist/app.js) (through line 110). Original project metadata and licensing files are retained in source-references/varasaree-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, Web Animations API

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/varasaree-main/ on the library server. To reuse the exact scene in another site, copy public/projects/varasaree-main, source-references/varasaree-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Product plane flies from source card through center hold offsets.33/.49 to destination over1350ms. Companion ghost planes fan with1450+i60ms; dialog background shifts1200ms and details rise650ms.

Source conditions: []
Related files: dist/styles.css

## Reusable implementation
[Context player](../animations/transitions/fx-4acbff8791d5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-4acbff8791d5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function animateProductOpening(p,sourceRect,previousTone){
 const sequence=++openingSequence;
 for(const old of productDialog.querySelectorAll('.opening-plane'))old.remove();
 const gallery=productDialog.querySelector('.product-gallery');
 const support=productDialog.querySelector('.product-support');
 const details=productDialog.querySelector('.product-details');
 const nav=productDialog.querySelector('.product-scene-nav');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const target=gallery.getBoundingClientRect();
 const w=innerWidth,h=innerHeight,mobile=w<=700;
 const source=sourceRect&&sourceRect.width>1?sourceRect:{left:w*.43,top:h*.38,width:w*.14,height:h*.25};
 const centre={left:w*(mobile?.37:.45),top:h*.35,width:w*(mobile?.26:.12),height:h*.3};
 const box=r=>({left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
 gallery.style.visibility='hidden';support.style.opacity='0';details.style.opacity='0';nav.style.opacity='0';
 productDialog.animate([{backgroundColor:previousTone},{backgroundColor:sceneTones[p.id]}],{duration:1200,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
 const planes=[];
 for(let i=2;i>=0;i--){
  const plane=document.createElement('div');plane.className='opening-plane';
  plane.innerHTML=`<img src="assets/${p.image}.webp" alt="">`;
  plane.style.zIndex=String(80-i);productDialog.append(plane);planes.push(plane);
  if(i===0){
   const anim=plane.animate([{...box(source),offset:0},{...box(centre),offset:.33},{...box(centre),offset:.49},{...box(target),offset:1}],{duration:1350,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
   anim.finished.then(()=>{if(sequence!==openingSequence)return;gallery.style.visibility='';plane.remove();}).catch(()=>{});
  }else{
   const destination=i===1?support.querySelector('.product-support-top').getBoundingClientRect():support.querySelector('.product-support-detail').getBoundingClientRect();
   plane.animate([{...box(source),opacity:0,offset:0},{...box({...centre,top:centre.top+i*55}),opacity:1,offset:.34},{...box({...centre,top:centre.top+i*75}),opacity:1,offset:.53},{...box(destination),opacity:1,offset:.93},{...box(destination),opacity:0,offset:1}],{duration:1450+i*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}).finished.then(()=>plane.remove()).catch(()=>{});
  }
 }
 const fadeIn=(el,delay)=>{el.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});el.style.opacity='';};
 fadeIn(support,1100);fadeIn(details,1000);fadeIn(nav,1000);
}
function addToBag(){if(!activeProduct)return;const item=bag.find(x=>x.id===activeProduct.id);if(item)item.quantity=Math.min(20,item.quantity+quantity);else bag.push({id:activeProduct.id,quantity});sync();closeDialog(productDialog);renderBag();openDialog(bagDialog);}
function renderBag(){
 const total=bag.reduce((n,x)=>n+byId(x.id).price*x.quantity,0);$('#bag-title-count').textContent=`(${bag.reduce((n,x)=>n+x.quantity,0)})`;
 $('#bag-content').innerHTML=bag.length?bag.map(x=>{const p=byId(x.id);return `<article class="bag-item"><button data-product="${p.id}" aria-label="View ${p.name}"><img src="assets/${p.image}.webp" alt="${p.name}"></button><div><h3>${p.name}</h3><p>${p.weave} / ${p.colour}</p><p>${money(p.price*x.quantity)}</p><div class="bag-item-controls"><div class="quantity"><button data-bag-change="${p.id}" data-delta="-1" aria-label="Decrease ${p.name} quantity">−</button><span>${x.quantity}</span><button data-bag-change="${p.id}" data-delta="1" aria-label="Increase ${p.name} quantity">+</button></div><button data-remove="${p.id}">Remove</button></div></div></article>`}).join('')+`<div class="bag-total"><span>Subtotal</span><span>${money(total)}</span></div><p class="bag-note">Illustrative prices. This is a concept store; no payment or order will be processed.</p><button class="primary-button" data-action="checkout">Review your selection <span>↗</span></button><button class="product-save" data-shop="All">Continue exploring</button>`:`<div class="bag-empty"><span class="eyebrow">A STORY WAITING TO BE WORN</span><h3>Your bag is empty.</h3><p>Find a drape that feels like you.</p><button class="primary-button" data-shop="All">Explore the collection <span>↗</span></button></div>`;
 sync();
}
function showInfo(type){
 const content={
  care:['CARE, WITH INTENTION','A little care.<br>A lasting story.','Always follow the care label supplied with your garment. A real silk, zari or embroidered saree may require specialist cleaning.','Store garments clean and dry, away from direct sunlight. For specific cleaning and ironing instructions, consult the garment maker.'],
  delivery:['DELIVERY & RETURNS','The details,<br>before the drape.','VĀRA is an independent brand concept. Its catalogue, imagery and prices are illustrative. No stock, shipping, returns or payment service is connected.','The bag and wishlist let you explore the shopping experience. Nothing you add here places a real order.'],
  concept:['THE VĀRA CONCEPT','Rooted in India.<br>Woven for the world.','VĀRA is a proposed Indian saree house, created as an interactive fashion experience. It celebrates silk, cotton, festive colour and contemporary draping.','This is an illustrative catalogue with AI-generated editorial imagery and example prices. Regional weave names describe the creative direction; no material authenticity, provenance or inventory is certified.'],
  checkout:['YOUR CURATED SELECTION','A beautiful<br>beginning.','Your selection is saved in this browser. This concept is ready to demonstrate the shopping journey, but purchases are not enabled.','No payment has been collected and no order has been placed.']
 }[type];if(!content)return;
 $('#info-content').innerHTML=`<span class="eyebrow">${content[0]}</span><h2>${content[1]}</h2><p>${content[2]}</p><p>${content[3]}</p>${type==='checkout'?`<div class="bag-total"><span>${bag.reduce((n,x)=>n+x.quantity,0)} drapes</span><span>${money(bag.reduce((n,x)=>n+byId(x.id).price*x.quantity,0))}</span></div>`:''}<button class="text-link" data-close>Back to exploring <span>↗</span></button>`;openDialog($('#info-dialog'));
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 if(el.hasAttribute('data-close')){const dialog=el.closest('dialog');if(dialog)closeDialog(dialog);return;}
 if(el.dataset.shop!==undefined){openShop(el.dataset.shop);return;}
 if(el.dataset.product){openProduct(el.dataset.product,el);return;}
 if(el.dataset.wish){toggleWishlist(el.dataset.wish);return;}
 if(el.dataset.saveProduct){toggleWishlist(el.dataset.saveProduct);return;}
 if(el.dataset.category){currentCategory=el.dataset.category;currentSub='';renderShop();return;}
 if(el.dataset.sub){currentSub=currentSub===el.dataset.sub?'':el.dataset.sub;renderShop();return;}
 if(el.dataset.quantity){quantity=Math.min(20,Math.max(1,quantity+Number(el.dataset.quantity)));$('#product-quantity').textContent=quantity;$('#add-to-bag span').textContent=money(activeProduct.price*quantity)+' ↗';return;}
 if(el.dataset.bagChange){const item=bag.find(x=>x.id===el.dataset.bagChange);if(item){item.quantity=Math.min(20,item.quantity+Number(el.dataset.delta));bag=bag.filter(x=>x.quantity>0);renderBag()}return;}
 if(el.dataset.remove){bag=bag.filter(x=>x.id!==el.dataset.remove);renderBag();return;}
 if(el.dataset.info){showInfo(el.dataset.info);return;}
 switch(el.dataset.action){case 'search':openShop('All',false,true);break;case 'wishlist':openShop('All',true);break;case 'bag':renderBag();openDialog(bagDialog);break;case 'menu':openDialog($('#menu-dialog'));break;case 'checkout':showInfo('checkout');break;}
 if(el.id==='add-to-bag')addToBag();
```

## Customization
- `duration:1200`
- `duration:1350`
- `duration:1450+i*60`
- `duration:650`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-4acbff8791d5/SKILL.md).
