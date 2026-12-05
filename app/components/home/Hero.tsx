import AppStoreBadge from "../AppStoreBadge";
import PartArt from "./PartArt";
import Seat from "./Seat";

const ROWS = [
  ["Every", "rave."],
  ["Every", "lineup."],
  ["Every", "ticket."],
  ["Zero", "noise."],
];

export const STEPS = [
  {
    id: "map",
    tag: "Map",
    title: "Find the night",
    text: "Every venue with something on tonight, on a map built for the scene.",
  },
  {
    id: "lineup",
    tag: "Lineups",
    title: "Know the running order",
    text: "Lineups the way the flyer bills them, and set times room by room.",
  },
  {
    id: "wallet",
    tag: "Wallet",
    title: "Walk straight in",
    text: "Your ticket PDFs in one wallet. The QR works with no signal.",
  },
  {
    id: "ratings",
    tag: "Ratings",
    title: "Rate the night",
    text: "Only people who were there can rate the event and the sets.",
  },
];

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** A floating pin from the logo; the engine drifts it against the scroll. */
export function FloatPin({
  className,
  style,
  speed,
  spin,
}: {
  className: string;
  style: React.CSSProperties;
  speed: number;
  spin: number;
}) {
  return (
    <div className={`float-pin ${className}`} data-float data-speed={speed} data-spin={spin} style={style} aria-hidden>
      <svg viewBox="836 53 95 121">
        <use href="#logo-pin" />
      </svg>
    </div>
  );
}

/**
 * The first screen, pinned while you scroll through it: the headline splits
 * around the phone, then, as the phone leaves, four cards rise and each line
 * flies into the title of its card ("Every rave." becomes "Find the night").
 * Each card's live screen then rises out of its foot.
 */
export default function Hero() {
  return (
    <div className="hero-run" id="heroRun">
      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden />
        <p className="hero-kicker">
          <i aria-hidden />
          Budapest · electronic music
        </p>
        <h1 className="hero-title display" id="heroTitle">
          {ROWS.map(([left, right], index) => {
            const dim = index === 3 ? " is-dim glitch" : "";
            return (
              <span key={index} className="hero-row">
                <span className={`hero-word word-l${dim}`} style={order(index)}>
                  <span>{left}</span>
                </span>{" "}
                <span className={`hero-word word-r${dim}`} style={order(index)}>
                  <span>{right}</span>
                </span>{" "}
              </span>
            );
          })}
        </h1>
        <Seat
          name="hero"
          screen="map-tonight"
          alt="The VIBE map of Budapest at night, with pins for Toldi Klub, Turbina, A38 and other venues that have events on."
        />
        <p className="hero-lede">
          Budapest&apos;s club nights, warehouse parties and festival days on one dark map. Lineups and set times in
          one place. Your ticket ready at the door.
        </p>
        <div className="hero-cta">
          <AppStoreBadge />
        </div>
        <FloatPin className="float-pin-a" speed={0.22} spin={6} style={{ left: "63vw", top: "16vh", width: 44 }} />
        <FloatPin className="float-pin-b" speed={0.14} spin={-8} style={{ left: "38vw", top: "84vh", width: 32 }} />
        <nav className="overview" id="overview" aria-label="What VIBE does">
          <p className="ov-kicker kicker" aria-hidden>
            What VIBE does
          </p>
          <ol className="overview-row">
            {STEPS.map((step, index) => (
              <li key={step.id}>
                <a className="ov-card" href={`#${step.id}`} data-go={step.id}>
                  <span className="ov-top">
                    <span className="ov-num">0{index + 1}</span>
                    <span className="ov-tag">{step.tag}</span>
                    <span className="ov-arrow" aria-hidden>
                      <span className="pill-arrow down" />
                    </span>
                  </span>
                  <span className="ov-title display">{step.title}</span>
                  <span className="ov-text">{step.text}</span>
                  <PartArt id={step.id} />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>
    </div>
  );
}
