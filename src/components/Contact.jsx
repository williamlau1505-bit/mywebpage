import { useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlowButton from '../ui/GlowButton.jsx';
import { container, glassCard, inputBase, sectionShell } from '../ui/kit.jsx';
import {
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  ShieldIcon,
} from '../ui/icons.jsx';

const INFO = [
  { icon: MailIcon, label: 'EMAIL', value: 'hello@hermon-design.com', href: 'mailto:hello@hermon-design.com' },
  { icon: MapPinIcon, label: 'ADDRESS', value: '香港沙田新城市廣場1/F 102室' },
  { icon: ClockIcon, label: 'HOURS', value: '週一 – 週五 09:30 – 18:30（GMT+8）' },
];

const PROJECT_TYPES = [
  '產品開發及生產（完整專案）',
  '工業設計（ID）',
  '結構與工程開發（MD）',
  '打樣與量產管理',
  '其他（先聊聊）',
];

const BUDGETS = ['尚未確定', 'HK$ 30 萬以內', 'HK$ 30–100 萬', 'HK$ 100 萬以上'];

function Field({ id, label, required = false, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold text-ink-900/70 dark:text-paper/60">
        {label}
        {required && (
          <span className="ml-1 text-mint-600 dark:text-mint-400" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

/**
 * 聯絡我們 — inquiry form + contact info + embedded map.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className={sectionShell} aria-labelledby="contact-title">
      <div className={container}>
        <SectionHeading
          index="09"
          kicker="CONTACT"
          title={
            <>
              開始您的
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                產品開發計畫
              </span>
            </>
          }
          sub="告訴我們您的想法，我們將於 1–2 個工作天內回覆，並為您安排免費的初步諮詢。"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Info card */}
          <Reveal>
            <div className={`${glassCard} flex h-full flex-col p-6 sm:p-8`}>
              <p className="font-mono text-xs tracking-[0.3em] text-mint-600 dark:text-mint-300">
                {'> '}contact_channels
              </p>
              <ul className="mt-6 space-y-6">
                {INFO.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-mint-500/10 text-mint-600 ring-1 ring-mint-500/25 dark:text-mint-300">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-mono text-[11px] tracking-[0.2em] text-ink-900/45 dark:text-paper/40">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block text-sm font-semibold transition-colors duration-300 hover:text-mint-700 dark:hover:text-mint-300"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="mt-0.5 block text-sm font-semibold">{item.value}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-6 dark:border-white/10">
                <a
                  href="#"
                  aria-label="Hermon 的 Instagram（連結準備中）"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/60 transition-all duration-300 hover:border-mint-500/70 hover:text-mint-700 dark:border-white/15 dark:text-paper/60 dark:hover:text-mint-300"
                >
                  <InstagramIcon className="h-[18px] w-[18px]" />
                </a>
                <p className="flex items-center gap-2 text-xs text-ink-900/55 dark:text-paper/50">
                  <ShieldIcon className="h-4 w-4 text-mint-600 dark:text-mint-400" />
                  所有委託皆簽署 NDA，創意與資料完全保密。
                </p>
              </div>
            </div>
          </Reveal>

          {/* Form card */}
          <Reveal delay={100}>
            <div className={`${glassCard} h-full p-6 sm:p-8`}>
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint-500/15 text-mint-600 ring-2 ring-mint-500/40 dark:text-mint-300">
                    <CheckIcon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-heading text-xl font-bold">訊息已送出</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
                    感謝您的來信！我們將於 1–2 個工作天內回覆，並為您安排免費的初步諮詢。
                  </p>
                  <p className="mt-4 font-mono text-xs text-mint-600 dark:text-mint-400">
                    ✓ msg_received — status: queued
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 font-mono text-xs text-ink-900/50 underline-offset-4 transition-colors duration-300 hover:text-mint-700 hover:underline dark:text-paper/45 dark:hover:text-mint-300"
                  >
                    再送一則訊息 →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <p className="font-mono text-xs tracking-[0.3em] text-mint-600 dark:text-mint-300">
                    {'> '}new_project_inquiry
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <Field id="cf-name" label="姓名" required>
                      <input
                        id="cf-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="您的姓名"
                        className={inputBase}
                      />
                    </Field>
                    <Field id="cf-email" label="電子郵件" required>
                      <input
                        id="cf-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={inputBase}
                      />
                    </Field>
                    <Field id="cf-company" label="公司 / 品牌">
                      <input
                        id="cf-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="選填"
                        className={inputBase}
                      />
                    </Field>
                    <Field id="cf-type" label="專案類型" required>
                      <div className="relative">
                        <select id="cf-type" name="type" required defaultValue="" className={`${inputBase} appearance-none pr-10`}>
                          <option value="" disabled>
                            請選擇…
                          </option>
                          {PROJECT_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/50 dark:text-paper/50" />
                      </div>
                    </Field>
                    <div className="sm:col-span-2">
                      <Field id="cf-budget" label="預算範圍">
                        <div className="relative">
                          <select id="cf-budget" name="budget" defaultValue="" className={`${inputBase} appearance-none pr-10`}>
                            <option value="" disabled>
                              請選擇…
                            </option>
                            {BUDGETS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                          <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/50 dark:text-paper/50" />
                        </div>
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field id="cf-message" label="專案說明" required>
                        <textarea
                          id="cf-message"
                          name="message"
                          rows="5"
                          required
                          placeholder="簡單描述您的產品想法、目標市場或目前進度…"
                          className={`${inputBase} resize-y`}
                        />
                      </Field>
                    </div>
                  </div>
                  <GlowButton type="submit" arrow className="mt-7 w-full">
                    了解詳情
                  </GlowButton>
                  <p className="mt-4 text-center font-mono text-[11px] text-ink-900/40 dark:text-paper/35">
                    送出即表示同意我們以電子郵件與您聯繫 · 資料僅用於專案評估
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal delay={120}>
          <div className="relative mt-8 overflow-hidden rounded-none border border-ink-900/10 shadow-card dark:border-white/10">
            <span className="absolute left-4 top-4 z-10 rounded-full border border-mint-500/40 bg-paper/85 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-mint-700 backdrop-blur dark:bg-ink-950/85 dark:text-mint-300">
              HERMON HQ · HONG KONG
            </span>
            <iframe
              title="Hermon Ind Limited 辦公室位置地圖"
              src="https://www.google.com/maps?q=New+Town+Plaza,+Sha+Tin,+Hong+Kong&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-72 w-full border-0 sm:h-80 lg:h-96 dark:contrast-[0.85] dark:hue-rotate-180 dark:invert-[0.9] dark:saturate-[0.6]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
