import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import {
  ChipIcon,
  CogIcon,
  CubeIcon,
  FactoryIcon,
  LightbulbIcon,
  PenToolIcon,
} from '../ui/icons.jsx';

const SERVICES = [
  {
    icon: LightbulbIcon,
    tag: 'strategy.market_insight',
    title: '產品策略與市場洞察',
    desc: '從使用者研究與市場定位出發，界定產品機會點，找出真正能被市場記住的差異化。',
  },
  {
    icon: PenToolIcon,
    tag: 'id.concept_to_cmf',
    title: '工業設計（ID）',
    desc: '外觀語彙、人因尺寸與 CMF 規劃，打造兼具美感與手感的使用者體驗。',
  },
  {
    icon: CogIcon,
    tag: 'md.dfm_ready',
    title: '結構與工程開發（MD）',
    desc: '3D 結構設計、公差分析與 DFM 檢討，讓設計順利走進量產，不卡在最後一哩。',
  },
  {
    icon: ChipIcon,
    tag: 'ee.software_hardware',
    title: '電子與韌體整合（EE）',
    desc: '感測、連網與韌體介面的軟硬整合，為智慧家居與消費性電子產品賦能。',
  },
  {
    icon: CubeIcon,
    tag: 'proto.reliability_test',
    title: '打樣與驗證測試',
    desc: '手板製作、可靠度測試與法規對接，反覆迭代直到達到量產標準。',
  },
  {
    icon: FactoryIcon,
    tag: 'mp.supply_chain',
    title: '量產管理與出貨',
    desc: '供應鏈協調、品質檢驗與包裝落地，從試產到穩定量產，單一窗口負責到底。',
  },
];

const STEPS = [
  { name: '洞察', en: 'INSIGHT', desc: '使用者研究與市場定位，找出產品機會點。' },
  { name: '定義', en: 'DEFINE', desc: '界定產品規格、體驗目標與成功指標。' },
  { name: '開發', en: 'DEVELOP', desc: 'ID · MD · EE 跨域迭代，設計與工程同步。' },
  { name: '落地', en: 'DELIVER', desc: '打樣驗證、量產管理，直到穩定出貨。' },
];

/**
 * 服務 — flagship「產品開發及生產」拆解為六大能力 + 開發流程。
 */
export default function Services() {
  return (
    <section id="services" className={sectionShell} aria-labelledby="services-title">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-24 -z-10 h-[320px] w-[min(80vw,640px)] -translate-x-1/2 rounded-full bg-mint-500/[0.07] blur-[120px]"
      />
      <div className={container}>
        <SectionHeading
          index="02"
          kicker="SERVICES"
          title={
            <>
              產品開發及生產，
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                一站式完成
              </span>
            </>
          }
          sub="以「產品開發及生產」為核心，提供從策略到量產的完整能力。您可以委託完整專案，也可以從單一階段切入。"
        />

        {/* Service cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80}>
              <article
                className={`${glassCard} group relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-mint-500/60 hover:shadow-glow-sm sm:p-7`}
              >
                {/* top mint hairline on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint-500/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-none bg-mint-500/10 text-mint-600 ring-1 ring-mint-500/25 transition-colors duration-300 group-hover:bg-mint-500/20 dark:text-mint-300">
                    <s.icon className="h-[22px] w-[22px]" />
                  </div>
                  <span className="font-mono text-xs text-ink-900/30 dark:text-paper/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">{s.desc}</p>
                <p className="mt-4 font-mono text-[11px] text-mint-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-mint-400">
                  {'> '} {s.tag}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Process strip */}
        <Reveal delay={120}>
          <div className="mt-14">
            <p className="font-mono text-xs tracking-[0.3em] text-mint-600 dark:text-mint-300">
              {'//'} PROCESS · 開發流程
            </p>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li
                  key={step.name}
                  className="rounded-none border border-ink-900/10 bg-white/50 p-5 transition-colors duration-300 hover:border-mint-500/50 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="font-mono text-3xl font-semibold text-mint-500/45 dark:text-mint-500/40">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-heading font-bold">
                    {step.name}
                    <span className="ml-2 font-mono text-[10px] tracking-[0.2em] text-mint-600 dark:text-mint-300">
                      {step.en}
                    </span>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
