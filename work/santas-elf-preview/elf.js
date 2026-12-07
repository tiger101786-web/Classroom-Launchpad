(async function () {
  const stage = document.querySelector('.stage');
  const part = id => document.getElementById(id);
  const rig=await mountElfRig(stage,'../../elf-pet/');
  const actions={idle:'Idle',hello:'Say hello',happy:'Happy eyes',blink:'Blink',talk:'Talk',paw:'Hand wave',inspect:'Lean left',wobble:'Sway',dance:'Dance',sleep:'Sleep',wake:'Wake and yawn'};
  const status=document.querySelector('output');
  function play(action){
    if(action==='sleep'||stage.dataset.state==='sleep')rig.update({visible:true,motion:true,asleep:action==='sleep'});
    rig.play(action);
    status.textContent=actions[action];
  }
  for(const [action,label] of Object.entries(actions)){
    const button=document.createElement('button');
    button.textContent=label;
    button.dataset.play=action;
    button.onclick=()=>play(action);
    part('actions').append(button);
  }
  stage.querySelector('button').onclick=()=>play(stage.dataset.state==='sleep'?'wake':'hello');
  part('size').onchange=e=>stage.classList.toggle('desktop',e.target.value==='Desktop');
  const observer=new MutationObserver(()=>{const pet=stage.querySelector('button');status.textContent=actions[pet.dataset.action||stage.dataset.state]||'Idle';});
  observer.observe(stage.querySelector('button'),{attributes:true,attributeFilter:['data-action','data-state']});
  rig.update({visible:true,motion:true});
  window.addEventListener('pagehide',e=>{if(!e.persisted){observer.disconnect();rig.destroy();}},{once:true});
})();
