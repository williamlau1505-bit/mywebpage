import Reveal from '../ui/Reveal.jsx';
import GlowButton from '../ui/GlowButton.jsx';
import { container } from '../ui/kit.jsx';

/**
 * 中段 CTA — glowing conversion band between content sections.
 */
export default function MidCTA() {
  return (
    <section className="relative scroll-mt-24 py-14 sm:py-16" aria-labelledby="midcta-title">
      <div className={container}>
        <Reveal>
          <div className="relative overflow-hidden rounded-none border border-mint-500/30 bg-gradient-to-br from-mint-500/15 via-transparent to-mint-600/10 px-6 py-14 text-center backdrop-blur-xl sm:px-12 sm:py-16">
            {/* decorative layers */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(120,120,130,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,130,0.08)_1px,transparent_1px)] bg-[length:44px_44px]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 -z-10 h-[260px] w-[340px] animate-float rounded-full bg-mint-500/20 blur-[90px] motion-reduce:animate-none"
            />

            <p className="font-mono text-xs tracking-[0.35em] text-mint-600 dark:text-mint-300">
              {'//'} status: ready_to_build
            </p>
            <h2
              id="midcta-title"
              className="mx-auto mt-4 max-w-2xl font-heading text-2xl font-extrabold leading-snug sm:text-4xl"
            >
              準備好把您的創意，變成下一個產品了嗎？
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-900/60 dark:text-paper/55 sm:text-base">
              與我們聊聊您的想法 — 提供免費初步諮詢，平均 1 個工作天內回覆。
            </p>
            <GlowButton href="#contact" arrow className="mt-9">
              了解詳情
            </GlowButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
