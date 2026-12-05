import { useEffect, useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import GlowButton from '../ui/GlowButton.jsx';
import { container, glassCard } from '../ui/kit.jsx';
import { InstagramIcon } from '../ui/icons.jsx';
import { useCounter } from '../hooks/useCounter.js';

/* ---------- Terminal typewriter (cycles through product targets) ---------- */

const TARGETS = ['smart_home_hub', 'anc_earbuds', 'coffee_scale', 'pet_feeder'];

function useTypewriter(words, { type = 85, erase = 38, hold = 1700 } = {}) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState('typing');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0]);
      return undefined;
    }
    const word = words[i % words.length];
    let t;
    if (phase === 'typing') {
      t =
        text.length < word.length
          ? setTimeout(() => setText(word.slice(0, text.length + 1)), type)
          : setTimeout(() => setPhase('holding'), 150);
    } else if (phase === 'holding') {
      t = setTimeout(() => setPhase('erasing'), hold);
    } else if (text.length > 0) {
      t = setTimeout(() => setText(word.slice(0, text.length - 1)), erase);
    } else {
      t = setTimeout(() => {
        setI((v) => v + 1);
        setPhase('typing');
      }, 300);
    }
    return () => clearTimeout(t);
  }, [text, phase, i, words, type, erase, hold]);

  return text;
}

/* ---------- Stats with animated counters ---------- */

const STATS = [
  { target: 120, suffix: '+', label: '完成產品專案' },
  { target: 40, suffix: '+', label: '量產上市產品' },
  { target: 98, suffix: '%', label: '客戶滿意度' },
  { target: 8, suffix: ' 年', label: '團隊平均年資' },
];

function Stat({ target, suffix, label }) {
  const [ref, value] = useCounter(target);
  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-4xl font-semibold uppercase text-ink-950 dark:text-paper sm:text-5xl">
        {value}
        <span className="text-lg text-mint-600 sm:text-2xl dark:text-mint-400">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-900/50 dark:text-paper/40">
        {label}
      </p>
    </div>
  );
}

/* ---------- Terminal card (cyber-tech signature element) ---------- */

function TerminalCard() {
  const typed = useTypewriter(TARGETS);
  return (
    <Reveal delay={150} className="relative">
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-none bg-mint-500/15 blur-2xl" />
      <div className={`${glassCard} overflow-hidden`} aria-hidden="true">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-ink-900/10 px-4 py-3 dark:border-white/10">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
          <span className="ml-2 font-mono text-[11px] tracking-wider text-ink-900/45 dark:text-paper/40">
            hermon — zsh
          </span>
        </div>
        {/* body */}
        <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
          <p className="text-ink-900/80 dark:text-paper/80">
            <span className="text-mint-600 dark:text-mint-400">$</span> hermon.init --from{' '}
            <span className="text-ink-900/55 dark:text-paper/50">"your_idea"</span>
          </p>
          <p>
            <span className="text-mint-600 dark:text-mint-400">✓</span>{' '}
            <span className="text-ink-900/60 dark:text-paper/50">使用者洞察 · 市場資料 已載入</span>
          </p>
          <p>
            <span className="text-mint-600 dark:text-mint-400">✓</span>{' '}
            <span className="text-ink-900/60 dark:text-paper/50">套用 Human-Centered Innovation</span>
          </p>
          <p>
            <span className="text-mint-600 dark:text-mint-400">✓</span>{' '}
            <span className="text-ink-900/60 dark:text-paper/50">工程整合 ID · MD · EE · DFM</span>
          </p>
          <p className="text-ink-900/70 dark:text-paper/60">
            <span className="text-mint-600 dark:text-mint-400">→</span> 輸出：美感 × 功能 × 商業價值
          </p>
          <p className="pt-1 text-ink-900/80 dark:text-paper/80">
            <span className="text-mint-600 dark:text-mint-400">$</span> build --target=
            {typed}
            <span className="ml-1 inline-block h-4 w-2 translate-y-[3px] animate-pulse bg-mint-500 motion-reduce:animate-none" />
          </p>
        </div>
        {/* footer */}
        <div className="border-t border-ink-900/10 px-5 py-3 font-mono text-[11px] tracking-wider text-ink-900/40 dark:border-white/10 dark:text-paper/35">
          for_your_design_only — hermon.ind.limited
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Hero ---------- */

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24 lg:pt-44">
      {/* Background: structural grid + mint glow orbs + crosshair marks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(120,120,130,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,130,0.09)_1px,transparent_1px)] bg-[length:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black,transparent)]"
      />
      <span
        aria-hidden="true"
        className="absolute left-3 top-36 -z-10 hidden font-mono text-sm text-ink-900/30 dark:text-paper/25 lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-64 right-3 -z-10 hidden font-mono text-sm text-ink-900/30 dark:text-paper/25 lg:block"
      >
        +
      </span>
      <div
        aria-hidden="true"
        className="absolute -top-44 left-1/2 -z-10 h-[440px] w-[min(92vw,780px)] -translate-x-1/2 animate-float rounded-full bg-mint-500/15 blur-[130px] motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 -z-10 h-[300px] w-[420px] rounded-full bg-mint-600/10 blur-[120px]"
      />

      <div className={container}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Copy */}
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-mint-500/30 bg-mint-500/10 px-4 py-1.5 font-mono text-xs text-mint-700 dark:text-mint-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-500" />
                </span>
                正在接受 2026 新專案委託 · 產品開發及生產
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-7 font-heading text-5xl font-semibold uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
                讓每一個創意，
                <br />
                成為
                <span className="text-mint-600 dark:text-mint-400">改變世界的產品</span>
                。
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-900/65 dark:text-paper/60 sm:text-lg">
                Hermon Ind Limited 以人本創新（Human-Centered Innovation）為核心，提供
                <strong className="font-semibold text-mint-700 dark:text-mint-300">產品開發及生產</strong>
                一站式服務 — 從概念發想、工程整合到量產落地，打造兼具美感、功能與商業價值的產品。
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <GlowButton href="#contact" arrow>
                  了解詳情
                </GlowButton>
                <GlowButton href="#work" variant="ghost">
                  查看作品集
                </GlowButton>
                <a
                  href="#"
                  aria-label="Hermon 的 Instagram（連結準備中）"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-900/15 text-ink-900/60 transition-all duration-300 hover:border-mint-500/70 hover:text-mint-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 dark:border-white/15 dark:text-paper/60 dark:hover:text-mint-300"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
              <p className="mt-6 font-mono text-[11px] tracking-[0.35em] text-ink-900/35 dark:text-paper/30">
                {'//'} FOR YOUR DESIGN ONLY
              </p>
            </Reveal>
          </div>

          {/* Terminal */}
          <TerminalCard />
        </div>

        {/* Stats strip */}
        <Reveal delay={150}>
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-ink-900/10 pt-9 dark:border-white/10 sm:grid-cols-4">
            {STATS.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
