import { useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import { container, glassCard, inputBase } from '../ui/kit.jsx';
import { SendIcon } from '../ui/icons.jsx';

/**
 * 電子報訂閱 — slim glass band above the footer.
 */
export default function Newsletter() {
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section id="newsletter" className="scroll-mt-24 pb-20 sm:pb-24" aria-labelledby="newsletter-title">
      <div className={container}>
        <Reveal>
          <div
            className={`${glassCard} flex flex-col items-center gap-7 px-6 py-10 text-center sm:px-12 lg:flex-row lg:justify-between lg:text-left`}
          >
            <div>
              <p className="font-mono text-xs tracking-[0.3em] text-mint-600 dark:text-mint-300">NEWSLETTER</p>
              <h2 id="newsletter-title" className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                訂閱 Hermon Design Insights
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55">
                每月一封電子報：產品開發實務、量產經驗與產業趨勢。隨時可以取消訂閱。
              </p>
            </div>

            {done ? (
              <p className="flex items-center gap-2.5 font-mono text-sm text-mint-600 dark:text-mint-300" role="status">
                <span aria-hidden="true">✓</span> subscribed — 感謝加入，請留意您的信箱！
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
                aria-label="電子報訂閱"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  電子郵件
                </label>
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="您的電子郵件"
                  className={inputBase}
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ink-950 px-6 py-3 font-heading text-xs font-medium uppercase tracking-[0.16em] text-paper transition-all duration-300 hover:bg-ink-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px dark:bg-paper dark:text-ink-950 dark:hover:bg-paper-200 dark:focus-visible:ring-offset-ink-950"
                >
                  訂閱
                  <SendIcon className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
