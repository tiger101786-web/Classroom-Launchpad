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
 return createLayeredPet(onChange,onCustomize,{
  id,label,defaults,markup:dogMarkup(id,label),mount:mountDogRig,fontSize:40,maxWidth:205,
  layout(host,pet,preferences){
  const height=preferences.platform?(preferences.nameplate?635:565):530;
  host.style.setProperty('--shepherd-ratio','540 / '+height);pet.querySelector('svg').setAttribute('viewBox','0 0 540 '+height);
  const bed=host.querySelector('#'+id+'-bed');
  bed.style.display=preferences.platform?'':'none';

  host.querySelector('#'+id+'-tag').style.display=preferences.platform&&preferences.nameplate?'':'none';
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
  }
  }
 });
}
