import { useState } from 'react';
import { MoonIcon, SunIcon } from './icons.jsx';

/**
 * Dark / light mode toggle.
 * Initial state comes from the pre-paint bootstrap in index.html
 * (stored preference → system preference → dark as brand default).
 */
export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  );

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('hermon-theme', next ? 'dark' : 'light');
    } catch {
      /* storage unavailable — ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? '切換至淺色模式' : '切換至深色模式'}
      aria-pressed={dark}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/70 transition-all duration-300 hover:border-ink-950 hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 dark:border-white/15 dark:text-paper/70 dark:hover:border-paper dark:hover:text-paper"
    >
      {dark ? <SunIcon className="h-[18px] w-[18px]" /> : <MoonIcon className="h-[18px] w-[18px]" />}
    </button>
  );
}
