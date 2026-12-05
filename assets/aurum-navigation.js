(() => {
  const header = document.querySelector('#header');

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 0);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('pageshow', updateHeader);
  updateHeader();

  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#navigation');
  const switcher = document.querySelector('.language-switch');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });

  const languagePath = switcher.getAttribute('href');
  const baseHref = location.protocol === 'file:' ? languagePath + 'index.html' : languagePath;
  function updateLanguageLink() {
    switcher.setAttribute('href', baseHref + location.hash);
  }
  window.addEventListener('hashchange', updateLanguageLink);
  updateLanguageLink();
})();
