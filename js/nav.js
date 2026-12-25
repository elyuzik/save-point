(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (!toggle || !menu) {
    return;
  }

  const closeButton = menu.querySelector('[data-menu-close]');
  const links = menu.querySelectorAll('a');
  const focusable = () => [...menu.querySelectorAll('a, button')].filter((el) => !el.disabled);

  const open = () => {
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-open');
    closeButton?.focus();
  };

  const close = (returnFocus = true) => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-open');
    if (returnFocus) {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => {
    if (menu.hidden) {
      open();
    } else {
      close();
    }
  });

  closeButton?.addEventListener('click', () => close());

  links.forEach((link) => {
    link.addEventListener('click', () => close(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      close();
    }
  });

  menu.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || menu.hidden) {
      return;
    }

    const items = focusable();
    if (!items.length) {
      return;
    }

    const first = items[0];
    const last = items[items.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
