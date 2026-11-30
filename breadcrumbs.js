// Shared breadcrumbs for course.html and the learning path hubs.
// Root crumb is where the learner started: Catalog (?from=catalog) or Home.
(function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function root(from) {
    return from === 'catalog'
      ? { label: 'Catalog', href: 'catalog.html', cls: 'is-root' }
      : { label: 'Home', href: 'index.html', cls: 'is-root' };
  }

  // items: { label, href?, onClick?, icon?, current?, cls?, back? }
  function render(ol, items) {
    ol.innerHTML = '';
    items.forEach(it => {
      const li = document.createElement('li');
      li.className = 'crumb' + (it.cls ? ' ' + it.cls : '');
      const tag = it.current ? 'span' : (it.href ? 'a' : 'button');
      const el = document.createElement(tag);
      el.className = 'crumb-link' + (it.current ? ' crumb-current' : '') + (it.back ? ' is-back' : '');
      if (it.current) el.setAttribute('aria-current', 'page');
      if (tag === 'a') el.href = it.href;
      if (tag === 'button') el.type = 'button';
      if (it.onClick && !it.current) el.addEventListener('click', it.onClick);
      el.title = it.label;
      el.innerHTML = (it.icon ? `<span class="crumb-chip" aria-hidden="true"><i class="ico ico-${it.icon}"></i></span>` : '') +
        `<span class="crumb-text">${esc(it.label)}</span>`;
      li.appendChild(el);
      ol.appendChild(li);
    });
  }

  window.LearnCrumbs = { root, render };
})();
