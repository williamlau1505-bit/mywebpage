import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';

const TEAM = [
  {
    name: '林浩然',
    role: '創辦人 · 設計總監',
    tag: 'lead: industrial_design',
    bio: '主導 80+ 量產專案的資深工業設計師，相信每件產品都應該有自己的故事。',
    initials: '浩然',
  },
  {
    name: '陳映彤',
    role: '工程開發主管',
    tag: 'lead: mechanical_eng',
    bio: '結構設計與 DFM 專家，讓天馬行空的概念，順利走進量產線。',
    initials: '映彤',
  },
  {
    name: '周子翔',
    role: '品牌策略總監',
    tag: 'lead: brand_strategy',
    bio: '從定位到上市，替品牌找到差異化的語言與市場座位。',
    initials: '子翔',
  },
  {
    name: '許樂晴',
    role: '使用者體驗研究員',
    tag: 'lead: ux_research',
    bio: '用田野研究與測試數據，確保每個細節都以人為本。',
    initials: '樂晴',
  },
];

/**
 * 團隊 — cross-discipline team intro with terminal-flavored cards.
 */
export default function Team() {
  return (
    <section id="team" className={sectionShell} aria-labelledby="team-title">
      <div className={container}>
        <SectionHeading
          index="06"
          kicker="TEAM"
          title={
            <>
              跨領域的
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                設計與工程團隊
              </span>
            </>
          }
          sub="工業設計 × 工程開發 × 品牌策略 × 使用者體驗 — 四種視角，一個目標。"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 80} className="h-full">
              <article
                className={`${glassCard} group h-full p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50`}
              >
                <p className="font-mono text-[11px] text-ink-900/35 dark:text-paper/30">
                  hermon.team[{i}]
                </p>
                <div className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full border border-ink-950/10 bg-ink-950 font-heading text-xl font-semibold uppercase text-paper transition-transform duration-300 group-hover:scale-105 dark:border-white/15 dark:bg-paper dark:text-ink-950">
                  {m.initials}
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold">{m.name}</h3>
                <p className="mt-1 text-sm font-semibold text-mint-700 dark:text-mint-300">{m.role}</p>
                <p className="mt-1 font-mono text-[11px] text-ink-900/45 dark:text-paper/40">{m.tag}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">{m.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
