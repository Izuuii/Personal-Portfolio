import { useState, useEffect, useRef } from 'react';
import { Monitor, Sun, Moon } from './Icons';

function resolveTheme(mode) {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return mode;
}

export default function ThemeController() {
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('themeMode') || 'system');
  const timerRef = useRef(null);

  const applyTheme = (mode, animate = false) => {
    const targetTheme = resolveTheme(mode);
    const root = document.documentElement;
    if (animate) {
      root.classList.add('theme-switching');
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => root.classList.remove('theme-switching'), 280);
    }
    root.setAttribute('data-theme', targetTheme);
  };

  useEffect(() => {
    applyTheme(themeMode, false);

    // Listen to system OS color scheme changes if mode === 'system'
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if ((localStorage.getItem('themeMode') || 'system') === 'system') {
        applyTheme('system', true);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => {
      clearTimeout(timerRef.current);
      mediaQuery.removeEventListener('change', handleSystemChange);
    };
  }, [themeMode]);

  const changeTheme = (newMode) => {
    setThemeMode(newMode);
    localStorage.setItem('themeMode', newMode);
    applyTheme(newMode, true);
  };

  return (
    <div className="inline-flex items-center font-mono">
      {/* Mini Capsule Pill for System (Monitor), Light (Sun), Dark (Moon) */}
      <div className="inline-flex items-center p-0.5 rounded-full bg-base-200/80 border border-base-300/60 backdrop-blur-md shadow-2xs">
        <button
          type="button"
          onClick={() => changeTheme('system')}
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
            themeMode === 'system'
              ? 'bg-base-content text-base-100 shadow-2xs scale-105'
              : 'text-base-content/70 hover:text-base-content'
          }`}
          title="System Preference"
          aria-label="System Preference"
        >
          <Monitor size={12} className={themeMode === 'system' ? 'dot-pop' : ''} />
        </button>

        <button
          type="button"
          onClick={() => changeTheme('light')}
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
            themeMode === 'light'
              ? 'bg-base-content text-base-100 shadow-2xs scale-105'
              : 'text-base-content/70 hover:text-base-content'
          }`}
          title="Light Mode"
          aria-label="Light Mode"
        >
          <Sun size={12} className={themeMode === 'light' ? 'dot-pop' : ''} />
        </button>

        <button
          type="button"
          onClick={() => changeTheme('dark')}
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${
            themeMode === 'dark'
              ? 'bg-base-content text-base-100 shadow-2xs scale-105'
              : 'text-base-content/70 hover:text-base-content'
          }`}
          title="Dark Mode"
          aria-label="Dark Mode"
        >
          <Moon size={12} className={themeMode === 'dark' ? 'dot-pop' : ''} />
        </button>
      </div>
    </div>
  );
}
