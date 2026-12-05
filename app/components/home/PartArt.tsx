/**
 * The live screens on the "What VIBE does" cards: the top of a phone rising
 * out of each card, showing that part of the app at work. Markup only;
 * home.css animates a screen while its card is live (data-live, set by
 * motion.ts once the screen has risen in, or always without motion).
 */

const order = (n: number) => ({ "--n": n }) as React.CSSProperties;

const PLANE =
  "M10 1.5c.8 0 1.3.7 1.3 1.6v4.5l6.7 4v1.9l-6.7-2v4l2 1.5v1.4L10 17.6l-3.3.8V17l2-1.5v-4l-6.7 2v-1.9l6.7-4V3.1c0-.9.5-1.6 1.3-1.6z";

/** The phone's status bar, laid out like iOS: the time in the left ear, the icons in the right. Offline on the wallet. */
function Status({ offline }: { offline?: boolean }) {
  return (
    <span className="art-status">
      <b>23:41</b>
      <span className="art-icons">
        {offline ? (
          <svg className="art-plane" viewBox="0 0 20 20">
            <path transform="rotate(90 10 10)" d={PLANE} />
          </svg>
        ) : (
          <>
            <svg className="art-cell" viewBox="0 0 17 11">
              <rect x="0" y="7.2" width="3" height="3.8" rx=".9" />
              <rect x="4.6" y="5" width="3" height="6" rx=".9" />
              <rect x="9.2" y="2.6" width="3" height="8.4" rx=".9" />
              <rect x="13.8" y="0" width="3" height="11" rx=".9" />
            </svg>
            <svg className="art-wifi" viewBox="0 1.4 16 10.4">
              <path d="M8 11.6 5.74 9.34a3.2 3.2 0 0 1 4.52 0zM4.75 8.35a4.6 4.6 0 0 1 6.5 0l1.42-1.42a6.6 6.6 0 0 0-9.34 0zM2.34 5.94a8 8 0 0 1 11.32 0l1.41-1.41a10 10 0 0 0-14.14 0z" />
            </svg>
          </>
        )}
        <svg className="art-batt" viewBox="0 0 27 13">
          <rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".38" />
          <rect x="2.2" y="2.2" width="19.6" height="8.6" rx="2.3" />
          <path d="M25 4.4v4.2c.9-.3 1.5-1.2 1.5-2.1s-.6-1.8-1.5-2.1z" opacity=".42" />
        </svg>
      </span>
    </span>
  );
}

// ------------------------------------------------------------------ the map

/**
 * Budapest, drawn loosely: the Danube, its bridges, the ring roads. Nearly
 * square, as the phone's screen is, so little of it is cropped; the pins and
 * their labels stay between x 60 and 190.
 */
const MINOR = [
  "M100 18L240-14",
  "M100 44L240 8",
  "M106 96L240 62",
  "M100 122L240 96",
  "M94 150L240 128",
  "M88 176L240 158",
  "M84 204L240 186",
  "M80 232L240 216",
  "M122 0L159 240",
  "M152 0L197 240",
  "M184 0L229 240",
  "M214 0L240 170",
  "M0 30C20 40 40 30 62 40",
  "M0 86C25 80 45 90 74 84",
  "M8 130C30 120 50 136 76 128",
  "M0 160C22 150 50 166 72 158",
  "M0 196C24 186 46 200 70 192",
  "M0 226C22 218 48 232 74 224",
  "M44 0C48 40 32 70 46 110S60 160 54 180S50 220 58 240",
];
const MAJOR = [
  "M86 34C135 44 152 108 92 142",
  "M94 60C118 70 121 96 97 104",
  "M108 70L178 20",
  "M114 86L240 92",
  "M108 104L240 168",
  "M90 168L240 230",
  "M90 38L118-6",
  "M0 64C30 72 60 60 92 62",
  "M0 104C30 98 60 106 97 100",
  "M0 150C30 146 60 152 84 142",
  "M20 0C34 50 26 120 44 180S40 220 30 240",
];
const BRIDGES = [
  "M75 36L95 40",
  "M81 62L103 62",
  "M85 82L107 83",
  "M87 101L109 100",
  "M80 140L102 139",
  "M74 168L96 167",
  "M62 212L85 212",
];
const PARKS = [
  "M170 8C190 2 214 6 220 22C224 38 200 46 182 40C170 34 164 18 170 8Z",
  "M186 190C200 182 224 188 228 204C230 218 208 224 194 218C184 212 180 198 186 190Z",
];

