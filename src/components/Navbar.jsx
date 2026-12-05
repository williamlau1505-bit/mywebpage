import { useEffect, useState } from 'react';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { LogoMark, MenuIcon, XIcon } from '../ui/icons.jsx';
import { container } from '../ui/kit.jsx';

const LINKS = [
  { href: '#about', label: '關於 Hermon' },
  { href: '#services', label: '服務' },
  { href: '#work', label: '作品' },
  { href: '#pricing', label: '方案' },
  { href: '#faq', label: '常見問題' },
  { href: '#contact', label: '聯絡我們' },
];

/**
 * Sticky navigation — condenses into a frosted-glass bar on scroll,
 * with a full-screen glass menu on mobile.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll while the mobile menu is open + close on Escape */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-900/10 bg-paper/85 py-2.5 shadow-card backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/85'
          : 'bg-transparent py-5'
      }`}
    >
      <nav aria-label="主導覽" className={`${container} relative z-50 flex items-center justify-between gap-4`}>
        {/* Logo */}
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Hermon Ind Limited — 回到頁首">
          <LogoMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-lg font-extrabold tracking-[0.18em]">HERMON</span>
            <span className="mt-1 font-mono text-[10px] tracking-[0.28em] text-ink-900/50 dark:text-paper/45">
              IND. LIMITED
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative font-mono text-xs uppercase tracking-[0.2em] text-ink-900/70 transition-colors duration-300 hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 dark:text-paper/60 dark:hover:text-paper"
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-px w-0 bg-mint-500 transition-all duration-300 group-hover:w-full"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full border border-ink-950 bg-ink-950 px-5 py-2.5 font-heading text-xs font-medium uppercase tracking-[0.16em] text-paper transition-all duration-300 hover:bg-ink-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:border-paper dark:bg-paper dark:text-ink-950 dark:hover:bg-paper-200 dark:focus-visible:ring-offset-ink-950 sm:inline-flex"
          >
            了解詳情
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '關閉選單' : '開啟選單'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/70 transition-colors duration-300 hover:border-mint-500/60 hover:text-mint-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 dark:border-white/15 dark:text-paper/70 dark:hover:text-mint-300 lg:hidden"
          >
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-paper/95 px-8 pt-28 backdrop-blur-2xl transition-all duration-300 dark:bg-ink-950/95 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1">
          {LINKS.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: open ? `${100 + i * 45}ms` : '0ms' }}
              className={`transition-all duration-300 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-ink-900/10 py-4 font-heading text-2xl font-bold transition-colors duration-300 hover:text-mint-700 dark:border-white/10 dark:hover:text-mint-300"
              >
                {l.label}
                <span className="font-mono text-xs text-ink-900/35 dark:text-paper/30">
                  0{i + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div
          style={{ transitionDelay: open ? '380ms' : '0ms' }}
          className={`mt-8 transition-all duration-300 ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex w-full items-center justify-center rounded-full border border-ink-950 bg-ink-950 px-7 py-4 font-heading text-xs font-medium uppercase tracking-[0.16em] text-paper transition-all duration-300 hover:bg-ink-800 dark:border-paper dark:bg-paper dark:text-ink-950 dark:hover:bg-paper-200"
          >
            了解詳情
          </a>
          <p className="mt-6 text-center font-mono text-[11px] tracking-[0.3em] text-ink-900/40 dark:text-paper/35">
            FOR YOUR DESIGN ONLY
          </p>
        </div>
      </div>
    </header>
  );
}
