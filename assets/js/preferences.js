/* Apply the HD2Lab shared theme before paint (hd2-theme, mlstudy-theme kept as a fallback). */
(() => {
  let theme;
  try {
    theme = localStorage.getItem('hd2-theme') || localStorage.getItem('mlstudy-theme');
  } catch (_) {}
  if (!['light', 'dark'].includes(theme)) {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
