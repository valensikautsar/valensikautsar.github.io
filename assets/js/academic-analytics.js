/* Academic Experience 4.27 — first-visit opt-in GA4; optional independent cookieless statistics. */
(() => {
  'use strict';
  const scriptConfig = document.currentScript?.dataset || {};
  const id = scriptConfig.measurementId || '';
  const cloudflareEnabled = scriptConfig.cloudflareEnabled === 'true';
  if (!/^G-[A-Z0-9]+$/.test(id) || location.hostname !== 'www.valensikautsar.com' || window.vkAcademicAnalyticsLoaded) return;
  window.vkAcademicAnalyticsLoaded = true;
  const key = 'vk-analytics-consent-v1';
  const en = document.documentElement.lang === 'en';
  const tr = (a,b) => en ? b : a;
  let consent = null, active = false;
  try { consent = localStorage.getItem(key); } catch (_) {}
  if (!['granted','denied'].includes(consent)) consent = null;
  const cleanURL = (input) => { try { const u = new URL(input); return ['http:','https:'].includes(u.protocol) ? u.origin + u.pathname : ''; } catch (_) { return ''; } };
  const pageURL = cleanURL(location.href) + (new URLSearchParams(location.search).get('lang') === 'en' ? '?lang=en' : '');
  function start() {
    if (active) return;
    active = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    const g = window.gtag;
    g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('js',new Date());
    g('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:pageURL,page_referrer:cleanURL(document.referrer)});
    g('event','page_view',{page_location:pageURL,page_referrer:cleanURL(document.referrer),page_title:document.title,language:en?'en':'id'});
    const script = document.createElement('script'); script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.append(script);
  }
  function emit(name,params={}) {
    if (!active || consent !== 'granted') return;
    window.gtag('event', name, { ...params, page_location:pageURL });
  }
  function save(value) { consent=value; try {localStorage.setItem(key,value);} catch (_) {} }
  function eraseCookies() {
    for (const item of document.cookie.split(';')) {
      const name=item.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain='+location.hostname, '; domain=.valensikautsar.com']) document.cookie=name+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax; Secure';
    }
  }
  const notice = document.createElement('section');
  notice.className='vk-analytics-notice'; notice.id='vk-analytics-preferences'; notice.hidden=true;
  notice.setAttribute('role','region'); notice.setAttribute('aria-label',tr('Preferensi analitik','Analytics preferences'));
  const heading=document.createElement('strong'); heading.textContent=tr('Preferensi privasi','Privacy preferences');
  const desc=document.createElement('p'); desc.textContent=tr('Izinkan Google Analytics untuk membantu memahami kunjungan ke website ini? Pilihan Anda tidak membatasi akses dan dapat diubah kapan saja. Nilai input kalkulator tidak dikirim.','Allow Google Analytics to help us understand website visits? Your choice does not restrict access and can be changed anytime. Calculator input values are not sent.');
  const policy=document.createElement('a'); policy.href='https://policies.google.com/privacy'; policy.target='_blank'; policy.rel='noopener noreferrer'; policy.textContent=tr('Kebijakan privasi Google','Google privacy policy');
  const actions=document.createElement('div'); actions.className='vk-analytics-actions';
  const yes=document.createElement('button'); yes.type='button'; yes.textContent=tr('Izinkan','Allow');
  const no=document.createElement('button'); no.type='button'; no.className='vk-analytics-decline'; no.textContent=tr('Tolak','Decline');
  actions.append(yes,no); const policyLine=document.createElement('p'); policyLine.append(policy);
  notice.append(heading,desc);
  if (cloudflareEnabled) {
    const cf=document.createElement('p'); cf.className='vk-analytics-cloudflare-note';
    cf.textContent=tr('Statistik agregat Cloudflare tanpa cookie berjalan terpisah dari pilihan Google Analytics. ','Cookieless Cloudflare aggregate statistics operate separately from your Google Analytics choice. ');
    const link=document.createElement('a'); link.href='https://www.cloudflare.com/privacypolicy/'; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent=tr('Privasi Cloudflare','Cloudflare privacy');
    cf.append(link); notice.append(cf);
  }
  notice.append(actions,policyLine);
  const settings=document.createElement('button'); settings.type='button'; settings.className='vk-analytics-settings'; settings.textContent=tr('Pengaturan privasi','Privacy settings');
  const footer=document.querySelector('.site-footer .copyright') || document.querySelector('.site-footer');
  settings.setAttribute('aria-controls',notice.id);
  settings.setAttribute('aria-expanded','false');
  const holder=document.createElement('div'); holder.className='vk-analytics-footer';
  holder.append(settings);
  (footer || document.body).append(holder);
  document.body.append(notice);
  let openedFromSettings=false;
  function showPreferences(open, fromSettings=false) {
    if(open) {
      openedFromSettings=fromSettings;
      notice.hidden=false;
      settings.setAttribute('aria-expanded','true');
      if(fromSettings) yes.focus({preventScroll:true});
    } else {
      notice.hidden=true;
      settings.setAttribute('aria-expanded','false');
      if(openedFromSettings) settings.focus({preventScroll:true});
      openedFromSettings=false;
    }
  }
  settings.onclick=()=>showPreferences(notice.hidden,true);
  notice.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();showPreferences(false);}});
  yes.onclick=()=>{save('granted');showPreferences(false);start();};
  no.onclick=()=>{save('denied');showPreferences(false);if(active){window['ga-disable-'+id]=true;active=false;eraseCookies();location.reload();}else{eraseCookies();}};
  // Show an unobtrusive first-visit banner, never load GA before explicit opt-in.
  if (consent==='granted') start();
  else if (consent===null) showPreferences(true);
  const appNames={coffeecalc:'coffee_carbon',fertimix:'fertimix',palmnutri:'palmnutri',palmbio:'palmbio',soiltexture:'soil_texture'};
  document.addEventListener('click',e=>{
    if (!active || consent!=='granted' || !(e.target instanceof Element)) return;
    const el=e.target.closest('a,button'); if(!el)return;
    if (el.closest('.vk-analytics-notice') || el===settings) return;
    if(el.matches('[data-v47-cite]')) {emit('citation_dialog_open');return;}
    if(el.closest('.v47-cite-dialog') && el.matches('[data-copy],[data-download]')) {
      const format=el.closest('.v47-cite-dialog').querySelector('[data-format]')?.value;
      const safeFormat=['citation','bib','ris'].includes(format)?format:'other';
      emit(el.matches('[data-copy]')?'citation_copy_click':'citation_download_click',{citation_format:safeFormat});return;
    }
    if(el.closest('.language-switch') && el.matches('a[lang]')) {const l=el.getAttribute('lang');if(['id','en'].includes(l))emit('language_select',{selected_language:l});return;}
    if(el.tagName!=='A')return;
    let u; try{u=new URL(el.href,location.href);}catch(_){return;}
    if(!['http:','https:'].includes(u.protocol))return;
    if (['doi.org','dx.doi.org'].includes(u.hostname)) {emit('doi_click');return;}
    if(el.closest('.pub-item,[data-v44-citation]') && /^(full text|teks lengkap)/i.test(el.textContent.trim())) {emit('full_text_click');return;}
    const local=['www.valensikautsar.com','valensikautsar.com','valensikautsar.github.io'].includes(u.hostname);
    const segment=u.pathname.split('/').filter(Boolean)[0];
    if(el.matches('.v4-launch') || (local && Object.hasOwn(appNames,segment)) || u.hostname==='nze-palmoil.com') {
      const name=local && Object.hasOwn(appNames,segment)?appNames[segment]:u.hostname==='nze-palmoil.com'?'nze_palm_oil':u.hostname.endsWith('.earthengine.app')?'oil_palm_carbon_estimator':'other';
      emit('scientific_tool_open',{tool_name:name});return;
    }
    if (el.closest('.academic-links') && ['scholar.google.com','www.scopus.com','orcid.org','sinta.kemdiktisaintek.go.id','sinta.kemdikbud.go.id'].includes(u.hostname)) emit('academic_profile_click',{profile_host:u.hostname});
  },true);
})();
