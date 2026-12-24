(() => {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const storageKey = 'portfolio-theme-preference';
  let storedPreference = null;

  try {
    storedPreference = window.localStorage.getItem(storageKey);
  } catch {
    // Theme initialization should continue when browser storage is unavailable.
  }

  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  const theme =
    storedPreference === 'light' || storedPreference === 'dark'
      ? storedPreference
      : prefersDark
        ? 'dark'
        : 'light';
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  themeColorMeta?.setAttribute('content', theme === 'dark' ? '#0a0e14' : '#f4f8f9');
})();