/** Venue pins (a ringed dot, the name, "Live") and clusters; n orders their drop. */
const PINS = [
  { name: "Toldi Klub", x: 114, y: 58, n: 0 },
  { name: "Akvárium", x: 99, y: 88, n: 2 },
  { name: "Turbina", x: 126, y: 128, n: 3 },
  { name: "A38", x: 86, y: 152, n: 4 },
];
const CLUSTERS = [
  { count: 3, x: 166, y: 104, n: 1 },
  { count: 2, x: 120, y: 194, n: 5 },
];

function MapArt() {
  return (
    <>
      <svg className="map-svg" viewBox="0 0 240 240" preserveAspectRatio="xMidYMin slice">
        <rect className="map-land" width="240" height="240" />
        {PARKS.map((d) => (
          <path key={d} className="map-park" d={d} />
        ))}
        <ellipse className="map-park" cx="73" cy="112" rx="12" ry="9" />
        <path className="map-minor" d={MINOR.join("")} />
        <path className="map-major" d={MAJOR.join("")} />
        <path className="map-river" d="M70-6C78 30 92 55 96 80S92 140 80 186S70 225 76 250" />
        <ellipse className="map-park" cx="77" cy="18" rx="2.8" ry="15" transform="rotate(-17 77 18)" />
        <path className="map-bridges" d={BRIDGES.join("")} />
        {CLUSTERS.map((c) => (
          <g key={c.x} transform={`translate(${c.x} ${c.y})`}>
            <g className="map-pin map-cluster" style={order(c.n)}>
              <circle className="pin-ping" r="7" />
              <circle className="cluster-ring" r="7" />
              <text>{c.count}</text>
            </g>
          </g>
        ))}
        {PINS.map((pin) => (
          <g key={pin.name} transform={`translate(${pin.x} ${pin.y})`}>
            <g className="map-pin" style={order(pin.n)}>
              <circle className="pin-ping" r="5.4" />
              <circle className="pin-dot" r="5.4" />
              <circle className="pin-core" r="1.7" />
              <text x="8.5" y="-0.6">
                {pin.name.toUpperCase()}
              </text>
              <text className="pin-live" x="8.5" y="6.2">
                Live
              </text>
            </g>
          </g>
        ))}
      </svg>
      <Status />
      <span className="map-chips">
        <b>Tonight</b>
        <i>Tomorrow</i>
        <i>Fri</i>
        <i>Sat</i>
      </span>
    </>
  );
}

// ------------------------------------------------------------- the lineup

const MAIN_DECK = [
  ["21:00", "Third 2hift"],
  ["22:30", "Adx"],
  ["00:00", "Ipar"],
  ["02:00", "Sobek"],
  ["04:00", "Johanna Bozai"],
];
const LOWER_DECK = [
  ["22:00", "Kalmikvcs"],
  ["00:00", "Captain Knuckles"],
  ["02:00", "Lump"],
];

function Sets({ sets }: { sets: string[][] }) {
  return sets.map(([time, name]) => (
    <span key={time} className="tt-row">
      <span className="tt-time">{time}</span>
      <i />
      <b>{name}</b>
    </span>
  ));
}

function LineupArt() {
  return (
    <>
      <Status />
      <span className="tt-tabs">
        <i>Lineup</i>
        <b>Timetable</b>
        <i>Tickets</i>
      </span>
      <span className="tt-room">Main deck</span>
      <span className="tt-list">
        <span className="tt-now">
          <i />
          <em>Now playing</em>
        </span>
        <Sets sets={MAIN_DECK} />
      </span>
      <span className="tt-room">Lower deck</span>
      <span className="tt-list">
        <Sets sets={LOWER_DECK} />
      </span>
    </>
  );
}

