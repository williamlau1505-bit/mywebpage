import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import { ArrowUpRightIcon } from '../ui/icons.jsx';

const POSTS = [
  {
    title: '2026–2027 智慧家居趨勢：從「連網」到「無感」的體驗設計',
    cat: '趨勢',
    date: '2026.11.18',
    read: '6 min',
    seed: 'hermon-blog-trend',
    excerpt:
      '當連線成為基本盤，真正的差異化來自感測與情境的預測能力。我們觀察到三個值得投入的產品方向。',
  },
  {
    title: '從 ID 到 DFM：讓設計順利走進量產的五個關鍵',
    cat: '實務',
    date: '2026.09.02',
    read: '8 min',
    seed: 'hermon-blog-dfm',
    excerpt:
      '好看的模型不等於能生產的產品。分享我們在結構檢討與公差管理上，最常救火的五個環節。',
  },
  {
    title: '新創品牌如何用產品設計建立市場差異化',
    cat: '策略',
    date: '2026.06.25',
    read: '5 min',
    seed: 'hermon-blog-brand',
    excerpt:
      '預算有限的第一次產品開發，應該把資源花在哪裡？從定位、體驗到包裝的取捨建議。',
  },
];

/**
 * 部落格預覽 — insights & practical articles.
 */
export default function Blog() {
  return (
    <section id="blog" className={sectionShell} aria-labelledby="blog-title">
      <div className={container}>
        <SectionHeading
          index="07"
          kicker="INSIGHTS"
          title={
            <>
              設計
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                洞察
              </span>
            </>
          }
          sub="掌握產品設計趨勢與開發實務，每月更新。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {POSTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="h-full">
              <article
                className={`${glassCard} group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50`}
              >
                <div className="overflow-hidden">
                  <img
                    src={`https://picsum.photos/seed/${p.seed}/800/500`}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    alt={`${p.title} — 文章封面`}
                    className="h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-mint-500/10 px-3 py-1 font-mono text-[11px] text-mint-700 ring-1 ring-mint-500/25 dark:text-mint-300">
                      {p.cat}
                    </span>
                    <span className="font-mono text-[11px] text-ink-900/45 dark:text-paper/40">
                      {p.date} · {p.read}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-mint-700 dark:group-hover:text-mint-300">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
                    {p.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-mint-700 dark:text-mint-300">
                    閱讀文章
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
