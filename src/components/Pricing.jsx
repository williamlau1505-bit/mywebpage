import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlowButton from '../ui/GlowButton.jsx';
import { container, glassCard, sectionShell } from '../ui/kit.jsx';
import { CheckIcon } from '../ui/icons.jsx';

const PLANS = [
  {
    code: 'PLAN_A / PROTOTYPE',
    name: '概念驗證',
    for: '適合新創團隊與個人發明家',
    price: 'HK$ 120,000',
    unit: '起 / 專案',
    featured: false,
    features: [
      '設計諮詢與可行性評估',
      '概念草圖與設計方向 2 案',
      '3D 外觀模型與 CG 渲染',
      '基本結構可行性建議',
    ],
  },
  {
    code: 'PLAN_B / DEVELOPMENT',
    name: '產品開發',
    for: '適合準備量產的品牌與企業',
    price: 'HK$ 380,000',
    unit: '起 / 專案',
    featured: true,
    features: [
      '完整 ID + MD 設計服務',
      'CMF 規劃與人因驗證',
      '手板打樣與可靠度測試',
      'DFM 檢討與量產圖面交付',
      '專屬專案經理單一窗口',
    ],
  },
  {
    code: 'PLAN_C / PRODUCTION',
    name: '量產整合',
    for: '適合需要一站式生產的客戶',
    price: '客製報價',
    unit: '依專案範圍',
    featured: false,
    features: [
      '供應鏈媒合與成本優化',
      '試產與量產品質管理',
      '包裝設計與出貨整合',
      '品牌落地陪伴與上市支援',
    ],
  },
];

/**
 * 方案 — pricing table with a highlighted recommended plan.
 */
export default function Pricing() {
  return (
    <section id="pricing" className={sectionShell} aria-labelledby="pricing-title">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 -z-10 h-[360px] w-[min(85vw,700px)] -translate-x-1/2 rounded-full bg-mint-500/[0.07] blur-[130px]"
      />
      <div className={container}>
        <SectionHeading
          index="05"
          kicker="PRICING"
          title={
            <>
              彈性
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                合作方案
              </span>
            </>
          }
          sub="依專案階段選擇適合的切入點。所有方案均簽署 NDA，階段式收款，無隱藏費用。"
        />

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.code} delay={i * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col p-7 sm:p-8 ${
                  p.featured
                    ? 'rounded-none border border-mint-500/60 bg-mint-500/[0.06] shadow-glow-sm ring-1 ring-mint-500/40 backdrop-blur-xl'
                    : `${glassCard} transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/50`
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-none border border-ink-950 bg-paper px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-950">
                    ★ 最受歡迎
                  </span>
                )}
                <p className="font-mono text-[11px] tracking-[0.22em] text-mint-600 dark:text-mint-300">
                  {p.code}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-900/55 dark:text-paper/50">{p.for}</p>
                <p className="mt-6 font-heading">
                  <span className="text-4xl font-semibold uppercase tracking-tight sm:text-5xl">{p.price}</span>
                  <span className="ml-1.5 font-body text-sm text-ink-900/50 dark:text-paper/45">{p.unit}</span>
                </p>
                <ul className="mt-7 flex-1 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-600 dark:text-mint-400" />
                      <span className="text-ink-900/70 dark:text-paper/60">{f}</span>
                    </li>
                  ))}
                </ul>
                <GlowButton
                  href="#contact"
                  variant={p.featured ? 'primary' : 'ghost'}
                  className="mt-8 w-full"
                >
                  了解詳情
                </GlowButton>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 text-center font-mono text-xs text-ink-900/45 dark:text-paper/40">
            {'//'} 所有專案簽署 NDA · 階段式收款（簽約 40% / 設計確認 30% / 量產交付 30%）
          </p>
        </Reveal>
      </div>
    </section>
  );
}
