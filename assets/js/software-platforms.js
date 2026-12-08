(() => {
  const root = document.querySelector('.v48-software');
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-software-platform]')];
  const items = [...root.querySelectorAll('[data-platform]')];
  const count = root.querySelector('#software-count');
  const empty = root.querySelector('#software-empty');
  let selected = 'all';
  function apply(platform) {
    selected = platform;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.softwarePlatform === selected)));
    let visible = 0;
    items.forEach(item => {
      const value = item.dataset.platform.toLowerCase();
      const match = selected === 'all' || value.includes(selected) || (selected === 'macos' && /mac os|os x|macintosh/.test(value));
      item.hidden = !match;
      if (match) visible++;
    });
    count.textContent = `${visible} ${count.dataset.label}`;
    empty.hidden = visible !== 0;
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    const value = b.dataset.softwarePlatform;
    apply(value === selected ? 'all' : value);
    const list = root.querySelector('#software-list');
    if (list.hidden) root.querySelector('#software-open').click();
  }));
  apply('all');
})();
