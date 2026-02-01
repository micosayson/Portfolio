import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark') return stored;
      if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch (e) {}
    return 'dark';
  });

  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    try {
      // Ensure no leftover transition class on mount
      document.documentElement.classList.remove('theme-transition');
    } catch (e) {}
  }, []);

  const triggerTransition = (duration = 300) => {
    try {
      document.documentElement.classList.add('theme-transition');
      window.setTimeout(() => {
        document.documentElement.classList.remove('theme-transition');
      }, duration);
    } catch (e) {}
  };

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => {
        triggerTransition(300);
        setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
      }}
      className="p-2 rounded-md bg-secondary/20 border border-border hover:bg-secondary/30 transition-colors flex items-center justify-center"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};
