import { TICKET_SOURCES } from "../../site";
import { STEPS } from "./Hero";
import Seat, { StillPhone } from "./Seat";

const sources = TICKET_SOURCES.join(", ").replace(/, ([^,]*)$/, " and $1");

/** A headline whose lines rise out of their own slots, one after another. */
function Title({ lines, as: Tag = "h2" }: { lines: string[]; as?: "h2" | "p" }) {
  return (
    <Tag className="chapter-title display" aria-hidden={Tag === "p" || undefined}>
      {lines.map((line) => (
        <span key={line} className="line">
          <span data-enter="line">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

/** The bullet list lights up item by item as the phone plays the feature. */
function Points({ items }: { items: [number, string][] }) {
  return (
    <ul className="chapter-points" data-enter="up">
      {items.map(([at, text]) => (
        <li key={text} data-at={at}>
          {text}
        </li>
      ))}
    </ul>
  );
}

const BARS = 64;

/**
 * Bar heights for one part's waveform, shaped like a track in a set: a quiet
 * intro, a build, the drop, a short tail, with a kick on every fourth bar.
 * Seeded, so the server and the browser draw the same wave.
 */
function waveHeights(seed: number) {
  let x = (seed + 3) * 48271;
  const rand = () => {
    x = (x * 48271) % 2147483647;
    return x / 2147483647;
  };
  // Each track drops at its own point.
  const drop = [0.5, 0.38, 0.58, 0.44][seed % 4];
  return Array.from({ length: BARS }, (_, i) => {
    const t = i / (BARS - 1);
    const shape = t < 0.1 ? 0.32 : t < drop ? 0.32 + 0.5 * ((t - 0.1) / (drop - 0.1)) : t < 0.9 ? 1 : 1 - (t - 0.9) * 5;
    const kick = i % 4 === 0 ? 1 : 0.74;
    return Math.max(0.12, shape * kick * (0.62 + 0.38 * rand()));
  });
}

function Wave({ seed, className }: { seed: number; className: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${BARS * 4} 40`} preserveAspectRatio="none">
      {waveHeights(seed).map((h, i) => (
        <rect key={i} x={i * 4 + 1} y={(20 - h * 20).toFixed(2)} width={2} height={(h * 40).toFixed(2)} />
      ))}
    </svg>
  );
}

/**
 * The four parts as a tracklist along the foot of the tour. Each part is a
 * track with its own waveform; the engine fills the waveform as you scroll
 * through the part, like a playhead running through a set, and marks the
 * track that is playing now.
 */
function TrackBar() {
  return (
    <nav className="tour-index" id="tourIndex" aria-label="The app, in four parts">
      {STEPS.map((step, index) => (
        <a key={step.id} href={`#${step.id}`} data-go={step.id} className="track">
          <span className="track-head">
            <em>0{index + 1}</em>
            <b>{step.title}</b>
            <span className="track-eq" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </span>
          <span className="track-wave" aria-hidden>
            <Wave seed={index} className="wave-dim" />
            <Wave seed={index} className="wave-lit" />
            <i className="track-playhead" />
          </span>
        </a>
      ))}
    </nav>
  );
}

/**
 * The app, one feature at a time. The stage is pinned for the whole run; the
 * engine sizes the run from the chapters' timings and, for each chapter,
 * brings its copy in, flies the phone to the chapter's seat and scrubs the
 * phone's screen through a recording of the feature. The last chapter turns
 * the phone over: artist page on the front, tickets on the back.
 */
export default function Tour() {
  return (
    <section className="tour" id="app" aria-label="The app">
      <div className="tour-stage" id="tourStage">
        <div className="tour-lights" aria-hidden>
          <i data-light="map" className="light-purple" style={{ left: "27vw" }} />
          <i data-light="lineup" className="light-purple" style={{ left: "73vw" }} />
          <i data-light="wallet" className="light-white" style={{ left: "50vw" }} />
          <i data-light="ratings" className="light-purple" style={{ left: "30vw" }} />
          <i data-light="more" className="light-purple-soft" style={{ left: "50vw" }} />
        </div>

        <article className="chapter chapter-map" id="map" data-chapter="map">
          <div className="chapter-copy">
            <p className="chapter-num" data-enter="up">
              01
            </p>
            <Title lines={["Find the", "night."]} />
            <p className="chapter-text" data-enter="up">
              Open VIBE and you are looking at Budapest tonight. Every pin is a venue with something on. Tap one to
              see the event, who is playing and whether the doors are open.
            </p>
            <Points
              items={[
                [0.08, "Clusters open up as you zoom in"],
                [0.3, "Distance to every venue from where you are"],
                [0.52, "Set a radius to see only what is close"],
                [0.74, "Pop-up locations appear when they are announced"],
              ]}
            />
          </div>
          <Seat
            name="map"
            screen="offgrid"
            alt="A pop-up location on the VIBE map: an off-the-grid spot with a drop countdown and a circle showing roughly where it is."
          />
        </article>

        <article className="chapter chapter-lineup" id="lineup" data-chapter="lineup">
          <div className="chapter-copy">
            <p className="chapter-num" data-enter="up">
              02
            </p>
            <Title lines={["Know the", "running order."]} />
            <p className="chapter-text" data-enter="up">
              Every event has its full lineup, billed the way the flyer bills it. When set times are out you get them
              room by room, with whoever is on right now marked live.
            </p>
            <Points
              items={[
                [0.06, "Headliners, support, B2Bs and live sets"],
                [0.3, "Festival days as separate tabs"],
                [0.52, "See how many people are going"],
                [0.74, "Got the timetable as a screenshot? Upload it and VIBE reads the set times"],
              ]}
            />
          </div>
          <Seat
            name="lineup"
            screen="lineup"
            alt="An event lineup in VIBE: every artist listed in billing order, with live sets and B2Bs marked."
          />
        </article>

        <article className="chapter chapter-wallet" id="wallet" data-chapter="wallet">
          <h2 className="sr-only">Walk straight in.</h2>
          <div className="wallet-left">
            <p className="chapter-num" data-enter="up">
              03
            </p>
            <Title as="p" lines={["Walk"]} />
          </div>
          <div className="wallet-right">
            <Title as="p" lines={["straight in."]} />
            <p className="chapter-text" data-enter="up">
              Buy from the official seller, then share the ticket PDF into VIBE. Your QR opens in one tap, works with
              no signal, and the screen brightens for the scanner.
            </p>
          </div>
          <Seat
            name="wallet"
            screen="qr-pass"
            alt="A ticket in the VIBE wallet opened to its QR code, with a second ticket one swipe away."
          />
        </article>

        <article className="chapter chapter-ratings" id="ratings" data-chapter="ratings">
          <div className="chapter-copy">
            <p className="chapter-num" data-enter="up">
              04
            </p>
            <Title lines={["Rate the", "night."]} />
            <p className="chapter-text" data-enter="up">
              The morning after, VIBE asks how it was: the night, the vibe and each set you caught. Only people who
              were there can answer, with a ticket in the wallet or a check-in at the venue.
            </p>
            <p className="chapter-small" data-enter="up">
              Venues are scored on sound, crowd, lineup, door, bar wait and safety.
            </p>
            <div className="dims" data-enter="up" aria-hidden>
              {[
                [0.1, "Sound"],
                [0.26, "Crowd"],
                [0.42, "Lineup"],
                [0.58, "Door"],
                [0.72, "Bar wait"],
                [0.86, "Safety"],
              ].map(([at, label]) => (
                <span key={label} data-at={at}>
                  {label}
                </span>
              ))}
            </div>
          </div>
          <Seat
            name="ratings"
            screen="rate-night"
            alt="Rating a night in VIBE: the first step asks how the night was, with stars from one to five."
          />
        </article>

        <article className="chapter chapter-more" data-chapter="more">
          <div className="more-left more-copy" id="moreLeft">
            <Title lines={["Follow who", "you came for."]} />
            <p className="chapter-text" data-enter="up">
              Every artist has a page: upcoming dates, past sets, releases, genres, and ratings from people who heard
              them play.
            </p>
          </div>
          <div className="more-right more-copy" id="moreRight">
            <Title lines={["Tickets from", "the source."]} />
            <p className="chapter-text" data-enter="up">
              Every ticket tier, its price and what has sold out, read from {sources}. One tap takes you to the
              official seller.
            </p>
            <div className="sources" data-enter="up" aria-hidden>
              {TICKET_SOURCES.map((source) => (
                <span key={source}>{source}</span>
              ))}
            </div>
          </div>
          <Seat
            name="more"
            screen="artist-page"
            alt="An artist page in VIBE with followers, average rating, genres and upcoming Budapest dates."
          />
          {/* Without motion the phone can't turn over, so the back gets its own phone. */}
          <StillPhone
            className="still-only"
            screen="tickets-from"
            alt="An event page in VIBE with the starting ticket price, the number of tiers and the official seller, plus a Get tickets button."
          />
        </article>

        <TrackBar />
      </div>
    </section>
  );
}
