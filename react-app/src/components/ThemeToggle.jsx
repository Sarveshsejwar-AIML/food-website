import { useEffect, useState } from 'react';

function initialTheme() {
  try {
    const saved = localStorage.getItem('tb-react-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch (e) {
    // storage not available
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('tb-react-theme', theme);
    } catch (e) {
      // ignore
    }
  }, [theme]);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  );
}
