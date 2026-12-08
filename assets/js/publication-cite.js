(()=>{
  const group=document.querySelector('[data-v44-citation]');if(!group)return;
  const button=group.querySelector('[data-v44-copy]'),status=document.querySelector('.v4-cite-status');
  if(!button)return;
  const d=group.dataset;
  const doi=(d.doi||'').trim().replace(/^https?:\/\/doi\.org\//i,'').replace(/^doi:\s*/i,'');
  const journal=[d.venue,(d.volume||'')+(d.issue?'('+d.issue+')':''),d.pages].filter(Boolean).join(', ');
  const citation=[(d.authors||'').replace(/;\s*/g,', '),d.year?'('+d.year+').':'',d.title+(d.title.endsWith('.')?'':'.'),journal?journal+'.':'',doi.startsWith('10.')?'https://doi.org/'+doi:d.url].filter(Boolean).join(' ');
  button.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(citation);if(status)status.textContent=document.documentElement.lang==='en'?'Citation copied.':'Sitasi disalin.';}
    catch{window.prompt('Copy citation / Salin sitasi:',citation);}
  });
})();
