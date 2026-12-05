import { ArrowRightIcon } from './icons.jsx';

/**
 * Primary CTA button — Avera style: monochrome pill, tactile pressed state.
 * Light mode = ink pill; dark mode = paper pill (like "Log in" / "Download App").
 */
export default function GlowButton({
  href,
  children,
  variant = 'primary',
  arrow = false,
  className = '',
  ...rest
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-medium uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px dark:focus-visible:ring-offset-ink-950';

  const styles =
    variant === 'primary'
      ? 'bg-ink-950 text-paper hover:bg-ink-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] dark:bg-paper dark:text-ink-950 dark:hover:bg-paper-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_36px_-14px_rgba(74,222,128,0.55)]'
      : 'border border-ink-900/25 text-ink-950 hover:border-ink-950 hover:bg-ink-950 hover:text-paper dark:border-white/25 dark:text-paper dark:hover:border-paper dark:hover:bg-paper dark:hover:text-ink-950';

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...rest}>
      {inner}
    </button>
  );
}
