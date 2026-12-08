(()=>{
  const root=document.documentElement,key='vk-reading-v4';
  let enabled=false;
  try{enabled=JSON.parse(localStorage.getItem(key)||'{}').font==='dyslexic'}catch{}
  const w=document.createElement('div');w.id='v4-reading';
  const b=document.createElement('button');b.id='v4-reading-toggle';b.type='button';
  w.append(b);document.body.append(w);
  const apply=()=>{
    root.classList.toggle('v4-dyslexic',enabled);
    b.setAttribute('aria-pressed',String(enabled));
    b.setAttribute('aria-label','Dyslexic mode');
    b.title='Dyslexic mode: '+(enabled?'ON':'OFF');
    b.textContent='Dyslexic '+(enabled?'ON':'OFF');
    try{localStorage.setItem(key,JSON.stringify({font:enabled?'dyslexic':'standard'}))}catch{}
  };
  b.addEventListener('click',()=>{enabled=!enabled;apply()});apply();
})();
