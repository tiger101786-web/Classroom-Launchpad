// Additional painted space above Pip keeps tall costume headpieces in frame.
const elfHeadroom = skin => (skin === 'rudolph' || skin === 'frosty') ? 46 : 0;

function updateElfPoseLayers(host,skin,toy){
  // The pose definitions are reused by the breathing, hand and expression layers.
  const key=skin+'/'+toy;
  if(host.dataset.poseWardrobe===key)return;
  host.dataset.poseWardrobe=key;
  const skinRoot=skin==='Toymaker'?'elf-pet/':'elf-pet/wardrobe/'+skin+'/';
  const shelf=skin==='shelf-elf';
  const pad=elfHeadroom(skin), height=362+pad;
  host.querySelector('#cel').setAttribute('overflow',pad?'visible':'hidden');
  const clip=host.querySelector('#pip-upper-clip rect');
  clip.setAttribute('y',-pad);
  clip.setAttribute('height',194+pad);
  const cycle=host.querySelector('#seated-cycle'), canvas=cycle.querySelector('canvas');
  cycle.setAttribute('y',-pad);
  cycle.setAttribute('height',height);
  if(canvas.height!==height)canvas.height=height;
  const cuff=host.querySelector('#wave-cuff-art');
  cuff.setAttribute('href',skinRoot+'wave-cuff.webp?v=5');
  if(shelf)cuff.removeAttribute('clip-path');
  else cuff.setAttribute('clip-path','url(#cuff)');
  host.querySelector('#clear-rest-hand').setAttribute('display',shelf?'none':'inline');
  if(shelf){
    host.querySelector('#shelf-release-body').setAttribute('href',skinRoot+'wave-release.webp');
    const prop=host.querySelector('#shelf-release-toy');
    if(toy==='train')prop.removeAttribute('href');
    else prop.setAttribute('href','elf-pet/wardrobe/'+toy+'/wave-release.webp');
  }
  for(const id of ['rest-art','released-art','resting-art','expression']){
    const pose=host.querySelector('#'+id), original=pose.querySelector('image');
    for(const layer of pose.querySelectorAll('.elf-costume-layer'))layer.remove();
    const poses=id==='resting-art'?'resting-poses':'workshop-poses';
    const rows=id==='resting-art'?1:3;
    const column=id==='released-art'?362:0;
    const row=id==='expression'?Math.round(Number(pose.getAttribute('viewBox').split(' ')[1])/Number(pose.getAttribute('height'))):0;
    const left=id==='expression'?pose.getAttribute('viewBox').split(' ')[0]:column;
    pose.setAttribute('y',-pad);
    pose.setAttribute('height',height);
    pose.setAttribute('viewBox',[left,row*height,362,height].join(' '));
    original.setAttribute('height',rows*height);
    original.removeAttribute('data-pet-href');
    original.setAttribute('href',skinRoot+poses+'.webp'+(skin==='Toymaker'?'':skin==='rudolph'?'?v=plush3':skin==='frosty'?'?v=frosty-face4':'?v=uniform8'));
    if(toy!=='train' && id!=='expression'){
      const layer=document.createElementNS(pose.namespaceURI,'image');
      layer.setAttribute('class','elf-costume-layer');
      layer.setAttribute('width',original.getAttribute('width'));
      layer.setAttribute('height',rows*362);
      layer.setAttribute('y',pad);
      layer.setAttribute('href','elf-pet/wardrobe/'+toy+'/'+poses+'.webp?v=5');
      pose.append(layer);
    }
  }
}

