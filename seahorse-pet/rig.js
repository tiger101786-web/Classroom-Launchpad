async function mountSeahorse(canvas){
 const svg=canvas.closest('svg');
 const set=(id,key,value)=>svg.querySelector('#seahorse-'+id).setAttribute(key,value);
 const art=new Image();art.src="seahorse-pet/golden.webp";await art.decode();
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
 if(!gl)throw Error('Please enable hardware acceleration for Coral.');
 const program=gl.createProgram();
 function shader(type,src){
 const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(program,sh);gl.deleteShader(sh);}
 shader(gl.VERTEX_SHADER,`
 precision highp float;
 attribute vec2 point;
 varying vec2 p;varying float light;
 uniform float layer,breath,wave,flap,curl,tilt,stretch,crest,snout,nod,gap;
 vec2 turn(vec2 a,vec2 root,float t){vec2 d=a-root;return root+mat2(cos(t),sin(t),-sin(t),cos(t))*d;}
 void main(){
 p=point; vec2 q=p;light=1.;
 // Shoulder joints: fan rays lag behind the leading edge and turn in depth.
 if(layer>0.5){
 bool nearFin=layer>1.5;
 vec2 joint=nearFin?vec2(520,670):vec2(307,630);
 float r=length(p-joint)/240.;
 float a=nearFin?wave:flap;
 float depth=0.36*sin(a*2.6+r*.6);
 q.x=joint.x+(q.x-joint.x)*cos(depth);
 q=turn(q,joint,a*(.86+.16*r));
 light=1.+depth*.13;
 }
 // Trunk, two linked tail segments and neck.
 float weight=smoothstep(880.,1110.,p.y);
 q=turn(q,vec2(355,975),weight*curl);
 q=turn(q,vec2(394,1230),curl*.35*smoothstep(430.,540.,p.x)*weight);
 float head=1.-smoothstep(490.,664.,p.y);
 if(layer<.5){
 q.x+=(p.x-398.)*.025*breath*smoothstep(507.,645.,p.y)*(1.-smoothstep(750.,950.,p.y));
 q=turn(q,vec2(470,160),crest*(1.-smoothstep(62.,167.,p.y)));
 q=turn(q,vec2(374,395),snout*(1.-smoothstep(256.,370.,p.x))*smoothstep(368.,402.,p.y)*(1.-smoothstep(480.,515.,p.y)));
 q.y+=gap*.64*exp(-pow(abs((p.x-402.)/60.),2.))*smoothstep(444.,479.,p.y)*(1.-smoothstep(487.,535.,p.y));
 q=turn(q,vec2(455,471),nod*head);
 }
 q.y-=stretch*42.*head;
 q=turn(q,vec2(430,812),tilt);
 gl_Position=vec4((q.x-470.)/690.,1.-(q.y+96.)/800.,0.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 p; varying float light;
 uniform sampler2D tex;
 uniform float layer,closeEye,happy,gap;
 vec3 sampleAt(vec2 v){return texture2D(tex,v/vec2(1024,1536)).rgb;}
 vec3 blink(vec3 rgb, vec2 center,vec2 radius){
 vec2 d=(p-center)/radius;
 if(abs(d.x)>1.1||abs(d.y)>1.2||closeEye<.001)return rgb;
 float line=mix(.39-.34*d.x*d.x,-.31+.59*d.x*d.x,happy);
 float edge=length(d);
 float lid=1.-smoothstep(.88,1.06,edge);
 float crease=abs(d.y-line);
 float cover=lid*smoothstep(-.04,.04,crease-1.48*(1.-closeEye));
 vec3 skin=sampleAt(vec2(429.+d.x*23.,252.+d.y*24.));
 skin*=vec3(1.,.84,.65)*(.97+.055*cos(d.y*3.)-.09*edge);
 float lash=(1.-smoothstep(.042,.15,crease))*(1.-smoothstep(.76,1.,abs(d.x)))*smoothstep(.68,1.,closeEye);
 return mix(mix(rgb,skin,cover),vec3(.22,.084,.035),lash);
 }
 void main(){
 vec3 rgb=sampleAt(p);
 float alpha=smoothstep(-.045,.08,rgb.r-rgb.b);
 if(p.y>279.&&p.y<372.&&((p.x>299.&&p.x<383.)||(p.x>462.&&p.x<583.)))alpha=1.;
 // Attach each fin at its natural seam and overlap the root.
 float left=p.x-(p.y<604.?295.:p.y<662.?295.-.65*(p.y-604.):257.3-.34*(p.y-662.));
 float right=p.x-(p.y<614.?578.+max(0.,590.-p.y)*1.35:p.y<657.?578.-1.08*(p.y-614.):531.56+.135*(p.y-657.));
 bool f=p.y>530.&&p.y<733.&&left<0.;
 bool g=p.y>551.&&p.y<804.&&right>0.;
 if(layer<.5){
 if((f&&left< -8.)||(g&&right>8.))discard;
 rgb=blink(rgb,vec2(340,328),vec2(42,47));
 rgb=blink(rgb,vec2(523,327),vec2(57,51));
 if(gap>.01&&p.x>339.&&p.x<460.&&p.y>403.&&p.y<517.){
 float t=(p.x-339.)/121.;
 float arc=469.5+8.*t-64.*t*t;
 float a=sin(t*3.14159);float y=p.y-arc;
 float inside=smoothstep(-1.4,1.,min(y+gap*.27*a,gap*.76*a-y))*smoothstep(.0,3.,gap);
 vec3 tint=mix(vec3(.23,.05,.045),vec3(.92,.36,.28),smoothstep(.40,.63,y/gap)*a);
 rgb=mix(rgb,tint,inside);
 }
 }else if(layer<1.5){if(!f)discard;}else if(!g)discard;
 gl_FragColor=vec4(rgb*light*alpha,alpha);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const verts=[],layers=[];
 function mesh(x0,y0,x1,y1){
 const start=verts.length/2;
 for(let y=y0;y<y1;y+=10)for(let x=x0;x<x1;x+=10)verts.push(x,y,x+10,y,x,y+10,x+10,y,x+10,y+10,x,y+10);
 layers.push([start,verts.length/2-start])}
 mesh(130,10,800,1380);mesh(140,510,340,750);mesh(480,540,760,810);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const slots={};function put(k,v){gl.uniform1f(slots[k]??=gl.getUniformLocation(program,k),v)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 let time=0,last=0,sleep=0;
 return {
 getState:()=>({parts:['body','left-fin','right-fin']}),
 destroy(){gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteTexture(tex)},
 draw(v){
 const now=performance.now(),dt=Math.min(.06,(now-last)/1000);last=now;time+=dt;
 const {breath:b,paw,ear,tail,nose,wobble:w,stretch:s,smile:h,close:c,sleeping:z}=v;
 sleep+=((z?1:0)-sleep)*(1-Math.exp(-dt*6));
 const idle=Math.sin(time*5)*(.10-.07*sleep),blowing=v.action==='bubble';
 const hello=v.action==='hello',dance=canvas.closest('.pet-button').dataset.state==='dance';
 const beat=dance?Math.sin(time*8):0;
 const gap=blowing?12*Math.sin(Math.PI*v.elapsed/2.8)**2:z?7+v.mouth*17:v.mouth*(v.yawn?50:hello?21:30);
 const happy=hello?0:Math.min(1,h*1.4);
 const params={breath:b,wave:idle-.8*paw-.15*beat,flap:-idle+.4*v.right+.13*beat,curl:.26*tail+.03*b-.12*w,tilt:.18*w+.018*b,stretch:s,crest:.15*ear,snout:.16*nose,nod:-.13*sleep+.1*w+.08*s+.065*paw,gap,closeEye:Math.max(c,happy),happy};
 for(const [key,val] of Object.entries(params))put(key,val);
 gl.clear(gl.COLOR_BUFFER_BIT);
 for(const i of [1,0,2]){put('layer',i);gl.drawArrays(gl.TRIANGLES,...layers[i])}
 set('swim','transform','translate(0 '+(6*sleep-4*b-6*beat)+')');
 for(let i=0;i<3;i++){
 const t=Math.max(0,Math.min(1,(v.elapsed-.45*i)/1.75));
 set('pop'+i,'opacity',blowing?Math.sin(Math.PI*t)**.5:0);
 set('pop'+i,'transform','translate('+(166-74*t+6*Math.sin(6*t))+' '+(153-117*t)+') scale('+(t+.35)+')');
 }
 }};
}
