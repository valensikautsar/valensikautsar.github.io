/* Article detail: local citations, reading time, and navigable contents. */
(()=>{
  function init(){
    const article=document.querySelector('.article-two-column');if(!article)return;
    const body=article.querySelector('.article-body'),toc=article.querySelector('[data-article-toc]');if(!body||!toc)return;
    const lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'id';
    const area=body.querySelector('[data-content-lang="'+lang+'"]')||body;
    const t=(id,en)=>lang==='en'?en:id;
    const byline=area.querySelector('.article-byline');
    const authorRaw=(article.dataset.author||'').trim()||(byline?byline.textContent.trim():'');
    const names=authorRaw.replace(/^(?:authors?|penulis)\s*:\s*/i,'').split(/\s*(?:;|\band\b|\bdan\b|&)\s*/i).map(x=>x.trim()).filter(Boolean);
    const person=name=>{
      if(name==='Valensi Kautsar')return {full:name,last:'Kautsar',initials:'V.'};
      if(name==='Kuni Faizah')return {full:name,last:'Faizah',initials:'K.'};
      if(name.includes(',')){const [last,...rest]=name.split(',');return {full:rest.join(',').trim()+' '+last.trim(),last:last.trim(),initials:rest.join(' ').trim().split(/\s+/).filter(Boolean).map(x=>x[0]+'.').join(' ')};}
      // Preserve unknown names as supplied: a family name is not assumed.
      return {full:name,last:name,initials:''};
    };
    const authors=names.map(person),authorEl=article.querySelector('[data-article-author]');
    authorEl.textContent=authors.length?authors.map(a=>a.full).join(t(' dan ',' and ')):t('Tidak tercantum','Not stated');
    if(byline&&authors.length)body.querySelectorAll('.article-byline').forEach(el=>el.hidden=true);
    const wordCount=(area.innerText||area.textContent||'').trim().split(/\s+/).filter(Boolean).length;
    article.querySelector('[data-article-readtime]').textContent=Math.max(1,Math.ceil(wordCount/200))+' '+t('menit','min read');
    const titleEl=article.querySelector('h1');
    const title=(titleEl.querySelector('[data-content-lang="'+lang+'"]')||titleEl).textContent.trim();
    const site=article.dataset.siteName||'Valensi Kautsar';
    const date=article.dataset.published||'',validDate=/^\d{4}-\d{2}-\d{2}$/.test(date),year=validDate?date.slice(0,4):'n.d.';
    const dateObj=validDate?new Date(date+'T00:00:00Z'):null;
    const fullDate=validDate?new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(dateObj):'';
    const apaDate=validDate?year+', '+new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',timeZone:'UTC'}).format(dateObj):'n.d.';
    const url=new URL(location.href);url.hash='';url.search='';if(lang==='en')url.searchParams.set('lang','en');
    const address=url.href;
    const apaNames=authors.map(a=>a.initials?a.last+', '+a.initials:a.full);
    const joinNames=(arr,conjunction)=>arr.length>1?arr.slice(0,-1).join(', ')+(arr.length>2?', ':' ')+conjunction+' '+arr[arr.length-1]:arr[0]||'';
    const bibEscape=s=>String(s).replace(/\\/g,'\\textbackslash{}').replace(/[{}%&_#$]/g,c=>'\\'+c);
    const key=(authors[0]?.last||'article').toLowerCase().replace(/[^a-z0-9]/g,'')+(validDate?year:'')+'_'+(location.pathname.split('/').filter(Boolean).pop()||'article').replace(/[^a-zA-Z0-9]/g,'_');
    function citation(style){
      if(style==='apa')return (authors.length?(apaNames.length>1?apaNames.slice(0,-1).join(', ')+', & '+apaNames[apaNames.length-1]:apaNames[0])+' ('+apaDate+'). '+title+'. ':title+'. ('+apaDate+'). ')+site+'. '+address;
      if(style==='harvard')return (authors.length?joinNames(apaNames,'and')+' ('+year+') ‘'+title+'’, ': '‘'+title+'’ ('+year+'), ')+site+'. Available at: '+address;
      if(style==='ieee')return (authors.length?joinNames(authors.map(a=>a.initials?a.initials+' '+a.last:a.full),'and')+', ':'')+'“'+title+',” '+site+(fullDate?', '+fullDate:'')+'. [Online]. Available: '+address;
      if(style==='bibtex')return '@misc{'+key+',\n'+(authors.length?'  author = {'+authors.map(a=>bibEscape(a.initials?a.last+', '+a.full.slice(0,a.full.lastIndexOf(a.last)).trim():a.full)).join(' and ')+'},\n':'')+'  title = {'+bibEscape(title)+'},\n'+(validDate?'  year = {'+year+'},\n':'')+'  howpublished = {'+bibEscape(site)+'},\n  url = {'+bibEscape(address)+'}\n}';
      return ['TY  - ELEC',...authors.map(a=>'AU  - '+(a.initials?a.last+', '+a.full.slice(0,a.full.lastIndexOf(a.last)).trim():a.full)),'TI  - '+title,...(validDate?['PY  - '+year,'DA  - '+date.replace(/-/g,'/')]:[]),'T2  - '+site,'UR  - '+address,'ER  - '].join('\n');
    }
    const select=article.querySelector('#article-cite-style'),out=article.querySelector('[data-citation-text]'),status=article.querySelector('.article-citation-status'),download=article.querySelector('[data-citation-download]');
    function updateCitation(){out.textContent=citation(select.value);download.hidden=!['bibtex','ris'].includes(select.value);download.textContent=select.value==='bibtex'?'Download .bib':'Download .ris';status.textContent='';}
    select.addEventListener('change',updateCitation);updateCitation();
    article.querySelector('[data-citation-copy]').addEventListener('click',async()=>{try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(out.textContent);}else{const el=document.createElement('textarea');el.value=out.textContent;el.style.position='fixed';el.style.opacity='0';document.body.append(el);el.select();const ok=document.execCommand('copy');el.remove();if(!ok)throw Error('copy');}status.textContent=t('Sitasi disalin.','Citation copied.');}catch(_){const range=document.createRange();range.selectNodeContents(out);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent=t('Tekan Ctrl+C untuk menyalin.','Press Ctrl+C to copy.');}});
    download.addEventListener('click',()=>{const uri=URL.createObjectURL(new Blob([out.textContent+'\n'],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=uri;link.download=key+(select.value==='bibtex'?'.bib':'.ris');document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(uri),1000);});
    const headings=[...area.querySelectorAll('h2,h3')].filter(h=>h.textContent.trim());
    toc.replaceChildren();toc.hidden=!headings.length;
    if(headings.length){const heading=document.createElement('h2');heading.textContent='Table of Contents';const ul=document.createElement('ul'),links=[];headings.forEach((h,i)=>{h.id='article-section-'+lang+'-'+(i+1);const li=document.createElement('li');if(h.tagName==='H3')li.className='sub';const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.trim();li.append(a);ul.append(li);links.push(a);});toc.append(heading,ul);
      function active(){let idx=0;for(let i=0;i<headings.length;i++){if(headings[i].getBoundingClientRect().top<=130)idx=i;else break;}links.forEach((a,i)=>{if(i===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
      window.addEventListener('scroll',active,{passive:true});active();
      if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView();}
    }
    article.querySelectorAll('a[data-article-related], .article-body a[href^="/articles/"]').forEach(a=>{const u=new URL(a.href,location.href);if(lang==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');a.href=u.href;});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
