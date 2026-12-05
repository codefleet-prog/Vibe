import AppStoreBadge from "../AppStoreBadge";
import { Lockup } from "../Wordmark";
import { LOGO_BOXES, type LogoPart } from "./LogoDefs";
import Seat from "./Seat";

// The lockup is laid out in logo units (the logo is 928 x 205). The phone
// stands in for the I: it needs more room than the letter, so the B, E, ring
// and pin move right by SHIFT, and the phone stands 34 units right of where
// the I was, tilted like the italic letters. Its top and bottom run past the
// letters, so the letters sit TOP units down in a taller box.
const SHIFT = 56;
const TOP = 35;

function Part({ part, shift = 0, reveal, delay }: { part: LogoPart; shift?: number; reveal: string; delay: number }) {
  const [x, y, w, h] = LOGO_BOXES[part];
  return (
    <div
      className={`get-part get-${part}`}
      style={
        {
          "--x": x + shift,
          "--y": y + TOP,
          "--w": w,
          "--h": h,
        } as React.CSSProperties
      }
      data-reveal={reveal}
      data-delay={delay}
    >
      <svg viewBox={`${x} ${y} ${w} ${h}`}>
        <use href={`#logo-${part}`} />
      </svg>
    </div>
  );
}

/**
 * The close: the logo builds itself letter by letter while the phone drops
 * out of the sky into the gap where the I goes, then the pin lands on its
 * ring. Without motion there is no phone to drop, so the plain logo shows.
 */
export default function GetTheApp() {
  return (
    <section className="get" id="get" aria-labelledby="get-title">
      <div className="get-bg" aria-hidden />
      <Lockup className="get-lockup still-only" />
      <div className="get-logo" aria-hidden>
        <Part part="v" reveal="up" delay={0} />
        <Seat name="get" className="get-seat" />
        <Part part="b" shift={SHIFT} reveal="up" delay={0.03} />
        <Part part="e" shift={SHIFT} reveal="up" delay={0.05} />
        <Part part="ring" shift={SHIFT} reveal="pop" delay={0.3} />
        <Part part="pin" shift={SHIFT} reveal="drop" delay={0.38} />
      </div>
      <h2 className="display" id="get-title">
        <span className="line">
          <span data-reveal="line">See what&apos;s on</span>
        </span>
        <span className="line">
          <span data-reveal="line" data-delay="0.04">
            tonight.
          </span>
        </span>
      </h2>
      <p className="lead" data-reveal="up" data-delay="0.06">
        Free on the App Store and Google Play.
      </p>
      <div className="get-cta" data-reveal="up" data-delay="0.09">
        <AppStoreBadge />
      </div>
    </section>
  );
}
