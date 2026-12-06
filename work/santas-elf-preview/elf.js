(async function () {
  const stage = document.querySelector('.stage');
  const part = id => document.getElementById(id);
  const forearm=part('forearm'), wrist=part('wrist');
  const palm=part('palm'), curled=part('curled'), expression=part('expression'), expressionArea=part('expression-area');
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const seatedPose=part('seated-pose'), upper=part('pip-upper'), bend=part('bend');
  const cycle=part('seated-cycle'), cycleArt=cycle.querySelector('image');
  let activeCycle='', cycleTime=0;
  let speechTime=0, last=0, lift=0, wristTurn=0, lean=0, opacity=0, face=4;
  const rig=await mountBlackCatRig(stage,'Toymaker',{
    id:'pip',defaults:()=>({motion:true,asleep:false}),idleActions:['happy','inspect'],durations:{wobble:2.8,inspect:2.4},
    mount:()=>({
      draw(v){
        const now=performance.now(), dt=Math.min(.06,(now-last)/1000);last=now;
        const ease=1-Math.exp(-dt*17);
        const duration=v.action==='hello'?2.5:v.action==='paw'?1.65:0;
        const phase=duration?Math.min(1,v.elapsed/duration):0;
        const raised=smooth(phase/.33)*smooth((1-phase)/.30);
        lift+=(raised-lift)*ease;
        const waving=smooth((phase-.24)/.15)*smooth((.82-phase)/.15);
        wristTurn+=(waving*Math.sin(phase*Math.PI*8)*16-wristTurn)*ease;
        // All three pivots use the same painted elbow and wrist coordinates.
        // The cuff follows the forearm while the hand can turn independently.
        forearm.setAttribute('transform','rotate('+(112*(1-lift))+' 102 245)');
        wrist.setAttribute('transform','rotate('+wristTurn+' 109 209)');
        const opened=smooth((lift-.32)/.48);
        palm.setAttribute('opacity',opened);
        curled.setAttribute('opacity',1-opened);
        const gesture=v.action==='inspect'?-1:0;
        const tilt=gesture*Math.sin(Math.PI*Math.min(1,v.elapsed/2.4))**2;

        const dancing=stage.dataset.state==='dance', swaying=v.action==='wobble';
        const motion=dancing?'dance':swaying?'sway':'';
        if(motion!==activeCycle){
          // Each motion frame already contains its complete face. Clear any idle expression before switching layers.
          opacity=0;expression.setAttribute('opacity','0');
          activeCycle=motion;cycleTime=0;
          cycle.setAttribute('display',motion?'inline':'none');
          seatedPose.setAttribute('display',motion?'none':'inline');
          if(motion)cycleArt.setAttribute('href',motion+'-cycle.webp');
        }
        if(motion){
          const period=dancing?1.2:1.4;
          const t=dancing?cycleTime:v.elapsed;
          const frame=Math.floor(48*t/period)%48;
          cycle.setAttribute('viewBox',[(frame%8)*362,Math.floor(frame/8)*362,362,362].join(' '));
          cycleTime+=dt;
        }
        lean+=(tilt-lean)*(1-Math.exp(-dt*12));
        // Anchor the chest at the waist so the seated legs stay planted.
        upper.setAttribute('transform','translate(0 235) skewX('+(-lean*5)+') scale(1 '+(1+v.breath*.014)+') translate(0 -235)');
        if(Math.abs(lean)>.006){
          seatedPose.setAttribute('filter','url(#seated-motion)');
          bend.setAttribute('scale',String(50*lean));
        }else seatedPose.removeAttribute('filter');

        if(motion){speechTime=0;return;}
        let target=0, next=face;
        const talking=v.action==='talk'||(!v.action&&!v.sleeping&&!dancing&&v.mouth>.01);
        if(talking)speechTime+=dt;else speechTime=0;
        if(v.sleeping){next=10;target=1;}
        else if(v.yawn){next=11;target=Math.sin(Math.PI*Math.min(1,v.elapsed/3.5))**.7;}
        else if(talking){
          // Two gently paced syllables and a short closed-mouth pause.
          const syllable=speechTime%1.7;
          target=syllable<1.30?Math.sin(Math.PI*syllable/.65)**2*.83:0;
          next=7;
        }
        else if(!duration && v.smile>.01){next=5;target=v.smile;}
        else if(!duration && v.close>.01){next=4;target=v.close;}
        if(next!==face&&opacity>.05)target=0;
        else if(next!==face){face=next;expressionArea.setAttribute('mask',face>=10?'none':'url(#features)');expression.setAttribute('viewBox',[(face%4)*362,Math.floor(face/4)*362,362,362].join(' '));}
        opacity+=(target-opacity)*(1-Math.exp(-dt*28));
        expression.setAttribute('opacity',opacity<.008?0:opacity);
      },getState:()=>({lift,wristTurn,lean}),destroy(){}
    })
  });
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
