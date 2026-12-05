/* eslint-disable @next/next/no-img-element -- static export has no image optimiser; srcset is hand-built below. */

// App Store captures, pre-cut as `<name>-<width>w.webp` in public/assets/screens
// by scripts/gen-screens.py.
export const SCREEN_WIDTHS = [480, 880];

export function screenSrc(name: string, width = SCREEN_WIDTHS[0]) {
  return `/assets/screens/${name}-${width}w.webp`;
}

export function screenSrcSet(name: string) {
  return SCREEN_WIDTHS.map((w) => `${screenSrc(name, w)} ${w}w`).join(", ");
}

/**
 * A phone-shaped space the one moving phone (PhoneRig) lands in. The engine
 * reads its size and centre; the phone itself is drawn by the rig. When the
 * page runs without motion the seat shows its screen as a still phone.
 */
export default function Seat({
  name,
  screen,
  alt = "",
  className = "",
}: {
  name: string;
  screen?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <div className={`seat ${className}`} data-seat={name}>
      {screen && <StillPhone screen={screen} alt={alt} />}
    </div>
  );
}

export function StillPhone({ screen, alt, className = "" }: { screen: string; alt: string; className?: string }) {
  return (
    <div className={`seat-still ${className}`}>
      <img
        src={screenSrc(screen)}
        srcSet={screenSrcSet(screen)}
        sizes="300px"
        alt={alt}
        width={1320}
        height={2868}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
