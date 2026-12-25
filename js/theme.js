(() => {
  const storageKey = 'save-point:theme';
  const modes = ['light', 'dark', 'auto'];
  const labels = {
    light: 'светлая',
    dark: 'тёмная',
    auto: 'авто',
  };

  const root = document.documentElement;
  const buttons = [...document.querySelectorAll('[data-theme-toggle]')];
  const labelsElements = [...document.querySelectorAll('[data-theme-label]')];

  const normalize = (value) => (modes.includes(value) ? value : 'light');
  const current = () => normalize(root.dataset.theme);

  const render = () => {
    const theme = current();
    root.dataset.theme = theme;

    labelsElements.forEach((element) => {
      element.textContent = labels[theme];
    });

    buttons.forEach((button) => {
      button.setAttribute('aria-label', `Тема: ${labels[theme]}`);
      button.title = `Тема: ${labels[theme]}`;
    });
  };

  if (!buttons.length) {
    return;
  }

  render();

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const index = modes.indexOf(current());
      const next = modes[(index + 1) % modes.length];

      root.dataset.theme = next;

      try {
        window.localStorage.setItem(storageKey, next);
      } catch {
        // Storage may be unavailable; the theme still changes for this session.
      }

      render();
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey) {
      return;
    }

    root.dataset.theme = normalize(event.newValue);
    render();
  });
})();
