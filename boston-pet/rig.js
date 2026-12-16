// Boston Terrier adapter for the production Cat animation controller. Geometry and paw motion
// follow the Cat/Saber-Tooth rig. All texture contours belong to the Boston Terrier.
window.createBostonRig = function(canvas, body, left, right, tail) {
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
        float angle=.68*tail-.04*abs(tail);
        vec2 root=vec2(341.,383.)/512.;
        q=root+rotate(p-root,angle);
      } else if(layer>.5) {
        // Exact normalized motion from Saber-tooth: complete foreground leg lift.
        float lift=layer==1.?paw:right;
        float hinge=smoothstep(630./1024.,880./1024.,p.y);
        q.y-=lift*(92./1024.)*hinge;
        q.x+=(layer==1.?-1.:1.)*lift*(12./1024.)*hinge;
      }
      float upper=1.-smoothstep(.65,.97,p.y);
      // Let the ribcage expand without moving the head, collar or planted paws.
      float chest=smoothstep(.52,.65,p.y)*(1.-smoothstep(.65,.88,p.y));
      q.y-=breath*.003*chest+stretch*.012*upper;
      q.x+=breath*.012*(p.x-.466)*chest;
      q.x+=wobble*.017*upper;q.y-=abs(wobble)*.003*upper;
      float le=field(p,vec2(.32,.09),vec2(.09,.13));
      float re=field(p,vec2(.61,.09),vec2(.09,.13));
      q.x+=ear*.018*(le+re);q.y+=ear*.014*(le-re);
      float nt=field(p,vec2(239.,174.)/512.,vec2(.035,.03));
      q.x+=nose*.004*nt;q.y+=nose*.002*nt;

      if(layer<.5) {
        q.y+=jaw*field(p,vec2(240.,221.)/512.,vec2(24.,12.)/512.)/512.;
        // Lift the original textured mouth corners; no separate painted-on smile.
        float leftLip=1.-smoothstep(0.,1.,length((p-vec2(202.,217.)/512.)/(vec2(58.,49.)/1280.)));
        float rightLip=1.-smoothstep(0.,1.,length((p-vec2(277.,217.)/512.)/(vec2(58.,49.)/1280.)));
        q.y-=smile*(24./1280.)*(leftLip+rightLip);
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

  const face=canvas.closest('svg').querySelector('#boston-face');
  const make=(tag,attrs,parent=face)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);return node;
  };

  const eyes=[191,283].map(cx=>{
    const clip=make('clipPath',{id:'boston-eye-'+cx});
    const aperture=make('ellipse',{cx,cy:148,rx:22,ry:23},clip);
    make('image',{href:'boston-pet/neutral.webp',width:512,height:512,'clip-path':'url(#boston-eye-'+cx+')'});
    // Lift the lower lid and taper the crease into the black fur.
    const lid=make('g',{transform:'translate('+cx+' 148)',opacity:0});
    const shade=make('radialGradient',{id:'boston-lid-'+cx},lid);
    make('stop',{offset:0,'stop-color':'#68524b'},shade);
    make('stop',{offset:1,'stop-color':'#302525','stop-opacity':0},shade);
    make('ellipse',{cx:0,cy:3,rx:24,ry:21,fill:'url(#boston-lid-'+cx+')'},lid);
    make('path',{d:'M-19 5 C-16 -12 15 -12 19 5 Q0 -7 -19 5Z',fill:'#100d0e'},lid);
    return {aperture,lid};
  });
  const mouth=make('path',{fill:'#270f17',stroke:'#190f13','stroke-width':1.6});
  const tongue=make('image',{href:'shepherd-pet/pant-tongue.webp',x:144,y:74,width:182,height:184});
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
      canvas.closest('svg').querySelector('#boston-still').setAttribute('visibility','hidden');
      face.setAttribute('transform','translate('+v.wobble*512*.017+' '+((-v.stretch*.012-Math.abs(v.wobble)*.003)*512)+')');

      const happy=v.action==='hello'?0:ease(.05,.75,v.smile);
      const close=Math.max(happy,v.close);
      for(const {aperture,lid} of eyes){
        aperture.setAttribute('ry',23*(1-close));
        aperture.setAttribute('cy',148+close*(happy?-2:6));
        lid.setAttribute('opacity',happy);
      }
      const t=v.elapsed, pant=v.action==='pant'?ease(0,.3,t)*(1-ease(2.43,2.8,t)):0;
      const hello=v.action==='hello'?v.smile*(.6-.4*Math.cos(t*13)):0;
      const pulse=.5-.5*Math.cos(t*10);
      const gap=v.sleeping?5+v.mouth*10:v.yawn?34*v.mouth:pant?pant*(10+4*pulse):hello?hello*17:v.mouth*14;
      const w=gap>0?Math.min(24,10+gap*.65):0;
      const y=202+w*.53;
      mouth.setAttribute('d',gap<.2?'':'M'+(240-w)+' '+y+' Q234 201 240 202 Q246 202 '+(240+w)+' '+y+' Q240 '+(y+gap*1.7)+' '+(240-w)+' '+y+'Z');
      const show=gap<1?0:Math.min(1,gap/6);
      const extent=pant?pant*(20+pulse*4):gap*.63;
      tongue.setAttribute('opacity',show);
      tongue.setAttribute('transform','translate(240 '+(y+gap*.15)+') scale('+Math.min(.95,w/21)+' '+extent/39+') translate(-235 -193)');
    },
    getState:()=>({parts:['body','left-foreleg','right-foreleg','tail']}),
    destroy(){textures.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buffer);shaders.forEach(s=>gl.deleteShader(s));gl.deleteProgram(program);face.replaceChildren();}
  };
};
