(() => {
  const root = document.querySelector('.software-library-v429');
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-software-platform]')];
  const items = [...root.querySelectorAll('.sl-file-row[data-platform]')];
  const title = root.querySelector('#software-list-title');
  const empty = root.querySelector('#software-empty');
  const list = root.querySelector('#software-list');
  const catalogue = root.querySelector('#software-catalogue');
  const access = root.querySelector('#software-open');
  const match = (item, platform) => {
    const value = (item.dataset.platform || '').toLowerCase();
    return value.includes(platform) || (platform === 'macos' && /mac os|os x|macintosh/.test(value));
  };
  function apply(platform) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.softwarePlatform === platform)));
    let last = null;
    items.forEach(item => {
      const show = match(item, platform);
      item.hidden = !show;
      item.classList.remove('sl-last-visible');
      if (show) last = item;
    });
    if (last) last.classList.add('sl-last-visible');
    title.textContent = platform === 'macos' ? 'macOS' : 'Windows';
    empty.hidden = Boolean(last);
    catalogue.hidden = !last;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.softwarePlatform);
    if (list.hidden && access) access.click();
  }));
  apply('windows');
})();
