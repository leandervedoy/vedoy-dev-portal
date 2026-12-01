(() => {
  'use strict';
  const root = document.documentElement;
  const toggles = [...document.querySelectorAll('[data-theme-toggle]')];
  const applyTheme = (theme) => {
    root.dataset.portalTheme = theme;
    toggles.forEach(button => {
      const dark = theme === 'dark';
      button.setAttribute('aria-label', dark ? 'Bytt til lyst tema' : 'Bytt til mørkt tema');
      button.querySelector('[data-theme-label]').textContent = dark ? 'Lys' : 'Mørk';
      button.querySelector('[data-theme-icon]').textContent = dark ? '☼' : '◐';
    });
  };
  let saved;
  try { saved = localStorage.getItem('vedoy-portal-theme'); } catch {}
  applyTheme(saved === 'dark' ? 'dark' : 'light');
  toggles.forEach(button => button.addEventListener('click', () => {
    const theme = root.dataset.portalTheme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('vedoy-portal-theme', theme); } catch {}
  }));
  const menuButton = document.querySelector('.portal-menu-toggle');
  const menu = document.querySelector('#portal-mobile-nav');
  if (menuButton && menu) {
    const setOpen = open => { menu.hidden = !open; menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Lukk meny' : 'Åpne meny'); };
    menuButton.addEventListener('click', () => setOpen(menu.hidden));
    menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('click', event => { if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) setOpen(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { setOpen(false); menuButton.focus(); } });
    matchMedia('(min-width:851px)').addEventListener('change', event => { if(event.matches) setOpen(false); });
  }
  const universe = document.querySelector('.developer-universe');
  if (universe && matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    universe.addEventListener('pointermove', event => {
      const rect = universe.getBoundingClientRect();
      universe.style.setProperty('--pointer-x', ((event.clientX - rect.left) / rect.width * 12 - 6) + 'px');
      universe.style.setProperty('--pointer-y', ((event.clientY - rect.top) / rect.height * 12 - 6) + 'px');
    });
    universe.addEventListener('pointerleave', () => { universe.style.setProperty('--pointer-x', '0px'); universe.style.setProperty('--pointer-y', '0px'); });
  }
})();
