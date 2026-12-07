(() => {
  const root=document.querySelector('[data-sch-directory]'); if(!root)return;
  const items=[...root.querySelectorAll('[data-sch-item]')], search=root.querySelector('[data-sch-search]'), country=root.querySelector('[data-sch-country]'), level=root.querySelector('[data-sch-level]'), count=root.querySelector('[data-sch-count]'), empty=root.querySelector('[data-sch-empty]');
  const split=s=>(s||'Other').split(',').map(x=>x.trim()).filter(Boolean);
  const levels={S1:'Undergraduate (S1)',S2:'Master’s (S2)',S3:'Doctoral (S3)',Exchange:'Exchange',Research:'Research',Other:'Other / various schemes'};
  const en=document.documentElement.lang==='en';
  function populate(select,values,labels={}) { for(const v of values){const o=document.createElement('option');o.value=v;o.textContent=labels[v]||v;select.append(o);} }
  populate(country,[...new Set(items.map(i=>i.dataset.country))].sort((a,b)=>a.localeCompare(b)));
  const allLevels=[...new Set(items.flatMap(i=>split(i.dataset.levels)))]; populate(level,[...Object.keys(levels).filter(x=>allLevels.includes(x)),...allLevels.filter(x=>!(x in levels)).sort()],levels);
  function update(){let visible=0;const q=search.value.toLocaleLowerCase().trim();for(const i of items){const hay=(i.textContent+' '+i.dataset.keywords).toLocaleLowerCase();const match=(!q||hay.includes(q))&&(!country.value||i.dataset.country===country.value)&&(!level.value||split(i.dataset.levels).includes(level.value));i.hidden=!match;if(match)visible++;}count.textContent=en?`${visible} of ${items.length} scholarship opportunities`:`${visible} dari ${items.length} peluang beasiswa`;empty.hidden=visible!==0;}
  search.addEventListener('input',update);country.addEventListener('change',update);level.addEventListener('change',update);update();
})();
