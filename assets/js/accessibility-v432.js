/* Academic v4.32 — locally stored, bilingual accessibility preferences.
   No analytics, remote widget, or app input collection. */
(() => {
  'use strict';
  const root = document.documentElement;
  const main = document.querySelector('#main') || document.querySelector('main');
  const en = (root.dataset.readingLanguage || root.lang) === 'en';
  const tr = (id, eng) => en ? eng : id;
  const KEY = 'vk-accessibility-v432';
  const LEGACY = 'vk-reading-v4';
  const defaults = Object.freeze({size:0, contrast:0, dyslexia:0, spacing:0, line:0, guide:0, links:0, cursor:0, motion:0, images:0});
  const limits = Object.freeze({size:4, contrast:2, dyslexia:1, spacing:2, line:3, guide:1, links:1, cursor:2, motion:1, images:1});
  const scales = [1,1.15,1.30,1.50,2];
  function normalize(raw) {
    const next = {...defaults};
    for (const [key,max] of Object.entries(limits)) {
      if (Number.isInteger(raw?.[key]) && raw[key]>=0 && raw[key]<=max) next[key]=raw[key];
    }
    return next;
  }
  let state = {...defaults};
  try {
    const saved = localStorage.getItem(KEY);
    if (saved !== null) state = normalize(JSON.parse(saved));
    else if (JSON.parse(localStorage.getItem(LEGACY)||'{}').font==='dyslexic') state.dyslexia=1;
  } catch (_) {}
  function save() {
    try {
      localStorage.setItem(KEY,JSON.stringify(state));
      localStorage.removeItem(LEGACY);
      localStorage.removeItem('vk-analytics-consent-v1');
    } catch (_) {}
  }

  // Inline vector symbols have consistent stroke weight and require no external icon request.
  const icons = {
    access:'<circle cx="12" cy="4" r="2"/><path d="M3 8l9 2 9-2M12 10v5m-5 6 5-6 5 6"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    size:'<path d="m3 18 4-10 4 10M4.5 14h5M13 18l4-14 4 14m-6.7-5h5.4"/>',
    contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    dyslexia:'<path d="M4 19V5h4a7 7 0 0 1 0 14H4Zm11-8h5m-2.5 0v8m-2.5 0h5M17.5 7v.2"/>',
    speech:'<path d="M3 9v6h4l5 4V5L7 9H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    spacing:'<path d="M3 11h18M3 11l4-4m-4 4 4 4m14-4-4-4m4 4-4 4M9 4h6M9 20h6"/>',
    line:'<path d="M3 5v14m-2-2 2 2 2-2M1 7l2-2 2 2M8 5h13M8 12h13M8 19h13"/>',
    guide:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 8h12M6 16h12M2 12h20" stroke-width="2.8"/>',
    links:'<path d="M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-5.7-5.7L12 6m2 5a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 5.7 5.7L12 18"/>',
    cursor:'<path d="M4 3l15 10-7 1.5L9 21 4 3Zm10 12 4 5"/>',
    motion:'<circle cx="12" cy="12" r="9" stroke-dasharray="2 3"/><path d="M10 8v8m4-8v8" stroke-width="2.8"/>',
    images:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 4 4 3-3 4 4M3 3l18 18"/><circle cx="16" cy="8" r="1"/>',
    structure:'<rect x="3" y="3" width="7" height="4" rx="1"/><rect x="14" y="10" width="7" height="4" rx="1"/><rect x="14" y="17" width="7" height="4" rx="1"/><path d="M6 7v12h8M6 12h8"/>',
    reset:'<path d="M3 12a9 9 0 1 1 3 6.7M3 12V5m0 7h7"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    back:'<path d="m14 6-6 6 6 6M8 12h13"/>',
    stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>'
  };
  const svg = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+icons[name]+'</svg>';
  const features = [
    ['size',tr('Ukuran teks','Text size')],
    ['contrast',tr('Kontras','Contrast')],
    ['dyslexia',tr('Ramah disleksia','Dyslexia friendly')],
    ['speech',tr('Baca halaman','Read aloud')],
    ['spacing',tr('Spasi teks','Text spacing')],
    ['line',tr('Tinggi baris','Line height')],
    ['guide',tr('Panduan membaca','Reading guide')],
    ['links',tr('Sorot tautan','Highlight links')],
    ['cursor',tr('Ukuran kursor','Cursor size')],
    ['motion',tr('Kurangi animasi','Reduce motion')],
    ['images',tr('Sembunyikan gambar','Hide images')],
    ['structure',tr('Struktur halaman','Page structure')]
  ];
  const label = tr('Aksesibilitas','Accessibility');
  const on = tr('Aktif','On'), off = tr('Nonaktif','Off'), normal=tr('Normal','Default');
  const widget = document.createElement('div');
  widget.id='vk-a11y';
  widget.innerHTML=
    '<button type="button" id="vk-a11y-launch" aria-controls="vk-a11y-panel" aria-expanded="false" aria-keyshortcuts="Alt+Shift+A" aria-label="'+label+'" title="'+label+' (Alt+Shift+A)">'+svg('access')+'</button>'+
    '<section id="vk-a11y-panel" role="dialog" aria-labelledby="vk-a11y-title" hidden>'+
      '<header class="vk-a11y-head"><div>'+svg('access')+'<h2 id="vk-a11y-title">'+label+'</h2></div><button type="button" class="vk-a11y-close" aria-label="'+tr('Tutup','Close')+'" title="'+tr('Tutup','Close')+'">'+svg('close')+'</button></header>'+
      '<div class="vk-a11y-content"><div class="vk-a11y-grid"></div>'+
      '<div class="vk-a11y-speech" hidden><span class="vk-speech-status"></span><button type="button" class="vk-speech-stop">'+svg('stop')+tr('Berhenti','Stop')+'</button></div>'+
      '<div class="vk-a11y-outline" hidden><button type="button" class="vk-outline-back">'+svg('back')+tr('Kembali','Back')+'</button><h3>'+tr('Struktur halaman','Page structure')+'</h3><div class="vk-outline-list"></div></div>'+
      '<button type="button" class="vk-a11y-reset">'+svg('reset')+tr('Atur ulang semua pengaturan','Reset all settings')+'</button></div>'+
      '<span class="vk-a11y-sr" role="status" aria-live="polite" aria-atomic="true"></span>'+
    '</section>';
  // Place just after the skip link so keyboard users encounter it before long navigation/content.
  const skip=document.querySelector('a.skip');
  if(skip)skip.after(widget);else document.body.prepend(widget);
  const launch=widget.querySelector('#vk-a11y-launch'), panel=widget.querySelector('#vk-a11y-panel'), grid=widget.querySelector('.vk-a11y-grid');
  const close=widget.querySelector('.vk-a11y-close'), status=widget.querySelector('[role="status"]');
  const outline=widget.querySelector('.vk-a11y-outline'), outlineList=widget.querySelector('.vk-outline-list');
  const speechBar=widget.querySelector('.vk-a11y-speech'), speechStatus=widget.querySelector('.vk-speech-status');
  const reset=widget.querySelector('.vk-a11y-reset');
  const tiles=new Map();
  function announce(message){status.textContent='';requestAnimationFrame(()=>{status.textContent=message;});}
  for(const [key,name] of features){
    const button=document.createElement('button');
    button.type='button';button.className='vk-a11y-tile';button.dataset.feature=key;
    button.innerHTML='<span class="vk-a11y-symbol">'+svg(key)+'</span><span class="vk-a11y-label"></span><span class="vk-a11y-state"></span><span class="vk-a11y-check" aria-hidden="true">'+svg('check')+'</span>';
    button.querySelector('.vk-a11y-label').textContent=name;
    if(key==='structure')button.setAttribute('aria-expanded','false');
    tiles.set(key,{button,name,value:button.querySelector('.vk-a11y-state')});grid.append(button);
    button.addEventListener('click',()=>activate(key));
  }
  // Collection details switch language via URL. Keep the standalone header icon's tooltip in sync.
  document.querySelectorAll('[data-vk-label-id]').forEach(link=>{
    const title=en?link.dataset.vkLabelEn:link.dataset.vkLabelId;
    link.title=title;link.setAttribute('aria-label',title);
  });
  const canSpeak=typeof window.speechSynthesis!=='undefined' && typeof window.SpeechSynthesisUtterance==='function';
  let speechMode='off', speechId=0, utterance=null, queue=[], speechIndex=0, speechError='';
  if(!canSpeak)tiles.get('speech').button.disabled=true;
  function valueOf(key){
    switch(key){
      case 'size':return Math.round(scales[state.size]*100)+'%';
      case 'contrast':return [normal,tr('Gelap','Dark'),tr('Terang','Light')][state.contrast];
      case 'spacing':return [normal,tr('Sedang','Medium'),tr('Lebar','Wide')][state.spacing];
      case 'line':return [normal,'1.75','2.0','2.25'][state.line];
      case 'cursor':return [normal,tr('Besar','Large'),tr('Ekstra','Extra large')][state.cursor];
      case 'speech':return !canSpeak?tr('Tidak tersedia','Unavailable'):speechMode==='reading'?tr('Membaca','Reading'):speechMode==='paused'?tr('Dijeda','Paused'):off;
      case 'structure':return outline.hidden?tr('Lihat','View'):tr('Terbuka','Open');
      default:return state[key]?on:off;
    }
  }
  function render(){
    for(const [key,tile] of tiles){
      const active=key==='speech'?speechMode!=='off':key==='structure'?!outline.hidden:Boolean(state[key]);
      const val=valueOf(key);if(tile.value.textContent!==val)tile.value.textContent=val;
      tile.button.classList.toggle('is-active',active);
      let action='';
      if(key==='speech'&&canSpeak)action=speechMode==='reading'?tr(' — jeda',' — pause'):speechMode==='paused'?tr(' — lanjutkan',' — resume'):tr(' — mulai',' — start');
      tile.button.setAttribute('aria-label',tile.name+': '+val+action);
      if(['dyslexia','guide','links','motion','images'].includes(key))tile.button.setAttribute('aria-pressed',String(active));
      if(key==='structure')tile.button.setAttribute('aria-expanded',String(active));
    }
    speechBar.hidden=speechMode==='off'&&!speechError;
    speechStatus.textContent=speechError||(speechMode==='paused'?tr('Pembacaan dijeda','Reading paused'):tr('Sedang membaca halaman','Reading this page'));
    widget.querySelector('.vk-speech-stop').hidden=speechMode==='off';
    launch.classList.toggle('has-preferences',Object.values(state).some(Boolean)||speechMode!=='off');
  }

  // Text scaling takes a snapshot of the original computed sizes, including px-based text.
  // It never magnifies graphics by applying a transform or changes the browser's zoom.
  const textSelector='h1,h2,h3,h4,h5,h6,p,li,dt,dd,blockquote,figcaption,a,button,input,select,textarea,label,th,td,summary,small,span,strong,em,b,i,legend,caption,pre,code';
  let scaledNodes=[], scaleObserver=null, scaleTimer, resizeTimer;
  function clearScaling(){
    root.removeAttribute('data-vk-size');
    for(const node of scaledNodes){node.style.removeProperty('--vk-original-font');node.removeAttribute('data-vk-scale-node');}
    scaledNodes=[];
  }
  function captureScaling(){
    clearScaling();
    if(!state.size)return;
    const nodes=[document.body,...Array.from(document.body.querySelectorAll(textSelector)).filter(node=>!widget.contains(node)&&!node.closest('svg,script,style,[hidden]'))];
    // Collect every computed size before mutating any element, to avoid inherited-size compounding.
    const measured=nodes.map(node=>[node,getComputedStyle(node).fontSize]);
    for(const [node,size] of measured){
      if(!/^\d+(?:\.\d+)?px$/.test(size))continue;
      node.style.setProperty('--vk-original-font',size);
      node.setAttribute('data-vk-scale-node','');scaledNodes.push(node);
    }
    root.style.setProperty('--vk-text-scale',scales[state.size]);
    root.dataset.vkSize=String(state.size);
  }
  function applyScaling(recapture){
    if(!state.size){
      clearScaling();root.style.removeProperty('--vk-text-scale');
      scaleObserver?.disconnect();scaleObserver=null;clearTimeout(scaleTimer);return;
    }
    if(!scaleObserver){
      scaleObserver=new MutationObserver(records=>{
        if(!state.size||!records.some(record=>!widget.contains(record.target)&&record.target!==guide))return;
        clearTimeout(scaleTimer);
        scaleTimer=setTimeout(()=>{if(state.size)captureScaling();},100);
      });
      scaleObserver.observe(document.body,{childList:true,subtree:true});
    }
    if(recapture||!scaledNodes.length)captureScaling();
    else{root.style.setProperty('--vk-text-scale',scales[state.size]);root.dataset.vkSize=String(state.size);}
    root.style.setProperty('--vk-panel-scale',String(Math.min(scales[state.size],1.35)));
  }

  // Hide photographs but preserve informative alternative text (and accessible image links).
  let imageRecords=new Map(), imageObserver=null;
  function processImages(){
    if(!main)return;
    for(const img of main.querySelectorAll('img')){
      if(imageRecords.has(img)||img.closest('#vk-a11y')||img.hidden)continue;
      const target=img.closest('picture')||img;
      if(target.hasAttribute('data-vk-image-hidden'))continue;
      const alt=(img.getAttribute('alt')||'').trim();
      const link=target.closest('a,button');
      if(link&&!alt&&!link.textContent.trim()&&!link.getAttribute('aria-label'))continue;
      let placeholder=null;
      if(alt){
        placeholder=document.createElement('span');placeholder.className='vk-a11y-image-alt';
        placeholder.textContent=alt;target.after(placeholder);
      }
      target.setAttribute('data-vk-image-hidden','');imageRecords.set(img,{target,placeholder});
    }
  }
  function hideImages(enabled){
    if(enabled){
      processImages();
      if(!imageObserver&&main){imageObserver=new MutationObserver(()=>{if(state.images)processImages();});imageObserver.observe(main,{childList:true,subtree:true});}
    }else{
      imageObserver?.disconnect();imageObserver=null;
      for(const {target,placeholder} of imageRecords.values()){target.removeAttribute('data-vk-image-hidden');placeholder?.remove();}
      imageRecords.clear();
    }
  }

  // A reading ruler follows pointer/touch/focused text. Alt+Up/Down also moves it.
  const guide=document.createElement('div');
  guide.id='vk-reading-guide';guide.hidden=true;guide.setAttribute('aria-hidden','true');document.body.append(guide);
  let rulerY=Math.round(innerHeight*.48);
  function moveGuide(y){
    rulerY=Math.max(3,Math.min(innerHeight-4,y));
    guide.style.top=rulerY+'px';
  }
  function guidePointer(e){if(state.guide&&!widget.contains(e.target))moveGuide(e.clientY+15);}
  document.addEventListener('pointermove',guidePointer,{passive:true});
  document.addEventListener('pointerdown',guidePointer,{passive:true});
  document.addEventListener('focusin',e=>{if(state.guide&&!widget.contains(e.target)){const r=e.target.getBoundingClientRect();moveGuide(r.bottom+4);}});
  window.addEventListener('resize',()=>{
    if(state.guide)moveGuide(rulerY);
    if(state.size){clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>applyScaling(true),180);}
  },{passive:true});

  function apply(recapture=false){
    root.classList.toggle('v4-dyslexic',Boolean(state.dyslexia));
    root.dataset.vkContrast=['normal','dark','light'][state.contrast];
    root.dataset.vkSpacing=String(state.spacing);
    root.dataset.vkLine=String(state.line);
    root.dataset.vkLinks=String(state.links);
    root.dataset.vkCursor=String(state.cursor);
    root.dataset.vkMotion=String(state.motion);
    root.dataset.vkImages=String(state.images);
    root.style.setProperty('--vk-panel-scale',String(Math.min(scales[state.size],1.35)));
    hideImages(Boolean(state.images));
    applyScaling(recapture);
    guide.hidden=!state.guide;if(state.guide)moveGuide(rulerY);
    render();save();
  }

  function stopSpeech(cancel=true){
    speechId++;speechMode='off';utterance=null;queue=[];speechError='';
    if(cancel&&canSpeak)window.speechSynthesis.cancel();
    render();
  }
  function chunkText(text){
    const sentences=text.replace(/\s+/g,' ').trim().match(/[^.!?。！？]+[.!?。！？]*|[.!?。！？]+/g)||[];
    const pieces=[];let current='';
    for(let sentence of sentences){
      sentence=sentence.trim();if(!sentence)continue;
      if(sentence.length>250){
        for(const part of sentence.match(/.{1,220}(?:\s|$)|.{1,220}/g)||[]){if(current){pieces.push(current);current='';}pieces.push(part.trim());}
      }else if((current+' '+sentence).trim().length>280){if(current)pieces.push(current);current=sentence;}
      else current=(current+' '+sentence).trim();
    }
    if(current)pieces.push(current);
    return pieces.filter(Boolean);
  }
  function speakNext(id){
    if(id!==speechId||speechMode==='off')return;
    if(speechIndex>=queue.length){stopSpeech(false);announce(tr('Pembacaan selesai','Reading finished'));return;}
    try{
      const u=new SpeechSynthesisUtterance(queue[speechIndex++]);utterance=u;u.lang=en?'en-US':'id-ID';u.rate=0.95;
      const voices=window.speechSynthesis.getVoices();
      const voice=voices.find(v=>v.localService&&v.lang.toLowerCase().startsWith(en?'en':'id'))||voices.find(v=>v.lang.toLowerCase().startsWith(en?'en':'id'));
      if(voice)u.voice=voice;
      u.onend=()=>{if(id===speechId)speakNext(id);};
      u.onerror=event=>{if(id!==speechId)return;stopSpeech(false);speechError=tr('Suara browser tidak tersedia. Periksa pengaturan suara perangkat.','Browser voice unavailable. Check your device speech settings.');render();announce(speechError);};
      window.speechSynthesis.speak(u);
    }catch(_){stopSpeech(false);speechError=tr('Pembacaan tidak dapat dimulai','Reading could not start');render();announce(speechError);}
  }
  function toggleSpeech(){
    if(!canSpeak)return;
    try{
      if(speechMode==='reading'){window.speechSynthesis.pause();speechMode='paused';render();return;}
      if(speechMode==='paused'){speechMode='reading';window.speechSynthesis.resume();render();return;}
      const content=main?.innerText?.trim()||'';
      queue=chunkText(content);speechIndex=0;
      if(!queue.length){speechError=tr('Tidak ada teks untuk dibaca','No readable text on this page');render();announce(speechError);return;}
      speechError='';speechMode='reading';speechId++;const id=speechId;render();speakNext(id);
    }catch(_){stopSpeech(false);speechError=tr('Pembacaan tidak tersedia','Reading unavailable');render();announce(speechError);}
  }

  function showOutline(){
    outlineList.replaceChildren();
    const headings=Array.from((main||document.body).querySelectorAll('h1,h2,h3,h4,h5,h6')).filter(h=>!widget.contains(h)&&h.getClientRects().length&&h.innerText.trim());
    for(const heading of headings){
      const item=document.createElement('button');item.type='button';item.className='vk-outline-item';
      item.style.setProperty('--vk-depth',Math.min(3,Number(heading.tagName[1])-1));
      item.textContent=heading.innerText.trim();
      item.addEventListener('click',()=>{
        setOpen(false,false);const had=heading.hasAttribute('tabindex');
        if(!had)heading.setAttribute('tabindex','-1');
        heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:'auto'});
        if(!had)heading.addEventListener('blur',()=>heading.removeAttribute('tabindex'),{once:true});
      });
      outlineList.append(item);
    }
    if(!headings.length){const empty=document.createElement('p');empty.textContent=tr('Tidak ada judul pada halaman ini.','No headings on this page.');outlineList.append(empty);}
    grid.hidden=true;outline.hidden=false;render();widget.querySelector('.vk-outline-back').focus();
  }
  function hideOutline(returnFocus=false){outline.hidden=true;grid.hidden=false;render();if(returnFocus)tiles.get('structure').button.focus();}
  function activate(key){
    if(key==='speech'){toggleSpeech();return;}
    if(key==='structure'){showOutline();return;}
    if(!Object.hasOwn(limits,key))return;
    state[key]=(state[key]+1)%(limits[key]+1);
    apply(key==='dyslexia'||key==='images');
    announce(tiles.get(key).name+': '+valueOf(key));
  }
  function setOpen(open,returnFocus=true){
    panel.hidden=!open;launch.setAttribute('aria-expanded',String(open));
    if(open){hideOutline();close.focus({preventScroll:true});}
    else{if(!outline.hidden)hideOutline();if(returnFocus)launch.focus({preventScroll:true});}
  }
  launch.addEventListener('click',()=>setOpen(panel.hidden));
  close.addEventListener('click',()=>setOpen(false));
  widget.querySelector('.vk-outline-back').addEventListener('click',()=>hideOutline(true));
  widget.querySelector('.vk-speech-stop').addEventListener('click',()=>{stopSpeech();tiles.get('speech').button.focus();announce(tr('Pembacaan dihentikan','Reading stopped'));});
  reset.addEventListener('click',()=>{state={...defaults};stopSpeech();hideOutline();apply(true);announce(tr('Semua pengaturan diatur ulang','All settings reset'));});
  document.addEventListener('keydown',e=>{
    if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey&&e.key.toLowerCase()==='a'){e.preventDefault();setOpen(panel.hidden);return;}
    if(e.key==='Escape'&&!panel.hidden){e.preventDefault();if(!outline.hidden)hideOutline(true);else setOpen(false);}
    if(state.guide&&e.altKey&&!e.ctrlKey&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();moveGuide(rulerY+(e.key==='ArrowUp'?-25:25));}
  });
  // Don't steal focus on outside clicks; users may continue to interact with the page.
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!widget.contains(e.target))setOpen(false,false);});
  window.addEventListener('pagehide',()=>{if(speechMode!=='off')stopSpeech();});
  apply(true);
  // Loaded fonts can change size calculations in active dyslexia/text-size modes.
  if(state.size&&document.fonts?.ready)document.fonts.ready.then(()=>{if(state.size)applyScaling(true);}).catch(()=>{});
})();
