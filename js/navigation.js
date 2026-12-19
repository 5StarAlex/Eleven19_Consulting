(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');
  if (!toggle || !nav) return;
  const links = [...nav.querySelectorAll('[data-nav]')];
  const path = location.pathname.toLowerCase();
  const page = path.includes('industries') ? 'industries' : path.includes('services') ? 'services' : 'home';
  const sections = page === 'home'
    ? [
        { id: 'home', nav: 'home' },
        { id: 'about', nav: 'about' },
        { id: 'expertise', nav: 'expertise' }
      ]
    : page === 'industries'
      ? [
          { id: 'industries-overview', nav: 'industries' },
          { id: 'selected-experience', nav: 'industries' },
          { id: 'sectors', nav: 'industries' }
        ]
      : [
        { id: 'capabilities', nav: 'expertise' },
        { id: 'industries', nav: 'industries' },
        { id: 'contact', nav: 'contact' }
      ];

  const setActive = key => {
    links.forEach(link => {
      const active = link.dataset.nav === key;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };

  const scrollToHash = (behavior = 'auto') => {
    const id = location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, top), behavior });
  };

  const keyFromHash = () => {
    const hash = location.hash.slice(1);
    if (!hash) return page === 'home' ? 'home' : page === 'industries' ? 'industries' : 'expertise';
    if (page === 'home' && hash === 'founder') return 'about';
    if (page === 'services' && ['partnerships', 'events', 'philanthropy', 'civic', 'nonprofit'].includes(hash)) return 'expertise';
    return sections.find(section => section.id === hash)?.nav;
  };

  const updateFromScroll = () => {
    const marker = window.scrollY + Math.min(window.innerHeight * .32, 260);
    let current = sections[0].nav;
    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element && element.offsetTop <= marker) current = section.nav;
    });
    setActive(current);
  };

  setActive(keyFromHash() || sections[0].nav);
  window.addEventListener('hashchange', () => {
    setActive(keyFromHash() || sections[0].nav);
    requestAnimationFrame(() => scrollToHash());
  });
  window.addEventListener('popstate', () => setActive(keyFromHash() || sections[0].nav));
  window.addEventListener('scroll', updateFromScroll, { passive: true });
  window.addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(() => scrollToHash())));
  links.forEach(link => link.addEventListener('click', event => {
    setActive(link.dataset.nav);
    const url = new URL(link.href, location.href);
    if (url.pathname === location.pathname && url.hash) {
      event.preventDefault();
      history.pushState(null, '', url.hash);
      scrollToHash('smooth');
    }
  }));
  const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); toggle.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) close(); });
})();
