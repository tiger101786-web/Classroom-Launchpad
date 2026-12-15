window.shepherdDefaults=()=>({skin:'Classic',name:'Ranger',bedColor:'teal',collar:'classic',nameplate:true,platform:true,motion:true,size:'medium',asleep:false});
const dogMarkup=(id,label)=>`<svg viewBox="0 0 540 635" role="img" aria-label="Seated ${label}"><image id="${id}-bed" href="shepherd-pet/bed.webp" x="28" y="409" width="484" height="165" preserveAspectRatio="none"/><g transform="translate(${id==="boston"?31:25} 10)"><image id="${id}-still" class="shepherd-fallback" href="${id}-pet/neutral.webp" width="512" height="512"/><foreignObject width="512" height="512"><canvas width="768" height="768" style="width:512px;height:512px"></canvas></foreignObject><image id="${id}-collar" x="155" y="224" width="140" height="50"/><g id="${id}-face"></g><g class="shepherd-effects" aria-hidden="true" pointer-events="none" transform="translate(29 49) scale(.55)" font-family="Arial, sans-serif" font-weight="bold"><g class="shepherd-notes" font-size="140" text-anchor="middle" fill="#a81747" stroke="#fff1cf" stroke-width="7" paint-order="stroke"><g transform="translate(55 350) scale(0.733652312599681)"><text style="animation-delay:0s">♪</text></g><g transform="translate(715 330) scale(0.733652312599681)"><text style="animation-delay:-0.6s">♫</text></g><g transform="translate(75 120) scale(0.733652312599681)"><text style="animation-delay:-1.2s">♫</text></g><g transform="translate(695 110) scale(0.733652312599681)"><text style="animation-delay:-1.8s">♪</text></g></g><g class="shepherd-zs" transform="translate(25 0)"><text x="555" y="220" font-size="32">Z</text><text x="600" y="165" font-size="40">Z</text><text x="635" y="100" font-size="48">Z</text></g></g></g><g id="${id}-tag"><image href="shepherd-pet/tag.webp" x="93" y="525" width="354" height="106" preserveAspectRatio="none"/><text id="${id}-plate" x="270" y="578" dominant-baseline="middle" text-anchor="middle" fill="#422813" font-family="Georgia" font-weight="bold" font-size="40">Ranger</text></g></svg>`;
window.bostonDefaults=()=>({skin:'Classic',name:'Benny',bedColor:'burgundy',nameplate:true,platform:true,motion:true,size:'medium',asleep:false});
function mountDogRig(host,skin,id,defaults){
  return mountBlackCatRig(host,skin,{
    id,defaults,firstIdle:1.2,durations:{pant:2.8},
    idleActions:['pant','ears','tail','pant','happy','nose','paw'],
    async mount(canvas){
      const parts=await Promise.all(['body','left','right','tail'].map(async part=>{
        const image=new Image();image.src=id+'-pet/'+part+'.webp';await image.decode();return image;
      }));
      return (id==='boston'?createBostonRig:createShepherdRig)(canvas,...parts);
    }
  });
}
window.createShepherdPet=(change,customize)=>createDogPet(change,customize,'shepherd','German Shepherd',shepherdDefaults);
window.createBostonPet=(change,customize)=>createDogPet(change,customize,'boston','Boston Terrier',bostonDefaults);
function createDogPet(onChange,onCustomize,id,label,defaults){
 'use strict';
 const host=document.createElement('div');host.className=id+'-companion';host.hidden=true;
 host.innerHTML='<button type="button" class="pet-button" aria-label="Open '+label+' controls. Drag to move.">'+deferPetArtwork(dogMarkup(id,label))+'</button><div class="'+id+'-speech" role="status" hidden></div>';
 document.body.append(host);
 const pet=host.querySelector('.pet-button'),speech=host.querySelector('.'+id+'-speech');
 let preferences=defaults(),visible=false,hidden=false,radio=false,account='',position=null,drag=null,suppress=false,rig=null,pending=null,speaking=false,disposed=false;
 const positionKey=()=> id+'-position:'+account;
 function place(){if(host.hidden||host.closest('.pet-studio'))return;const b=pet.getBoundingClientRect();host.style.left=Math.max(8,Math.min(position?.x??innerWidth-b.width-34,innerWidth-b.width-8))+'px';host.style.top=Math.max(8,Math.min(position?.y??innerHeight*.48-90,innerHeight-b.height-8))+'px';}
 function fitName(){const label=host.querySelector('#'+id+'-plate');label.textContent=preferences.name;label.style.fontSize='40px';const width=label.getComputedTextLength();if(width>205)label.style.fontSize=(40*205/width)+'px';}
 function ensureRig(){if(rig||pending||host.hidden||disposed)return;pending=mountDogRig(host,preferences.skin,id,defaults).then(value=>{if(disposed){value.destroy();return;}rig=value;host.dataset.ready='true';refresh();rig.setSpeaking(speaking);}).catch(error=>{host.dataset.ready='error';console.warn(label+' animation could not load:',error.message);}).finally(()=>{pending=null;});}
 function refresh(){host.hidden=!visible||hidden;host.dataset.size=preferences.size;
  const height=preferences.platform?(preferences.nameplate?635:565):530;
  host.style.setProperty('--shepherd-ratio','540 / '+height);pet.querySelector('svg').setAttribute('viewBox','0 0 540 '+height);
  const bed=host.querySelector('#'+id+'-bed');
  bed.style.display=preferences.platform?'':'none';

  host.querySelector('#'+id+'-tag').style.display=preferences.platform&&preferences.nameplate?'':'none';
  pet.setAttribute('aria-label',preferences.asleep?'Wake '+label+'. Drag to move.':'Open '+label+' controls. Drag to move.');
  pet.querySelector('svg').setAttribute('aria-label',label+' companion');
  if(!host.hidden){
    const color=Object.hasOwn(shepherdBeds,preferences.bedColor)?preferences.bedColor:'teal';
    const url='shepherd-pet/bed'+(color==='teal'?'':'-'+color)+'.webp';
    if(bed.hasAttribute('data-pet-href'))bed.setAttribute('data-pet-href',url);
    else if(bed.getAttribute('href')!==url)bed.setAttribute('href',url);
    const collar=host.querySelector('#'+id+'-collar');
    if(id==='boston'||preferences.collar==='classic'||!Object.hasOwn(shepherdCollars,preferences.collar))collar.removeAttribute('href');
    else {
      const patch='shepherd-pet/collar-'+preferences.collar+'.webp';
      if(collar.getAttribute('href')!==patch)collar.setAttribute('href',patch);
    }
    loadPetArtwork(host);fitName();ensureRig();
  }
  speech.hidden=true;
  rig?.update({...preferences,radio,visible:!host.hidden});place();
 }
 const announce=message=>{if(host.hidden||host.closest('.pet-studio')||preferences.asleep)return;window.PetSpeech?.say(host,message);};
 function click(){if(suppress){suppress=false;return;}if(preferences.asleep){preferences={...preferences,asleep:false};refresh();onChange({...preferences});}else onCustomize?.();}
 function pointerDown(e){if(e.button!==0||host.closest('.pet-studio'))return;const b=pet.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:b.left,top:b.top,moved:false};pet.setPointerCapture(e.pointerId);}
 function pointerMove(e){if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<6)return;drag.moved=true;position={x:drag.left+dx,y:drag.top+dy};place();}
 function pointerEnd(e){if(!drag||e.pointerId!==drag.id)return;suppress=drag.moved;if(drag.moved)try{localStorage.setItem(positionKey(),JSON.stringify(position));}catch{}drag=null;}
 function keyDown(e){if(host.closest('.pet-studio'))return;const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(!d)return;e.preventDefault();const b=pet.getBoundingClientRect();position={x:b.left+d[0],y:b.top+d[1]};place();try{localStorage.setItem(positionKey(),JSON.stringify(position));}catch{}}
 function speechChanged(e){speaking=Boolean(e.detail?.speaking);rig?.setSpeaking(speaking);}
 pet.addEventListener('click',click);pet.addEventListener('pointerdown',pointerDown);pet.addEventListener('pointermove',pointerMove);pet.addEventListener('pointerup',pointerEnd);pet.addEventListener('pointercancel',pointerEnd);pet.addEventListener('keydown',keyDown);host.addEventListener('pet-speech-change',speechChanged);window.addEventListener('resize',place);
 return {host,play(name){rig?.play(name);if(['hello','greet','excited'].includes(name)&&!host.closest('.pet-studio'))announce('Hello! I’m '+preferences.name+'. Ready to explore?');},speak(){rig?.setSpeaking(true);},announce,
 update(value){if(account!==value.account){account=value.account;position=null;hidden=false;rig?.reset();try{const stored=JSON.parse(localStorage.getItem(positionKey())||'null');if(Number.isFinite(stored?.x)&&Number.isFinite(stored?.y))position=stored;}catch{}}preferences={...defaults(),...value.preferences};visible=value.visible;radio=value.radio;refresh();},
 show(){hidden=false;refresh();},hide(){hidden=true;speaking=false;rig?.setSpeaking(false);refresh();},reset(){position=null;try{localStorage.removeItem(positionKey());}catch{}place();},refresh,
 destroy(){disposed=true;rig?.destroy();pet.removeEventListener('click',click);pet.removeEventListener('pointerdown',pointerDown);pet.removeEventListener('pointermove',pointerMove);pet.removeEventListener('pointerup',pointerEnd);pet.removeEventListener('pointercancel',pointerEnd);pet.removeEventListener('keydown',keyDown);host.removeEventListener('pet-speech-change',speechChanged);window.removeEventListener('resize',place);host.remove();}
 };
};
