window.elfDefaults=()=>({skin:'Toymaker',bench:'workshop',toy:'train',name:'Pip',platform:true,nameplate:true,motion:true,size:'medium',asleep:false});
window.createElfPet=function(onChange,onCustomize){
 'use strict';
 const host=document.createElement('div');host.className='elf-companion';host.hidden=true;
 host.innerHTML='<button type="button" class="pet-button" aria-label="Open Workshop Elf controls. Drag to move.">'+elfMarkup()+'</button><div class="elf-speech" role="status" hidden></div>';
 document.body.append(host);
 const pet=host.querySelector('.pet-button'),speech=host.querySelector('.elf-speech');
 let preferences=elfDefaults(),visible=false,hidden=false,radio=false,account='',position=null,drag=null,suppress=false,rig=null,pending=null,speaking=false,disposed=false;
 const positionKey=()=> 'elf-position:'+account;
 function place(){if(host.hidden||host.closest('.pet-studio'))return;const b=pet.getBoundingClientRect();host.style.left=Math.max(8,Math.min(position?.x??innerWidth-b.width-34,innerWidth-b.width-8))+'px';host.style.top=Math.max(8,Math.min(position?.y??innerHeight*.48-90,innerHeight-b.height-8))+'px';}
 function fitName(){
   const label=host.querySelector('#workshop-name');
   label.textContent=preferences.name?.trim() || 'Pip';label.style.fontSize='23px';
   const width=label.getComputedTextLength();
   if(width>123)label.style.fontSize=(23*123/width)+'px';
 }
 function ensureRig(){if(rig||pending||host.hidden||disposed)return;pending=mountElfRig(host).then(value=>{if(disposed){value.destroy();return;}rig=value;host.dataset.ready='true';refresh();rig.setSpeaking(speaking);}).catch(error=>{host.dataset.ready='error';console.warn('Workshop Elf animation could not load:',error.message);}).finally(()=>{pending=null;});}
 function refresh(){host.hidden=!visible||hidden;host.dataset.size=preferences.size;
  const {skin,bench,toy}=preferences;
  host.dataset.elfSkin=skin;
  host.dataset.elfToy=toy;
  const original=bench==='workshop';
  host.querySelector('#pip-original-bench').setAttribute('display',original?'inline':'none');
  const alternate=host.querySelector('#pip-alternate-bench');
  alternate.setAttribute('display',original?'none':'inline');
  if(!original){
    const candy=bench==='candy-cane';
    alternate.setAttribute('href','elf-pet/wardrobe/'+bench+'.webp?v=2');
    alternate.setAttribute('y',candy?'278':'309');
    alternate.setAttribute('height',candy?'180':'135');
  }
  host.querySelector('#workshop-name').setAttribute('y',original?'434':bench==='candy-cane'?'410':'414');
  if(!host.hidden)updateElfPoseLayers(host,skin,toy);
  const height=preferences.platform?459:380;
  host.style.setProperty('--elf-ratio','416 / '+height);
  pet.querySelector('svg').setAttribute('viewBox','-28 0 416 '+height);
  host.querySelector('#elf-platform').style.display=preferences.platform?'':'none';
  host.querySelector('#workshop-name').style.display=preferences.platform && preferences.nameplate!==false?'':'none';
  if(!host.hidden){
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
 update(value){if(account!==value.account){account=value.account;position=null;hidden=false;rig?.reset();try{const stored=JSON.parse(localStorage.getItem(positionKey())||'null');if(Number.isFinite(stored?.x)&&Number.isFinite(stored?.y))position=stored;}catch{}}preferences={...elfDefaults(),...value.preferences};visible=value.visible;radio=value.radio;refresh();},
 show(){hidden=false;refresh();},hide(){hidden=true;speaking=false;rig?.setSpeaking(false);refresh();},reset(){position=null;try{localStorage.removeItem(positionKey());}catch{}place();},refresh,
 destroy(){disposed=true;rig?.destroy();pet.removeEventListener('click',click);pet.removeEventListener('pointerdown',pointerDown);pet.removeEventListener('pointermove',pointerMove);pet.removeEventListener('pointerup',pointerEnd);pet.removeEventListener('pointercancel',pointerEnd);pet.removeEventListener('keydown',keyDown);host.removeEventListener('pet-speech-change',speechChanged);window.removeEventListener('resize',place);host.remove();}
 };
};
