(() => {
  const storageKey = 'site-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference = null;

  function readPreference(value) {
    return value === 'dark' || value === 'light' ? value : null;
  }

  try {
    preference = readPreference(localStorage.getItem(storageKey));
  } catch {
    // The theme can still be changed when storage is disabled.
  }

  function applyTheme() {
    root.dataset.theme = preference ?? (systemTheme.matches ? 'dark' : 'light');
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function updateControls() {
      applyTheme();
      toggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
      themeColor.content = getComputedStyle(root).getPropertyValue('--paper').trim();
    }

    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the new theme for the current page.
      }
      updateControls();
    });

    systemTheme.addEventListener('change', updateControls);
    window.addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) {
        preference = readPreference(event.newValue);
        updateControls();
      }
    });

    updateControls();
    toggle.hidden = false;
  });
})();
