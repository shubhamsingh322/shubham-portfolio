(() => {
  const header = document.querySelector('#menu');
  const panel = header.querySelector('.navbar-mobile-wrap');
  const toggle = header.querySelector('.mobile-icon-wrap');
  panel.setAttribute('data-lenis-prevent', '');
  toggle.setAttribute('role', 'button');
  toggle.setAttribute('aria-label', 'Menu');
  toggle.tabIndex = 0;
  // Follow the animated panel height, including closes triggered by navigation.
  new ResizeObserver(([entry]) => {
    const open = entry.contentRect.height > 0;
    header.classList.toggle('mobile-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
  }).observe(panel);
  toggle.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle.click();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('mobile-open')) {
      toggle.click();
      toggle.focus();
    }
  });
})();
