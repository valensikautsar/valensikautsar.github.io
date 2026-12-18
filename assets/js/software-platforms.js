(() => {
  const root = document.querySelector('.software-library-v428');
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-software-platform]')];
  const items = [...root.querySelectorAll('.sl-card[data-platform]')];
  const count = root.querySelector('#software-count');
  const title = root.querySelector('#software-list-title');
  const empty = root.querySelector('#software-empty');
  const list = root.querySelector('#software-list');
  const access = root.querySelector('#software-open');
  const match = (item, platform) => {
    const value = (item.dataset.platform || '').toLowerCase();
    return value.includes(platform) || (platform === 'macos' && /mac os|os x|macintosh/.test(value));
  };
  const label = platform => platform === 'macos' ? 'macOS' : 'Windows';
  buttons.forEach(button => {
    const platform = button.dataset.softwarePlatform;
    const total = items.filter(item => match(item, platform)).length;
    button.querySelector('.sl-platform-count').textContent = `${total} ${count.dataset.label}`;
  });
  function apply(platform) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.softwarePlatform === platform)));
    let visible = 0;
    items.forEach(item => {
      const show = match(item, platform);
      item.hidden = !show;
      if (show) visible++;
    });
    title.textContent = label(platform);
    count.textContent = `${visible} ${count.dataset.label}`;
    empty.hidden = visible !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.softwarePlatform);
    if (list.hidden && access) access.click();
  }));
  apply('windows');
})();