// ------------------------------------------------------------- the wallet

/** A QR-like pattern (it scans to nothing): three finders, a timing line, seeded noise. */
function qrPath(size = 25, seed = 11) {
  let x = seed * 16807;
  const rand = () => {
    x = (x * 48271) % 2147483647;
    return x / 2147483647;
  };
  const finder = (r: number, c: number) => {
    for (const [fr, fc] of [
      [0, 0],
      [0, size - 7],
      [size - 7, 0],
    ]) {
      const y = r - fr;
      const z = c - fc;
      if (y >= -1 && y <= 7 && z >= -1 && z <= 7) {
        if (y < 0 || y > 6 || z < 0 || z > 6) return 0;
        const ring = Math.min(y, z, 6 - y, 6 - z);
        return ring === 1 ? 0 : 1;
      }
    }
    return -1;
  };
  let d = "";
  for (let r = 0; r < size; r++) {
    let run = 0;
    for (let c = 0; c <= size; c++) {
      let on = false;
      if (c < size) {
        const f = finder(r, c);
        if (f >= 0) on = f === 1;
        else if (r === 6 || c === 6) on = (r + c) % 2 === 0;
        else on = rand() > 0.5;
      }
      if (on) run++;
      else if (run) {
        d += `M${c - run} ${r}h${run}v1h-${run}z`;
        run = 0;
      }
    }
  }
  return d;
}
const QR = qrPath();

function WalletArt() {
  return (
    <>
      <Status offline />
      <span className="wl-head">
        <span className="wl-on">
          <i />
          On now
        </span>
        <span className="wl-count">1 / 2</span>
      </span>
      <span className="wl-pass">
        <span className="wl-frame">
          <i />
          <i />
          <i />
          <i />
        </span>
        <svg className="wl-qr" viewBox="-1.5 -1.5 28 28">
          <path d={QR} />
        </svg>
        <i className="wl-scan" />
        <span className="wl-sticker">
          <svg viewBox="0 0 20 20">
            <path transform="rotate(90 10 10)" d={PLANE} />
          </svg>
          Works offline
        </span>
      </span>
      <span className="wl-meta">General admission · Ticket 1 of 2</span>
      <span className="wl-dots">
        <i />
        <i />
      </span>
    </>
  );
}

// ------------------------------------------------------------ the ratings

const STAR = "M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9z";

function RateArt() {
  return (
    <>
      <Status />
      <span className="rt-steps">
        <i />
        <i />
        <i />
      </span>
      <span className="rt-there">
        <i />
        You were there
      </span>
      <span className="rt-q display">
        How was
        <br />
        the night?
      </span>
      <span className="rt-stars">
        {[0, 1, 2, 3, 4].map((n) => (
          <svg key={n} viewBox="0 0 24 24" style={order(n)}>
            <path d={STAR} />
          </svg>
        ))}
      </span>
      <span className="rt-word display">Unreal</span>
      <span className="rt-actions">
        <span>Just send stars</span>
        <b>Continue</b>
      </span>
    </>
  );
}

const ART: Record<string, () => React.JSX.Element> = {
  map: MapArt,
  lineup: LineupArt,
  wallet: WalletArt,
  ratings: RateArt,
};

/**
 * A titanium iPhone body, cut off by the card's foot: side buttons, a thin
 * black bezel, the Dynamic Island with its camera, and a glare on the glass.
 */
export default function PartArt({ id }: { id: string }) {
  const Art = ART[id];
  return (
    <span className={`ov-art art-${id}`} aria-hidden>
      <span className="ov-phone">
        <i className="ph-btn ph-action" />
        <i className="ph-btn ph-up" />
        <i className="ph-btn ph-down" />
        <i className="ph-btn ph-side" />
        <span className="ov-screen">
          <Art />
          <i className="ph-island">
            <i />
          </i>
          <i className="ph-glass" />
        </span>
      </span>
    </span>
  );
}
