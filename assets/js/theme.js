/* Dark / Light Theme Toggle — Default: Warm Architectural Light (v2) */
(function () {
  const STORAGE_KEY = 'site_theme_v2';
  const DEFAULT_THEME = 'light';
  const isFileProtocol = window.location.protocol === 'file:';

  function getSavedTheme() {
    if (isFileProtocol) {
      if (window.name === 'site_theme_v2:light') return 'light';
      if (window.name === 'site_theme_v2:dark') return 'dark';
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return DEFAULT_THEME;
  }

  function saveTheme(theme) {
    if (isFileProtocol) {
      window.name = 'site_theme_v2:' + theme;
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      const isLight = theme === 'light';
      btn.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';
      const isEn = document.documentElement.lang === 'en';
      const label = isLight
        ? (isEn ? 'Switch to dark mode' : 'Koyu moda geç')
        : (isEn ? 'Switch to light mode' : 'Açık moda geç');
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    if (persist) {
      saveTheme(theme);
    }
  }

  function syncTheme() {
    applyTheme(getSavedTheme(), false);
  }

  // Apply immediately before paint to prevent flash
  document.documentElement.setAttribute('data-theme', getSavedTheme());

  function bindToggle() {
    syncTheme();
    const btn = document.getElementById('themeToggle');
    if (btn && !btn.dataset.themeBound) {
      btn.dataset.themeBound = 'true';
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindToggle);
  } else {
    bindToggle();
  }

  window.addEventListener('pageshow', syncTheme);
  window.addEventListener('site:langchange', syncTheme);
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) syncTheme();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncTheme();
  });
})();
