/* eslint-disable @next/next/no-img-element -- static export has no image optimiser; the logo is an SVG. */

/** The VIBE logo (white, purple pin) from the brand kit. It is wide: size it with a height class. */
export function Wordmark({ className = "h-[18px]" }: { className?: string }) {
  return <img src="/assets/brand/vibe-logo.svg" alt="VIBE" width={924} height={205} className={`w-auto ${className}`} />;
}

/** The same logo, larger, for the closing call to action. Size it with a width class. */
export function Lockup({ className = "w-64" }: { className?: string }) {
  return <img src="/assets/brand/vibe-logo.svg" alt="VIBE" width={924} height={205} loading="lazy" className={`h-auto ${className}`} />;
}