async function mountElfRig(stage, assetRoot="elf-pet/"){
  const part=id=>stage.querySelector('#'+id);
  const forearm=part('forearm'), wrist=part('wrist');
  const palm=part('palm'), curled=part('curled'), expression=part('expression');
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const seatedPose=part('seated-pose'), basePose=part('pip-base'), restingArt=part('resting-art'), awakeDetails=part('pip-awake-details');
  const cycle=part('seated-cycle'), waveArm=part('pip-wave-arm');
  const context=cycle.querySelector('canvas').getContext('2d');
  const wakeDuration=2.15;
  const sheets=new Map();
  let paintedFrame=-1, wakingFromSleep=false;
  function sheetFor(motion,style=''){
    const key=style+'/'+motion;
    if(sheets.has(key))return sheets.get(key);
    const image=new Image();
    const sheet={image,ready:false};
    const file=motion==='seated'?'seated-toy.webp':motion+'-cycle.webp';
    const updated=style==='nutcracker';
    const revision=style==='rudolph'?'?v=plush3':style==='frosty'?'?v=frosty-face4':(motion==='dance'||motion==='sway')?'?v=chest9':updated?'?v=jointed8':motion!=='wake'?'?v=steady5':style?'?v=gesture4':'?v=20261207-yawn-sleeve';
    image.src=assetRoot+(style?'wardrobe/'+style+'/':'')+file+revision;
    sheets.set(key,sheet);
    image.decode().then(()=>{sheet.ready=true;}).catch(()=>{
      // The seated pose stays visible if this sheet cannot load.
      sheet.ready=false;
    });
    return sheet;
  }
  let wardrobeKey='', overlays=[];
  let activeCycle='', cycleTime=0, startElapsed=0;
  let speechTime=0, last=0, lift=0, wristTurn=0, opacity=0, face=4;
  // Rewriting a referenced SVG part invalidates both clipped copies of the pose.
  function setPart(element, key, value){
    const next=String(value);
    if(element.getAttribute(key)!==next)element.setAttribute(key,next);
  }
  const rig=await mountBlackCatRig(stage,'Toymaker',{
    id:'pip',defaults:()=>({motion:true,asleep:false}),idleActions:['hello','happy','inspect'],durations:{wobble:2.8,inspect:2.4,wake:wakeDuration},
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
        // At rest, undo the curled hand's raised-pose transform so its fingers
        // land on the very same pixels as the hand painted on the train.
        const settle=1-smooth(lift/.45);
        const restAngle=110*Math.PI/180;
        const wristX=102+7*Math.cos(restAngle)+36*Math.sin(restAngle);
        const wristY=245+7*Math.sin(restAngle)-36*Math.cos(restAngle);
        setPart(forearm,'transform','translate('+((124-wristX)*settle)+' '+((256-wristY)*settle)+') rotate('+(110*(1-lift))+' 102 245)');
        setPart(wrist,'transform','rotate('+wristTurn+' 109 209)');
        const armBlend=smooth(lift/.16);
        setPart(waveArm,'opacity',armBlend);
        setPart(waveArm,'display',armBlend>.00001?'inline':'none');
        const opened=smooth((lift-.32)/.48);
        setPart(palm,'opacity',opened);
        setPart(curled,'opacity',1-opened);
        const dancing=stage.dataset.state==='dance', swaying=v.action==='wobble';
        if(v.sleeping){wakingFromSleep=true;sheetFor('wake',stage.dataset.elfSkin==='Toymaker'?'':stage.dataset.elfSkin);}
        else if(!v.yawn)wakingFromSleep=false;
        const requested=v.yawn?'wake':dancing?'dance':swaying?'sway':v.action==='inspect'?'inspect':'';
        const skin=stage.dataset.elfSkin||'Toymaker', toy=stage.dataset.elfToy||'train';
        const pad=elfHeadroom(skin), height=362+pad;
        const nextWardrobe=skin+'/'+toy;
        if(nextWardrobe!==wardrobeKey){
          wardrobeKey=nextWardrobe;
          overlays=toy==='train'?[]:[toy];
          for(const key of sheets.keys()){
            const style=key.split('/')[0];
            if(style && style!==skin && !overlays.includes(style))sheets.delete(key);
          }
          paintedFrame=-1;
        }
        const sheet=requested && sheetFor(requested,skin==='Toymaker'?'':skin);
        const toyMotion=requested==='wake'?'wake':'seated';
        const motion=requested && sheet.ready && overlays.every(style=>sheetFor(toyMotion,style).ready)?requested:'';
        if(motion!==activeCycle){
          // Each motion frame already contains its complete face. Clear any idle expression before switching layers.
          opacity=0;setPart(expression,'opacity','0');
          paintedFrame=-1;
          activeCycle=motion;cycleTime=0;startElapsed=v.elapsed;
          if(!motion){
            seatedPose.setAttribute('display','inline');
            cycle.setAttribute('display','none');
          }
        }
        if(motion){
          const dancePeriod=skin==='nutcracker'?1.0:1.2;
          const period=dancing?dancePeriod:1.4;
          const duration=motion==='wake'?wakeDuration:motion==='inspect'?2.4:2.8;
          const t=motion==='dance'?cycleTime:duration*Math.max(0,v.elapsed-startElapsed)/Math.max(.016,duration-startElapsed);
          let frame=motion==='inspect'
            ? Math.round(31*smooth(t/.95)*smooth((2.4-t)/.95))
            : Math.floor(48*t/period)%48;
          if(motion==='wake'){
            const rise=wakingFromSleep ? .38 : 0;
            if(t<rise)frame=Math.round(15*smooth(t/rise));
            else {
              const reach=smooth((t-rise)/.56)*smooth((wakeDuration-t)/.60);
              frame=16+Math.round(31*reach);
            }
          }
          if(frame!==paintedFrame){
            // Commit a complete bitmap before taking the seated artwork off screen.
            context.globalCompositeOperation='copy';
            // The seated motions share the first frame's lap, including the train
            // and fingers. Sampling it once per pose avoids shimmer from compression.
            const movingArms=motion==='dance'||motion==='sway';
            const movingHeight=motion==='wake'?362:movingArms?251:203;
            context.drawImage(sheet.image,(frame%8)*362,Math.floor(frame/8)*height,362,movingHeight+pad,0,0,362,movingHeight+pad);
            context.globalCompositeOperation='source-over';
            if(movingHeight<362){
              const lapHeight=362-movingHeight;
              context.drawImage(sheet.image,0,movingHeight+pad,362,lapHeight,0,movingHeight+pad,362,lapHeight);
            }
            for(const style of overlays){
              const layer=sheetFor(toyMotion,style).image;
              if(toyMotion==='seated')context.drawImage(layer,115,145+pad);
              else context.drawImage(layer,(frame%8)*175,Math.floor(frame/8)*166,175,166,115,145+pad,175,166);
            }
            paintedFrame=frame;
            cycle.setAttribute('display','inline');
            seatedPose.setAttribute('display','none');
          }
          cycleTime+=dt;
        }
        if(motion){speechTime=0;return;}
        // Sleep and yawn are complete painted poses, including the head and hands.
        const fullPose=v.sleeping || (v.yawn && wakingFromSleep)?10:0;
        if(fullPose)setPart(restingArt,'viewBox','0 0 362 '+height);
        setPart(basePose,'href',fullPose?'#resting-art':skin==='shelf-elf'&&lift>.015?'#shelf-wave-base':'#rest-art');
        setPart(awakeDetails,'display',fullPose?'none':'inline');
        if(fullPose){speechTime=0;opacity=0;setPart(expression,'opacity',0);return;}
        let target=0, next=face;
        const talking=v.action==='talk'||(!v.action&&!v.sleeping&&!dancing&&v.mouth>.01);
        if(talking)speechTime+=dt;else speechTime=0;
        if(talking){
          // Two gently paced syllables and a short closed-mouth pause.
          const syllable=speechTime%1.7;
          target=syllable<1.30?Math.sin(Math.PI*syllable/.65)**2*.83:0;
          next=7;
        }
        else if(!duration && v.smile>.01){next=5;target=v.smile;}
        else if(!duration && v.close>.01){next=4;target=v.close;}
        if(next!==face&&opacity>.05)target=0;
        else if(next!==face){face=next;setPart(expression,'viewBox',[(face%4)*362,Math.floor(face/4)*height,362,height].join(' '));}
        opacity+=(target-opacity)*(1-Math.exp(-dt*28));
        setPart(expression,'opacity',opacity<.008?0:opacity);
      },getState:()=>({lift,wristTurn}),destroy(){}
    })
  });
  return rig;
}
