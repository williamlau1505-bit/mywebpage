import Reveal from './Reveal.jsx';

/**
 * Consistent section header — Avera style: tiny mono index label,
 * condensed uppercase display heading, hairline divider with + markers.
 */
export default function SectionHeading({ index, kicker, title, sub }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-mint-600 dark:text-mint-400 sm:text-xs">
        + {index} / {kicker}
      </p>
      <h2 className="mt-5 font-heading text-3xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-[3.4rem]">
        {title}
      </h2>
      {sub && (
        <p className="mt-5 text-sm leading-relaxed text-ink-900/60 dark:text-paper/55 sm:text-base">{sub}</p>
      )}
      <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-3">
        <span className="font-mono text-xs text-mint-500">+</span>
        <span className="h-px w-24 bg-ink-900/15 dark:bg-white/15" />
        <span className="font-mono text-xs text-mint-500">+</span>
      </div>
    </Reveal>
  );
}
