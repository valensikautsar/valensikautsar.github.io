/* Native modal viewer; without JS the image links still open the original. */
(() => {
  if (!document.querySelector('[data-photo-gallery]') || document.querySelector('.pg-dialog')) return;
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;
  dialog.className = 'pg-dialog';
  dialog.setAttribute('aria-label','Photo viewer');
  dialog.innerHTML = `<div class="pg-toolbar"><button type="button" data-pg-prev>Previous</button><span class="pg-position" aria-live="polite"></span><button type="button" data-pg-next>Next</button><button type="button" data-pg-close aria-label="Close photo viewer">Close</button></div><img class="pg-view-image" alt=""><p class="pg-view-caption"></p>`;
  document.body.append(dialog);
  const image=dialog.querySelector('.pg-view-image'), caption=dialog.querySelector('.pg-view-caption'), position=dialog.querySelector('.pg-position'), prev=dialog.querySelector('[data-pg-prev]'), next=dialog.querySelector('[data-pg-next]'), close=dialog.querySelector('[data-pg-close]');
  let links=[], index=0, trigger=null;
  function show(i) {
    index=Math.max(0,Math.min(links.length-1,i));
    const link=links[index], figure=link.closest('figure'), text=figure.querySelector('figcaption');
    image.src=link.href; image.alt=link.querySelector('img').alt;
    caption.textContent=text ? text.innerText.trim() : '';
    caption.hidden=!caption.textContent;
    position.textContent=`${index+1} / ${links.length}`;
    prev.disabled=index===0; next.disabled=index===links.length-1;
  }
  document.addEventListener('click',e=>{
    const link=e.target.closest('[data-pg-open]');
    if(!link || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const gallery=link.closest('[data-photo-gallery]'); if(!gallery)return;
    e.preventDefault(); trigger=link; links=[...gallery.querySelectorAll('[data-pg-open]')];
    show(links.indexOf(link)); dialog.showModal(); close.focus();
  });
  prev.addEventListener('click',()=>show(index-1)); next.addEventListener('click',()=>show(index+1)); close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}});
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return; const r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
  dialog.addEventListener('close',()=>{image.removeAttribute('src'); if(trigger)trigger.focus();});
})();
