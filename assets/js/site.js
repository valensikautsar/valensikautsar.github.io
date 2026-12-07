'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (menu && nav) menu.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); menu.setAttribute('aria-expanded', String(open)); });
document.querySelectorAll('[data-filter]').forEach(filter => {
 const section=filter.closest('.directory'), entries=[...section.querySelectorAll('[data-entry]')], search=filter.querySelector('[data-search]'), category=filter.querySelector('[data-category]'), year=filter.querySelector('[data-year]');
 function populate(select,key){if(!select)return; const values=[...new Set(entries.map(e=>e.dataset[key]).filter(Boolean))].sort((a,b)=>key==='year'?Number(b)-Number(a):a.localeCompare(b)); for(const value of values){const o=document.createElement('option');o.value=value;o.textContent=value;select.append(o);}}
 populate(category,'category');populate(year,'year');
 function update(){let count=0;for(const e of entries){const visible=(e.textContent+' '+(e.dataset.searchText||'')).toLowerCase().includes(search.value.trim().toLowerCase())&&(!category.value||e.dataset.category===category.value)&&(!year||!year.value||e.dataset.year===year.value); e.hidden=!visible;if(visible)count++;}const empty=section.querySelector('[data-no-results]');if(empty)empty.hidden=count!==0;}
 search.addEventListener('input',update);category.addEventListener('change',update);if(year)year.addEventListener('change',update);
});
