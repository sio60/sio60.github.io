(() => {
  'use strict';
  document.body.classList.add('show-header');
  const links = [...document.querySelectorAll('.site-header nav a')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        for (const a of links) {
          if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        }
      }
    }, {rootMargin: '-15% 0px -55% 0px'});
    for (const id of ['about','experience','awards','projects']) {
      const node = document.getElementById(id); if (node) observer.observe(node);
    }
  }
})();
