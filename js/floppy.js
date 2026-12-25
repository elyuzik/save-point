(() => {
  const storageKey = 'save-point:saved';
  const triggers = [...document.querySelectorAll('[data-save]')];
  const status = document.querySelector('[data-save-status]');
  const label = document.querySelector('[data-save-label]');

  if (!triggers.length) {
    return;
  }

  const read = () => {
    try {
      return window.localStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  };

  const write = (value) => {
    try {
      if (value) {
        window.localStorage.setItem(storageKey, '1');
      } else {
        window.localStorage.removeItem(storageKey);
      }
    } catch {
      // Storage can be unavailable in private mode; the UI still works for the session.
    }
  };

  const render = (saved) => {
    triggers.forEach((trigger) => {
      trigger.classList.toggle('is-saved', saved);
      trigger.setAttribute('aria-pressed', String(saved));
    });

    if (status) {
      status.textContent = saved ? 'сохранено' : 'не сохранено';
      status.classList.toggle('is-saved', saved);
    }

    if (label) {
      label.textContent = saved ? 'сохранено' : 'сохранить';
    }
  };

  let saved = read();
  render(saved);

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      saved = !saved;
      write(saved);
      render(saved);
    });
  });
})();
