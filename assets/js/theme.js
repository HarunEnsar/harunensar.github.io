/* Dark / Light Theme Toggle with cross-page, BFCache, multi-tab & file:// persistence */
(function () {
  const STORAGE_KEY = 'site_theme';
  const isFileProtocol = window.location.protocol === 'file:';

  function getSavedTheme() {
    if (isFileProtocol) {
      if (window.name === 'site_theme:light') return 'light';
      if (window.name === 'site_theme:dark') return 'dark';
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark';
  }

  function saveTheme(theme) {
    if (isFileProtocol) {
      window.name = 'site_theme:' + theme;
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
      const label = isLight ? 'Gece moduna geç' : 'Gündüz moduna geç';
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

  // Apply saved theme immediately
  document.documentElement.setAttribute('data-theme', getSavedTheme());

  function bindToggle() {
    syncTheme();
    const btn = document.getElementById('themeToggle');
    if (btn && !btn.dataset.themeBound) {
      btn.dataset.themeBound = 'true';
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindToggle);
  } else {
    bindToggle();
  }

  // Sync when returning via browser Back/Forward cache (BFCache)
  window.addEventListener('pageshow', syncTheme);

  // Sync when switching back to a tab or when another tab changes theme
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) syncTheme();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncTheme();
  });
})();
