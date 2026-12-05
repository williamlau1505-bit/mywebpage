import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import { CompassIcon, EyeIcon, LayersIcon, SparklesIcon } from '../ui/icons.jsx';

const PIPELINE = ['洞察', '定義', '開發', '落地'];
const MARKETS = ['智慧家居設備', '消費性電子產品', '新創品牌商品'];

/* Bento cell — small value card */
function ValueCell({ icon: IconC, title, desc, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div
        className={`${glassCard} group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50 sm:p-6`}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-none bg-mint-500/10 text-mint-600 ring-1 ring-mint-500/25 transition-colors duration-300 group-hover:bg-mint-500/20 dark:text-mint-300">
          <IconC className="h-5 w-5" />
        </div>
        <h3 className="mt-4 font-heading text-base font-bold">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">{desc}</p>
      </div>
    </Reveal>
  );
}

/**
 * 品牌故事 — prose column + modular Bento Grid of mixed cell sizes.
 */
export default function About() {
  return (
    <section id="about" className={sectionShell} aria-labelledby="about-title">
      <div className={container}>
        <SectionHeading
          index="01"
          kicker="BRAND STORY"
          title={
            <>
              源自高山的
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                設計信念
              </span>
            </>
          }
          sub="在每一個偉大的產品誕生之前，都始於一個簡單的問題——「如何讓設計真正改變人們的生活？」"
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Story */}
          <Reveal>
            <div className="space-y-5 text-[15px] leading-[1.9] text-ink-900/70 dark:text-paper/60 sm:text-base">
              <p>
                這個問題，正是 Hermon 創立之初不斷自問的起點。Hermon 之名源自高山意象，象徵高度視野、堅定信念，以及源源不絕的創新力量。
              </p>
              <p>
                我們匯聚來自工業設計、工程開發、品牌策略與使用者體驗的專業團隊，看見太多先進技術因為缺少系統化設計，遲遲無法成為打動人心、走向市場的產品。
              </p>
              <p>
                因此，我們選擇一條不同的道路——以 Human-Centered Innovation
                為核心，從深入理解使用者開始，透過市場洞察、設計思維與工程整合，把每一個想法轉化為兼具美感、功能與商業價值的產品。設計對我們而言，既是策略，也是責任。
              </p>
              <p className="font-mono text-xs tracking-[0.25em] text-mint-600 dark:text-mint-300">
                HERMON DESIGN — ELEVATING IDEAS INTO MEANINGFUL EXPERIENCES
              </p>
            </div>
          </Reveal>

          {/* Bento Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Wide quote cell */}
            <Reveal className="col-span-2">
              <blockquote
                className="relative overflow-hidden border border-ink-950 bg-ink-950 p-6 text-paper transition-colors duration-300 sm:p-7 dark:border-paper dark:bg-paper dark:text-ink-950"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-1 font-heading text-7xl leading-none text-mint-400/20 dark:text-mint-600/20"
                >
                  ”
                </span>
                <blockquote>
                  <p className="text-base font-medium leading-relaxed text-paper/85 dark:text-ink-950/85 sm:text-lg">
                    「優秀的產品設計不只是創造美觀的外型，更是連結人與科技、需求與體驗、創意與商業價值的橋樑。」
                  </p>
                  <footer className="mt-4 font-mono text-[11px] tracking-[0.25em] text-mint-400 dark:text-mint-600">
                    — HERMON DESIGN 創立信念
                  </footer>
                </blockquote>
              </blockquote>
            </Reveal>

            <ValueCell
              icon={EyeIcon}
              title="高度視野"
              desc="以全球視野探索未來趨勢，讓產品站上對的高度。"
              delay={80}
            />
            <ValueCell
              icon={CompassIcon}
              title="堅定信念"
              desc="以細膩工藝打磨每個細節，不妥協的量產標準。"
              delay={140}
            />

            {/* Methodology cell */}
            <Reveal delay={200} className="col-span-2">
              <div
                className={`${glassCard} p-5 transition-colors duration-300 hover:border-mint-500/50 sm:p-6`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-mint-500/10 text-mint-600 ring-1 ring-mint-500/25 dark:text-mint-300">
                    <SparklesIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold">Human-Centered Innovation</h3>
                    <p className="font-mono text-[11px] text-mint-600 dark:text-mint-300">core_methodology</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
                  從深入理解使用者開始，把系統化設計變成產品與市場之間最短的路。
                </p>
                <ol className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {PIPELINE.map((step, i) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="rounded-sm bg-mint-500/10 px-2.5 py-1 text-mint-700 ring-1 ring-mint-500/25 dark:text-mint-300">
                        {step}
                      </span>
                      {i < PIPELINE.length - 1 && (
                        <span aria-hidden="true" className="text-ink-900/30 dark:text-paper/30">
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {/* Markets cell */}
            <Reveal delay={260} className="col-span-2">
              <div
                className={`${glassCard} flex flex-wrap items-center gap-x-5 gap-y-3 p-5 transition-colors duration-300 hover:border-mint-500/50 sm:p-6`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-mint-500/10 text-mint-600 ring-1 ring-mint-500/25 dark:text-mint-300">
                  <LayersIcon className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] tracking-wider text-ink-900/45 dark:text-paper/40">
                  markets /
                </p>
                <ul className="flex flex-wrap gap-2">
                  {MARKETS.map((m) => (
                    <li
                      key={m}
                      className="rounded-none border border-ink-900/15 px-3 py-1 font-mono text-[11px] tracking-wider text-ink-900/65 dark:border-white/15 dark:text-paper/60"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
