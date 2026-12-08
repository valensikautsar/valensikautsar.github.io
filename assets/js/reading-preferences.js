(() => {
  const root = document.documentElement, key = 'vk-reading-v4';
  const en = (root.dataset.readingLanguage || root.lang) === 'en';
  const copy = en ? {
    title: 'Dyslexia-friendly reading',
    description: 'Dyslexia is a learning difference that can affect the ease and fluency of reading and spelling. It is not a measure of intelligence or academic ability. This website offers an optional reading font to support a more comfortable experience for visitors who prefer it. Reading preferences differ from person to person; this setting is not a treatment and may not benefit everyone. You can turn it on or off at any time.',
    label: 'Dyslexia-friendly reading mode',
    labelShort: 'Dyslexia',
    on: 'ON', off: 'OFF'
  } : {
    title: 'Mode baca ramah disleksia',
    description: 'Disleksia merupakan perbedaan dalam proses belajar yang dapat memengaruhi kelancaran membaca dan mengeja. Disleksia tidak mencerminkan tingkat kecerdasan atau kemampuan akademik seseorang. Website ini menyediakan pilihan jenis huruf untuk mendukung kenyamanan membaca bagi pengunjung yang merasa terbantu dengan tampilan tersebut. Kebutuhan membaca setiap orang berbeda; fitur ini bukan terapi dan manfaatnya dapat berbeda antarindividu. Pilihan ini dapat diaktifkan atau dinonaktifkan kapan saja.',
    label: 'Mode baca ramah disleksia',
    labelShort: 'Dyslexia',
    on: 'ON', off: 'OFF'
  };
  let enabled = false, dismissed = false;
  try { enabled = JSON.parse(localStorage.getItem(key) || '{}').font === 'dyslexic'; } catch {}

  const w = document.createElement('div'); w.id = 'v4-reading';
  const b = document.createElement('button'); b.id = 'v4-reading-toggle'; b.type = 'button';
  const text = document.createElement('span'); text.className = 'v49-reading-label';
  const state = document.createElement('span'); state.className = 'v48-reading-state'; state.setAttribute('aria-hidden','true');
  const tip = document.createElement('div'); tip.id = 'v48-reading-tip'; tip.setAttribute('role','tooltip');
  const title = document.createElement('strong'); title.textContent = copy.title;
  const description = document.createElement('p'); description.textContent = copy.description;
  tip.append(title, description);
  b.append(text, state); w.append(b, tip); document.body.append(w);
  b.setAttribute('aria-describedby', tip.id);

  function apply() {
    root.classList.toggle('v4-dyslexic', enabled);
    b.setAttribute('aria-pressed', String(enabled));
    b.setAttribute('aria-label', copy.label);
    text.textContent = copy.labelShort;
    state.textContent = enabled ? copy.on : copy.off;
    try { localStorage.setItem(key, JSON.stringify({ font: enabled ? 'dyslexic' : 'standard' })); } catch {}
  }
  function reveal() { dismissed = false; w.classList.remove('v48-tip-dismissed'); }
  function dismiss() { dismissed = true; w.classList.add('v48-tip-dismissed'); }
  w.addEventListener('pointerenter', reveal);
  b.addEventListener('focus', reveal);
  b.addEventListener('click', () => { enabled = !enabled; apply(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (w.matches(':hover') || w.contains(document.activeElement)) && !dismissed) dismiss();
  });
  apply();
})();
