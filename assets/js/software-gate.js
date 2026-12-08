(() => {
  const d = document.getElementById('software-dialog');
  const l = document.getElementById('software-list');
  const b = document.getElementById('software-open');
  const f = document.getElementById('software-form');
  const m = document.getElementById('software-message');
  const p = document.getElementById('software-password');
  if (!d || !b || !f || !m || !p) return;
  const open = () => { if (typeof d.showModal === 'function' && !d.open) d.showModal(); };
  b.onclick = open;
  open();
  document.getElementById('software-cancel').onclick = () => d.close();
  f.onsubmit = async e => {
    e.preventDefault();
    m.textContent = '';
    try {
      const a = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p.value)));
      if (Array.from(a, x => x.toString(16).padStart(2, '0')).join('') === '301fa7e3f4e1d579a8038405e3139963d7b72e75141dc52309c79b2fced879ad') {
        l.hidden = false;
        b.hidden = true;
        d.close();
        f.reset();
      } else {
        m.textContent = 'Incorrect password / Kata sandi salah';
      }
    } catch {
      m.textContent = 'HTTPS is required.';
    }
  };
})();
