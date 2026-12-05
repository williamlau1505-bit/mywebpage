import { useState } from 'react';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';
import { container, sectionShell } from '../ui/kit.jsx';

const CATS = ['全部', '智慧家居', '消費性電子', '新創品牌'];

const ITEMS = [
  { title: '智慧環境感知器', cat: '智慧家居', year: '2025', seed: 'hermon-sensor' },
  { title: '無線降噪耳機', cat: '消費性電子', year: '2025', seed: 'hermon-audio' },
  { title: '手沖咖啡智慧秤', cat: '新創品牌', year: '2024', seed: 'hermon-coffee' },
  { title: '智慧情境照明系統', cat: '智慧家居', year: '2024', seed: 'hermon-light' },
  { title: '語言學習陪伴裝置', cat: '消費性電子', year: '2024', seed: 'hermon-companion' },
  { title: '寵物智慧餵食器', cat: '新創品牌', year: '2023', seed: 'hermon-pet' },
];

/**
 * 作品集 — filterable gallery with lazy-loaded images.
 */
export default function Portfolio() {
  const [cat, setCat] = useState('全部');
  const shown = cat === '全部' ? ITEMS : ITEMS.filter((it) => it.cat === cat);

  return (
    <section id="work" className={sectionShell} aria-labelledby="work-title">
      <div className={container}>
        <SectionHeading
          index="03"
          kicker="PORTFOLIO"
          title={
            <>
              精選
              <span className="bg-gradient-to-r from-mint-600 to-mint-400 bg-clip-text text-transparent dark:from-mint-300 dark:to-mint-500">
                作品
              </span>
            </>
          }
          sub="從智慧家居到消費性電子，每一件作品都擁有自己的故事。"
        />

        {/* Filters */}
        <Reveal delay={80}>
          <div role="group" aria-label="作品分類篩選" className="mt-10 flex flex-wrap justify-center gap-2.5">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`rounded-full px-5 py-2 font-mono text-xs tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 ${
                  cat === c
                    ? 'bg-mint-500 text-ink-950 shadow-glow-sm'
                    : 'border border-ink-900/15 text-ink-900/60 hover:border-mint-500/60 hover:text-mint-700 dark:border-white/15 dark:text-paper/55 dark:hover:text-mint-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Gallery */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, i) => (
            <Reveal key={`${cat}-${item.title}`} delay={(i % 3) * 80}>
              <figure
                className={`${'group relative overflow-hidden rounded-none border border-ink-900/10 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-mint-500/60 dark:border-white/10'}`}
              >
                <img
                  src={`https://picsum.photos/seed/${item.seed}/800/600`}
                  width="800"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  alt={`${item.title} — ${item.cat}產品設計作品`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                {/* overlay caption */}
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 via-ink-950/45 to-transparent p-5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="rounded-full border border-mint-500/40 bg-mint-500/15 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-mint-300">
                        {item.cat}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-bold text-paper">{item.title}</h3>
                    </div>
                    <span className="font-mono text-xs text-paper/60">{item.year}</span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
