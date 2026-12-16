window.seahorseDefaults=()=>({skin:'Classic',name:'Coral',nameplate:true,platform:true,motion:true,size:'medium',asleep:false});
window.createSeahorsePet=(change,customize)=>createLayeredPet(change,customize,{
 id:'seahorse',label:'Seahorse',defaults:seahorseDefaults,
 markup:`<svg viewBox="0 0 480 590" role="img">
<defs><g id="seahorse-bubble"><circle r="12" fill="#acfaff" fill-opacity=".08" stroke="#b6ffff" stroke-opacity=".55"/><path d="M-8 -3 Q-7 -7 -3 -8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></g>
<radialGradient id="seahorse-shadow"><stop stop-color="#54261c" stop-opacity=".61"/><stop offset="1" stop-color="#54261c" stop-opacity="0"/></radialGradient>
<linearGradient id="seahorse-letter" x2="0" y2="1"><stop stop-color="#ffffef"/><stop offset=".55" stop-color="#fff3bb"/><stop offset="1" stop-color="#edb65f"/></linearGradient></defs>
<g id="seahorse-platform"><image x="19" y="422" width="442" height="148" href="seahorse-pet/reef.webp"/>
<ellipse cx="259" cy="489" rx="102" ry="13" fill="url(#seahorse-shadow)"/>
<text id="seahorse-plate" x="239" y="536" dominant-baseline="central" text-anchor="middle" font-family="Georgia" font-weight="bold" font-size="35" fill="url(#seahorse-letter)" style="filter:drop-shadow(0 1.5px 1px #001419)">Coral</text></g>
<g id="seahorse-swim"><image class="shepherd-fallback" href="seahorse-pet/neutral.webp" x="26.1" y="-8" width="427.8" height="496"/><foreignObject x="26.1" y="-8" width="427.8" height="496"><canvas width="1104" height="1280" style="width:100%;height:100%;display:block"></canvas></foreignObject></g><g id="seahorse-pop0" opacity="0"><use href="#seahorse-bubble"/></g><g id="seahorse-pop1" opacity="0"><use href="#seahorse-bubble"/></g><g id="seahorse-pop2" opacity="0"><use href="#seahorse-bubble"/></g><g class="shepherd-effects" font-family="Georgia" font-weight="bold"><g class="shepherd-notes" font-size="52" fill="#ffbc52" stroke="#502144" stroke-width="4" paint-order="stroke"><text x="47" y="334" style="animation-delay:-0s">♪</text><text x="389" y="334" style="animation-delay:-0.6s">♫</text><text x="47" y="178" style="animation-delay:-1.2s">♪</text><text x="389" y="178" style="animation-delay:-1.7999999999999998s">♫</text></g><g class="shepherd-zs"><text x="332" y="136" font-size="29">Z</text><text x="365" y="104" font-size="38">Z</text><text x="399" y="62" font-size="44">Z</text></g></g>

</svg>`,
 mount(host,skin,id,defaults){
  return mountBlackCatRig(host,skin,{id,defaults,durations:{bubble:2.8},
   idleActions:['bubble','tail','ears','nose','paw','happy','hello'],mount:mountSeahorse});
 },
 layout(host,pet,p){
  const height=p.platform?590:485;
  host.style.setProperty('--shepherd-ratio','480 / '+height);
  pet.querySelector('svg').setAttribute('viewBox','0 0 480 '+height);
  host.querySelector('#seahorse-platform').style.display=p.platform?'':'none';
  host.querySelector('#seahorse-plate').style.display=p.nameplate?'':'none';
 },
 fontSize:35,maxWidth:230
});
