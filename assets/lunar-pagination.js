(() => {
  function pageLink(direction, label, page) {
    const link = document.createElement('a');
    link.className = 'lunar-pagination-link lunar-pagination-' + direction;
    link.href = page.href;
    link.rel = direction;

    const caption = document.createElement('span');
    caption.className = 'lunar-pagination-caption';
    caption.textContent = label;
    const title = document.createElement('strong');
    title.textContent = page.title;
    link.append(caption, title);
    return link;
  }

  function renderPagination() {
    const article = document.querySelector('#main');
    if (!article) return;
    article.parentElement.querySelector(':scope > .lunar-pagination')?.remove();

    const current = location.hash.split('?')[0];
    if (!current || current === '#/') return;

    const routes = new Map();
    for (const link of document.querySelectorAll('.sidebar-nav a.page-link[href^="#/"]')) {
      const href = link.getAttribute('href');
      const title = link.textContent.trim();
      if (title && !href.includes('?') && !routes.has(href)) {
        routes.set(href, { href, title });
      }
    }

    const pages = Array.from(routes.values());
    const index = pages.findIndex(page => page.href === current);
    if (index === -1) return;

    const nav = document.createElement('nav');
    nav.className = 'lunar-pagination';
    nav.setAttribute('aria-label', '文档翻页');
    nav.setAttribute('data-nosearch', '');

    const previous = pages[index - 1];
    const next = pages[index + 1];
    if (previous) nav.append(pageLink('prev', '👈上一页', previous));
    if (next) nav.append(pageLink('next', '下一页👉', next));
    if (nav.childElementCount) article.after(nav);
  }

  const config = window.$docsify;
  config.plugins = [...(config.plugins || []), hook => hook.doneEach(renderPagination)];
})();
