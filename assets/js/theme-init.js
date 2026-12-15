// Keep the portfolio and research pages on the same theme.
try {
  const saved = localStorage.getItem('devyhb-theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch { /* The page defaults to dark when storage is unavailable. */ }
