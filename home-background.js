(() => {
  const defaults = {fit:'cover', x:50, y:37, panX:0, panY:0, zoom:1};
  const clamp = (n, min, max) => Math.max(min, Math.min(max,n));
  const url = value => '/api/home-background/image/' + encodeURIComponent(value.version);
  function settings(value) {
    return {
      x:clamp(Number(value.x) || 0,0,100), y:clamp(Number(value.y) || 0,0,100),
      panX:clamp(Number(value.panX) || 0,-50,50), panY:clamp(Number(value.panY) || 0,-50,50),
      zoom:clamp(Number(value.zoom) || 1,1,3), fit:value.fit === 'contain' ? 'contain' : 'cover'
    };
  }
  function position(value) {
    const {x,y,panX,panY,zoom,fit} = settings(value);
    return `--photo-x:${x}%;--photo-y:${y}%;--pan-x:${panX}%;--pan-y:${panY}%;--photo-zoom:${zoom};--photo-fit:${fit}`;
  }
  function art(value) {
    if (!value || !/^[a-f0-9-]{36}$/.test(value.version)) return '';
    return `<div class="home-photo" aria-hidden="true" style="${position(value)}">
      <img class="home-photo-fill" src="${url(value)}" alt=""><img class="home-photo-main" src="${url(value)}" alt="">
    </div>`;
  }

  async function prepare(file) {
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)) throw Error('Choose a JPG, PNG, or WebP photo.');
    if (file.size > 20*1024*1024) throw Error('Choose a photo smaller than 20 MB.');
    const local = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = local;
      await img.decode();
      const scale = Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1,Math.round(img.naturalWidth*scale));
      canvas.height = Math.max(1,Math.round(img.naturalHeight*scale));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#232026';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      for (const quality of [.87,.74,.58,.42]) {
        const data = canvas.toDataURL('image/jpeg',quality);
        if (data.length <= 1800000) return data;
      }
      throw Error('Choose a smaller photo.');
    } finally { URL.revokeObjectURL(local); }
  }

  function edit(hero, saved, onSave) {
    if (!hero || document.querySelector('.home-photo-editor')) return;
    const opener = hero.querySelector('.header-account-summary');
    const draft = {...defaults,...saved};
    let source = saved ? url(saved) : '', photo = null, busy = false, restore = false;
    const original = hero.querySelector('.home-photo');
    const layer = document.createElement('div');
    layer.className = 'home-photo';
    layer.setAttribute('aria-hidden','true');
    layer.innerHTML = '<img class="home-photo-fill" alt=""><img class="home-photo-main" alt="">';
    const main = layer.lastElementChild;
    const surface = document.createElement('div');
    surface.className = 'home-photo-drag';
    surface.tabIndex = 0;
    surface.setAttribute('role','group');
    surface.setAttribute('aria-label','Position photo. Drag or use the arrow keys.');
    const panel = document.createElement('dialog');
    panel.className = 'home-photo-editor';
    panel.setAttribute('aria-labelledby','home-photo-heading');
    panel.innerHTML = `<h2 id="home-photo-heading">Change background</h2>
      <fieldset><label class="home-photo-file">Choose photo<input type="file" accept="image/jpeg,image/png,image/webp"></label>
      <label>Fit <select name="fit"><option value="cover">Fill background</option><option value="contain">Show whole image</option></select></label>
      <label>Zoom <input type="range" name="zoom" min="1" max="3" step=".05"></label>
      <button type="button" name="restore">Restore school background</button></fieldset>
      <p role="status"></p><footer><button type="button" name="cancel">Cancel</button>
      <button class="primary-btn" type="button" name="save">Save background</button></footer>`;
    const get = name => panel.querySelector('[name="'+name+'"]');
    const status = panel.querySelector('[role=status]');
    function paint(message) {
      original?.remove();
      layer.remove();
      if (source && !restore) {
        if (main.getAttribute('src') !== source) for (const img of layer.children) img.src = source;
        layer.style.cssText = position(draft);
        hero.append(layer);
      }
      surface.hidden = !source || restore;
      get('fit').value = draft.fit;
      get('zoom').value = draft.zoom;
      get('fit').disabled = get('zoom').disabled = surface.hidden;
      get('restore').disabled = !source || restore;
      get('save').disabled = busy || (!saved && (restore || !source));
      if (message !== undefined) status.textContent = message;
    }
    function close(focus = true) {
      observer.disconnect();
      document.removeEventListener('keydown',escape);
      surface.remove();layer.remove();panel.remove();
      if (original && hero.isConnected) hero.append(original);
      if (focus) opener?.focus();
    }
    function escape(event) {
      if (event.key === 'Escape' && !busy) {event.preventDefault();close();}
    }
    const observer = new MutationObserver(() => {if (!hero.isConnected) close(false);});
    hero.append(surface);
    document.body.append(panel);
    panel.show();
    hero.scrollIntoView({block:'start'});
    observer.observe(document.getElementById('app') || document.body,{childList:true,subtree:true});
    document.addEventListener('keydown',escape);
    paint(saved ? 'Drag the photo to position it.' : 'Choose a photo to preview it on your homepage.');
    const fileInput = panel.querySelector('[type=file]');
    fileInput.focus();
    fileInput.onchange = async () => {
      if (!fileInput.files.length) return;
      const file = fileInput.files[0];
      busy=true;panel.querySelector('fieldset').disabled=true;get('save').disabled=true;
      status.textContent='Preparing photo…';
      try {
        photo = await prepare(file);
        if (!panel.isConnected) return;
        source=photo;restore=false;Object.assign(draft,defaults);
        status.textContent='Drag the photo to position it.';
      } catch(error) {status.textContent=error.message || 'This photo could not be opened.';}
      finally {busy=false;fileInput.value='';panel.querySelector('fieldset').disabled=false;if(panel.isConnected)paint();}
    };
    get('fit').onchange=e=>{draft.fit=e.target.value;paint();};
    get('zoom').oninput=e=>{draft.zoom=Number(e.target.value);paint();};
    get('restore').onclick=()=>{restore=true;paint('School background preview. Save to apply it.');};
    get('cancel').onclick=()=>close();
    let drag;
    function framing(){
      const {width,height}=layer.getBoundingClientRect();
      const scale=(draft.fit==='contain'?Math.min:Math.max)(width/main.naturalWidth,height/main.naturalHeight)*draft.zoom;
      return {...draft,width,height,dx:width-main.naturalWidth*scale,dy:height-main.naturalHeight*scale};
    }
    function axisMove(size,gap,anchor,pan,delta){
      const offset=(gap*anchor+size*pan)/100+delta;
      const next=Math.abs(gap)>1 ? clamp(100*offset/gap,0,100) : anchor;
      return [next,clamp((100*offset-gap*next)/size,-50,50)];
    }
    function move(start,dx,dy){
      [draft.x,draft.panX]=axisMove(start.width,start.dx,start.x,start.panX,dx);
      [draft.y,draft.panY]=axisMove(start.height,start.dy,start.y,start.panY,dy);
      layer.style.cssText=position(draft);
    }
    surface.onpointerdown=e=>{
      if (busy || !main.naturalWidth || e.button!==0) return;
      drag={...framing(),id:e.pointerId,left:e.clientX,top:e.clientY};
      surface.setPointerCapture(e.pointerId);
    };
    surface.onpointermove=e=>{
      if (!drag || e.pointerId!==drag.id) return;
      move(drag,e.clientX-drag.left,e.clientY-drag.top);
    };
    surface.onlostpointercapture=()=>{drag=null;};
    surface.onkeydown=e=>{
      const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];
      if(!delta || busy || !main.naturalWidth)return;
      e.preventDefault();
      const start=framing();
      move(start,delta[0]*start.width/100,delta[1]*start.height/100);
    };
    get('save').onclick=async()=>{
      if(busy)return;
      busy=true;get('save').disabled=get('cancel').disabled=panel.querySelector('fieldset').disabled=true;
      status.textContent='Saving background…';
      try{
        const response=await fetch('/api/home-background',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({...settings(draft),photo,restore,previousVersion:saved?.version || null})});
        const data=await response.json();
        if(!response.ok)throw Error(data.error || 'Could not save your background.');
        close();onSave(data.background);
      }catch(error){
        busy=false;get('cancel').disabled=panel.querySelector('fieldset').disabled=false;
        if(panel.isConnected)paint(error.message);
      }
    };
  }
  window.HomeBackground = {art,edit};
})();
