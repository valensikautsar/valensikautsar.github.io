/* Language for collection details is explicit in the URL; no service or storage needed. */
(() => {
  const root = document.documentElement;
  if (!root.hasAttribute('data-bilingual-detail')) return;
  const lang = root.dataset.readingLanguage === 'en' ? 'en' : 'id';
  for (const link of document.querySelectorAll('[data-reading-switch]')) {
    if (link.dataset.readingSwitch === lang) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  if (lang === 'en') {
    for (const link of document.querySelectorAll('[data-en-href]')) link.href = link.dataset.enHref;
    for (const img of document.querySelectorAll('[data-en-alt]')) img.alt = img.dataset.enAlt;
    const heading = document.querySelector('#main h1');
    if (heading) {
      const suffix = document.title.includes(' · ') ? ' · ' + document.title.split(' · ').pop() : '';
      document.title = heading.innerText.trim() + suffix;
    }
    const description = document.querySelector('#main .page-heading p');
    const meta = document.querySelector('meta[name="description"]');
    if (description && meta) meta.content = description.innerText.trim();
  }
})();
