// Preview adapter for the production Cat animation controller. Geometry and paw motion
// follow the Cat/Saber-Tooth rig. All texture contours belong to the shepherd.
window.createShepherdRig = function(canvas, body, left, right, tail) {
  const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:true});
  if (!gl) throw Error('Hardware acceleration is required for this animation preview.');
  const vertex = `precision mediump float;
    attribute vec2 p; varying vec2 uv;
    uniform float breath, ear, paw, right, tail, nose, wobble, stretch, smile, jaw, wave, layer;
    float field(vec2 p, vec2 c, vec2 r) { vec2 d=(p-c)/r;return exp(-2.*dot(d,d)); }
    vec2 rotate(vec2 p, float a) { float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y); }
    void main() {
      uv=p; vec2 q=p;
      if(layer>2.5) {
        float angle=.22*tail-.04*abs(tail);
        vec2 root=vec2(341.,459.)/512.;
        q=root+rotate(p-root,angle);
      } else if(layer>.5) {
        // Exact normalized motion from Saber-tooth: complete foreground leg lift.
        float lift=layer==1.?paw:right;
        float hinge=smoothstep(630./1024.,880./1024.,p.y);
        q.y-=lift*(92./1024.)*hinge;
        q.x+=(layer==1.?-1.:1.)*lift*(12./1024.)*hinge;
      }
      float upper=1.-smoothstep(.65,.97,p.y);
      q.y-=breath*.003*upper+stretch*.012*upper;
      q.x+=wobble*.017*upper;q.y-=abs(wobble)*.003*upper;
      float le=field(p,vec2(.32,.09),vec2(.09,.13));
      float re=field(p,vec2(.57,.09),vec2(.09,.13));
      q.x+=ear*.018*(le+re);q.y+=ear*.014*(le-re);
      float nt=field(p,vec2(226.,193.)/512.,vec2(.035,.03));
      q.x+=nose*.004*nt;q.y+=nose*.002*nt;

      if(layer<.5) {
        q.y+=jaw*field(p,vec2(227.,225.)/512.,vec2(24.,12.)/512.)/512.;
        // Lift the original textured mouth corners; no separate painted-on smile.
        float leftLip=1.-smoothstep(0.,1.,length((p-vec2(209.,216.)/512.)/(vec2(32.,25.)/1280.)));
        float rightLip=1.-smoothstep(0.,1.,length((p-vec2(244.,216.)/512.)/(vec2(32.,25.)/1280.)));
        q.y-=smile*(28./1280.)*(leftLip+rightLip);
        q.x+=smile*(9./1280.)*(rightLip-leftLip);
      }
      gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);
    }`;

  const fragment = 'precision mediump float; varying vec2 uv; uniform sampler2D image; void main(){gl_FragColor=texture2D(image,uv);}';
  const compile = (type, source) => {
    const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    return shader;
  };
  const program=gl.createProgram(), shaders=[compile(gl.VERTEX_SHADER,vertex),compile(gl.FRAGMENT_SHADER,fragment)];
  shaders.forEach(shader=>gl.attachShader(program,shader));gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const vertices=[],n=96;
  for(let y=0;y<n;y++) for(let x=0;x<n;x++) vertices.push(x/n,y/n,(x+1)/n,y/n,x/n,(y+1)/n,(x+1)/n,y/n,(x+1)/n,(y+1)/n,x/n,(y+1)/n);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
  const attr=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);


  const textures=[body,left,right,tail].map(image=>{
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    return tex;
  });
  const names=['breath','ear','paw','right','tail','nose','wobble','stretch','smile','jaw','wave','layer'];
  const uniforms=Object.fromEntries(names.map(name=>[name,gl.getUniformLocation(program,name)]));
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0,0,0,0);gl.viewport(0,0,canvas.width,canvas.height);

  const collar=canvas.closest('svg').querySelector('#shepherd-collar');
  const face=canvas.closest('svg').querySelector('#shepherd-face');
  const make=(tag,attrs,parent=face)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);return node;
  };
  // Registered crops from the same shepherd artwork as the neutral coat.
  function expression(name){
    return make('image',{href:'shepherd-pet/'+name+'.webp',x:136,y:80,width:182,height:184,opacity:0});
  }
  const closedEyes=expression('sleepy-eyes');
  const friendlyEyes=expression('friendly-eyes');
  const eyes=[192,260].map(cx=>{
    const clip=make('clipPath',{id:'shepherd-eye-'+cx});
    const aperture=make('ellipse',{cx,cy:143,rx:17,ry:14},clip);
    make('image',{href:'shepherd-pet/neutral.webp',width:512,height:512,'clip-path':'url(#shepherd-eye-'+cx+')'});
    return aperture;
  });
  const mouth=make('path',{fill:'#392126'});
  const greetingMouth=expression('greeting-mouth');
  const idleMouth=expression('pant-mouth');
  const idleTongue=expression('pant-tongue');

  const snoreMouth=make('g',{'data-expression':'snore',opacity:0});
  const snoreOpening=make('path',{id:'shepherd-snore-opening',fill:'#21191a'},snoreMouth);
  // The mouth and its clip share an outline so the tongue stays inside both lips.
  const tongueClip=make('clipPath',{id:'shepherd-sleep-lip'});
  make('use',{href:'#shepherd-snore-opening'},tongueClip);
  const lip=make('g',{'clip-path':'url(#shepherd-sleep-lip)'},snoreMouth);
  const sleepTip=expression('pant-tongue');
  lip.append(sleepTip);
  sleepTip.setAttribute('opacity','.82');
  const wakingFace=expression('waking-face');
  const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  return {
    draw(v){
      gl.clear(gl.COLOR_BUFFER_BIT);
      for(const key of names)if(key!=='layer')gl.uniform1f(uniforms[key],v[key]||0);
      gl.uniform1f(uniforms.jaw,v.sleeping?3.8+2.6*v.breath:0);
      for(const k of [3,0,1,2]){
        gl.bindTexture(gl.TEXTURE_2D,textures[k]);
        gl.uniform1f(uniforms.layer,k);
        gl.drawArrays(gl.TRIANGLES,0,vertices.length/2);
      }
      canvas.closest('svg').querySelector('#shepherd-still').setAttribute('visibility','hidden');
      collar?.setAttribute('transform','translate('+v.wobble*512*.017+' '+(-v.breath*.003-v.stretch*.012-Math.abs(v.wobble)*.003)*512+')');
      face.setAttribute('transform','translate('+v.wobble*512*.017+' '+(-v.breath*512*.003-v.stretch*512*.012)+')');
      const hello=v.action==='hello';
      // An alert greeting keeps his gaze on the student; Happy eyes gives a full cheek lift.
      const happy=hello?0:ease(.05,.92,v.smile);
      const close=Math.max(v.close,happy);
      closedEyes.setAttribute('opacity',ease(.01,.3,close));
      friendlyEyes.setAttribute('opacity',happy);
      for(const aperture of eyes){
        aperture.setAttribute('cy',143+close*(happy?-1:3));
        aperture.setAttribute('ry',14*(1-close));
      }
      snoreMouth.setAttribute('opacity',v.sleeping?1:0);
      if(v.sleeping){
        const drop=3.8+2.6*v.breath;
        sleepTip.setAttribute('transform','translate(227 '+(216+.57*drop)+') scale(.65 .34) translate(-227 -202)');
        snoreOpening.setAttribute('d', 'M208 216 Q217 215 227 211 Q237 215 246 216 Q237 '+(216+drop)+' 227 '+(216+drop)+' Q218 '+(216+drop)+' 208 216Z');
      }
      const open=v.mouth;
      const usePant=hello||v.yawn;
      const depth=usePant||v.sleeping?0:open*13;
      mouth.setAttribute('d',depth>.1?'M211 216q15 5 30 0q-3 '+depth*2+' -15 '+depth*2+'t-15 '+(-depth*2):'');
      // Six relaxed mouth movements across the greeting, on the pet's own clock.
      const elapsed=hello?v.elapsed:0;
      const greetingBeat=.5-.5*Math.cos(elapsed*2*Math.PI*2.4);
      const pant=hello?v.smile*(.24+.76*greetingBeat):v.yawn?ease(.025,.18,open):0;
      greetingMouth.setAttribute('opacity',pant);
      const pantTime=v.action==='pant'?v.elapsed:0;
      const visibility=ease(0,.34,pantTime)*(1-ease(2.4,2.8,pantTime));
      idleMouth.setAttribute('opacity',visibility);
      idleTongue.setAttribute('opacity',visibility);
      if(visibility>0){
        const pulse=.5-.5*Math.cos(2*Math.PI*1.65*pantTime);
        // Keep the upper lip anchored as the relaxed jaw moves a few pixels.
        const jawScale=.29+.11*pulse;
        const jaw='translate(226 215) scale(.83 '+jawScale+') translate(-226 -215)';
        idleMouth.setAttribute('transform',jaw);
        idleTongue.setAttribute('transform',jaw+' translate(0 201) scale(1 1.46) translate(0 -201)');
      }
      // Lift the muzzle into the illustrated yawn and settle back through a small open mouth.
      const yawn=v.yawn?ease(.15,.42,open):0;
      wakingFace.setAttribute('opacity',yawn);
      wakingFace.setAttribute('transform','translate(0 '+(212*(1-(.91+.09*open)))+') scale(1 '+(.91+.09*open)+')');
    },
    getState:()=>({parts:['body','left-foreleg','right-foreleg','tail']}),
    destroy(){textures.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buffer);shaders.forEach(s=>gl.deleteShader(s));gl.deleteProgram(program);face.replaceChildren();}
  };
};
