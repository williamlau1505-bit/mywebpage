import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import { StarIcon } from '../ui/icons.jsx';

const TESTIMONIALS = [
  {
    quote:
      'Hermon 不只是設計產品，更陪伴我們完成從概念發想到品牌落地的每一步。第一代產品上市三個月，就順利回購第二批量產。',
    name: '陳先生',
    role: '智慧家居新創 · 執行長',
    initials: '陳',
  },
  {
    quote:
      '他們把結構工程的嚴謹和使用者體驗的細膩放在同一張圖桌上，讓我們的耳機在眾多競品之中被看見。',
    name: '林小姐',
    role: '消費性電子品牌 · 產品總監',
    initials: '林',
  },
  {
    quote:
      '從 NDA 簽署到第一批出貨，流程透明、回應迅速。Hermon 把設計視為策略，這正是新創品牌最需要的夥伴。',
    name: '黃先生',
    role: '生活風格品牌 · 創辦人',
    initials: '黃',
  },
];

/**
 * 客戶見證 — glass cards with star ratings.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className={sectionShell} aria-labelledby="testimonials-title">
      <div className={container}>
        <SectionHeading
          index="04"
          kicker="TESTIMONIALS"
          title={
            <>
              客戶
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                怎麼說
              </span>
            </>
          }
          sub="從新創團隊到成熟品牌，他們把想法交給 Hermon，把產品帶進市場。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="h-full">
              <figure
                className={`${glassCard} relative h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50 sm:p-7`}
              >
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-2 font-heading text-7xl leading-none text-mint-500/15 dark:text-mint-500/20"
                >
                  ”
                </span>
                <div className="flex gap-1 text-mint-500" role="img" aria-label="5 顆星評價">
                  {[...Array(5)].map((_, s) => (
                    <StarIcon key={s} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-ink-900/75 dark:text-paper/65 sm:text-base">
                  「{t.quote}」
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-900/10 pt-5 dark:border-white/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint-500/15 font-heading text-sm font-bold text-mint-700 ring-1 ring-mint-500/30 dark:text-mint-300">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block font-heading text-sm font-bold">{t.name}</span>
                    <span className="block text-xs text-ink-900/55 dark:text-paper/50">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
