import GlowButton from '../ui/GlowButton.jsx';
import {
  ArrowUpIcon,
  ClockIcon,
  InstagramIcon,
  LogoMark,
  MailIcon,
  MapPinIcon,
} from '../ui/icons.jsx';
import { container } from '../ui/kit.jsx';

const QUICK_LINKS = [
  { href: '#about', label: '關於 Hermon' },
  { href: '#services', label: '服務' },
  { href: '#work', label: '作品' },
  { href: '#pricing', label: '方案' },
  { href: '#blog', label: '設計洞察' },
  { href: '#faq', label: '常見問題' },
];

const SERVICE_LINKS = [
  '產品開發及生產',
  '工業設計（ID）',
  '結構與工程開發（MD）',
  '打樣與驗證測試',
  '量產管理與出貨',
];

/**
 * Footer — repeated CTA, sitemap columns, back-to-top control.
 */
export default function Footer() {
  function backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="border-t border-ink-900/10 bg-paper-100/60 dark:border-white/10 dark:bg-ink-900/40">
      <div className={`${container} py-14`}>
        {/* CTA row — primary CTA repeated */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-ink-900/10 pb-10 text-center lg:flex-row lg:text-left">
          <div>
            <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
              讓我們開始，把創意變成產品。
            </h2>
            <p className="mt-2 font-mono text-xs text-ink-900/45 dark:text-paper/40">
              {'> '}init_project("your_idea") — 免費初步諮詢
            </p>
          </div>
          <GlowButton href="#contact" arrow className="shrink-0">
            了解詳情
          </GlowButton>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#top" className="group inline-flex items-center gap-2.5" aria-label="Hermon Ind Limited — 回到頁首">
              <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-lg font-extrabold tracking-[0.18em]">HERMON</span>
                <span className="mt-1 font-mono text-[10px] tracking-[0.28em] text-ink-900/50 dark:text-paper/45">
                  IND. LIMITED
                </span>
              </span>
            </a>
            <p className="mt-4 font-mono text-[11px] tracking-[0.3em] text-mint-600 dark:text-mint-300">
              FOR YOUR DESIGN ONLY
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
              以人本創新為核心的產品設計顧問，讓每一個創意，成為改變世界的產品。
            </p>
            <a
              href="#"
              aria-label="Hermon 的 Instagram（連結準備中）"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/60 transition-all duration-300 hover:border-mint-500/70 hover:text-mint-700 dark:border-white/15 dark:text-paper/60 dark:hover:text-mint-300"
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
          </div>

          {/* Quick links */}
          <nav aria-label="頁尾快速連結">
            <h3 className="font-mono text-xs tracking-[0.3em] text-ink-900/45 dark:text-paper/40">SITEMAP</h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ink-900/65 transition-colors duration-300 hover:text-mint-700 dark:text-paper/60 dark:hover:text-mint-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.3em] text-ink-900/45 dark:text-paper/40">SERVICES</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-ink-900/65 transition-colors duration-300 hover:text-mint-700 dark:text-paper/60 dark:hover:text-mint-300"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.3em] text-ink-900/45 dark:text-paper/40">CONTACT</h3>
            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-600 dark:text-mint-400" />
                <a
                  href="mailto:hello@hermon-design.com"
                  className="text-sm text-ink-900/65 transition-colors duration-300 hover:text-mint-700 dark:text-paper/60 dark:hover:text-mint-300"
                >
                  hello@hermon-design.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-600 dark:text-mint-400" />
                <span className="text-sm text-ink-900/65 dark:text-paper/60">
                  香港沙田新城市廣場1/F 102室
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-600 dark:text-mint-400" />
                <span className="text-sm text-ink-900/65 dark:text-paper/60">
                  週一 – 週五 09:30 – 18:30（GMT+8）
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant cropped wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden pt-4">
          <p className="whitespace-nowrap text-center font-heading text-[23vw] font-semibold uppercase leading-[0.78] tracking-tight text-ink-950/[0.05] dark:text-paper/[0.05]">
            HERMON
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-ink-900/10 pt-8 dark:border-white/10 sm:flex-row">
          <p className="text-xs text-ink-900/50 dark:text-paper/40">
            © 2026 Hermon Ind Limited. All rights reserved.
          </p>
          <p className="text-center font-mono text-[11px] tracking-[0.25em] text-ink-900/40 dark:text-paper/35">
            ELEVATING IDEAS INTO MEANINGFUL EXPERIENCES
          </p>
          <button
            type="button"
            onClick={backToTop}
            aria-label="回到頁首"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/60 transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/70 hover:text-mint-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 dark:border-white/15 dark:text-paper/60 dark:hover:text-mint-300"
          >
            <ArrowUpIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
