/**
 * The homepage's scroll engine. Everything that moves with the scroll lives
 * here; the markup and styles are in the section components and home.css.
 *
 * - One phone (PhoneRig) flies between seats the sections keep for it. Its
 *   path is a list of keys: rest on a seat for a stretch of scroll, then glide
 *   to the next key, turning in 3D on the way. Some keys park it off-screen.
 * - While it rests in a tour chapter, its screen scrubs through a recording
 *   of that feature (frame sequences from scripts/gen-sequences.py, loaded
 *   coarse to fine). The tracklist under the tour fills its waveforms as
 *   the chapters play.
 * - The hero headline flies into the titles of four cards that fill the hero
 *   once the phone has gone; each card's live screen then rises in.
 * - Elements marked data-reveal rise in as they scroll into view; data-count
 *   counts up; data-float drifts against the scroll.
 * - On the first visit of a session an intro plays: the logo lights up like
 *   neon, then the black shrinks into the phone's screen.
 *
 * All motion follows a smoothed scroll position, so every part eases to rest
 * together. Runs only when modeScript.ts set data-motion="on".
 */
import manifest from "./sequences.json";

type SequenceInfo = { frames: number; map: number[] };
const SEQUENCES = manifest as Record<string, SequenceInfo>;

/** Outer height / width of the drawn phone (and of every seat). */
const PHONE_RATIO = 2.0936;
const FRAME_W = 600;
const FRAME_H = 1304;
const INTRO_SEEN = "vibe.intro";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};
const smoother = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before a, 1 after b, linear between. */
const band = (s: number, a: number, b: number) => (b <= a ? (s >= b ? 1 : 0) : clamp((s - a) / (b - a), 0, 1));

type Pose = { x: number; y: number; s: number; rz: number; rx: number; ry: number };

type Seat = {
  el: HTMLElement;
  x: number;
  /** Centre y: inside its pinned section when `pinned`, else on the page. */
  y: number;
  /** Seat height over the phone's full height. */
  s: number;
  pinned: boolean;
  /** Scroll range over which its section is pinned. */
  from: number;
  to: number;
};

type Chapter = {
  id: string;
  /** Scroll, in stage heights, before the phone settles. */
  enter: number;
  /** Scroll over which the recording plays. */
  play: number;
  /** Scroll the last frame holds before the next chapter. */
  hold: number;
  layer: string;
  seq: string;
  /** For the last chapter: scroll the phone takes to turn over, and to rest after. */
  flip?: number;
  after?: number;
  // Measured, in page scroll px.
  top: number;
  a: number;
  p0: number;
  p1: number;
  b: number;
  flipA: number;
  flipB: number;
  el: HTMLElement;
  parts: { el: HTMLElement; kind: string; tr?: string; op?: number }[];
  points: { el: HTMLElement; at: number; on?: boolean; current?: boolean }[];
  light: HTMLElement | null;
  lightOp: number;
  shown?: boolean;
};

type Key = {
  seat: Seat;
  a: number;
  b: number;
  layer: string;
  /** Follows its seat as the page scrolls (else frozen where the tour pins it). */
  live?: boolean;
  /** Parked off-screen; the phone is hidden while it rests here. */
  off?: "left" | "right" | "top" | "heroLeft";
  rz?: number;
  rx?: number;
  ry?: number;
  seq?: string;
  p0?: number;
  p1?: number;
  chapter?: Chapter;
  /** How the phone arrives: a close pass, a turn-over, or a drop from above. */
  path?: "close" | "flip" | "fall";
};

type Reveal = { el: HTMLElement; kind: string; top: number; delay: number; p?: number };

const CHAPTER_PLAN: Pick<Chapter, "id" | "enter" | "play" | "hold" | "layer" | "seq" | "flip" | "after">[] = [
  { id: "map", enter: 0.08, play: 1.0, hold: 0.16, layer: "map", seq: "map" },
  { id: "lineup", enter: 0.62, play: 1.4, hold: 0.16, layer: "event", seq: "event" },
  { id: "wallet", enter: 0.62, play: 0.9, hold: 0.22, layer: "wallet", seq: "wallet" },
  { id: "ratings", enter: 0.62, play: 1.5, hold: 0.16, layer: "rate", seq: "rate" },
  { id: "more", enter: 0.62, play: 1.0, hold: 0.1, layer: "artist", seq: "artist", flip: 0.45, after: 0.5 },
];

/** Splits the "Zero noise." words into letters for the glitch. Safe to run twice. */
function splitGlitchLetters() {
  document.querySelectorAll<HTMLElement>(".glitch > span").forEach((span, wordIndex) => {
    if (span.querySelector("b")) return;
    const text = span.textContent ?? "";
    span.textContent = "";
    for (let k = 0; k < text.length; k++) {
      const letter = document.createElement("b");
      letter.textContent = text[k];
      letter.style.setProperty("--k", String(k + wordIndex * 4));
      letter.style.setProperty("--a", ((Math.random() * 2 - 1) * 7).toFixed(1) + "px");
      letter.style.setProperty("--b", ((Math.random() * 2 - 1) * 5).toFixed(1) + "px");
      span.appendChild(letter);
    }
  });
}

export function startHomeMotion(): () => void {
  const D = document;
  const R = D.documentElement;
  const disposers: (() => void)[] = [];
  let alive = true;
  const dispose = () => {
    alive = false;
    disposers.splice(0).forEach((fn) => fn());
  };
  const listen = <K extends keyof WindowEventMap>(
    type: K,
    fn: (event: WindowEventMap[K]) => void,
    options?: AddEventListenerOptions,
  ) => {
    window.addEventListener(type, fn, options);
    disposers.push(() => window.removeEventListener(type, fn, options));
  };
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    disposers.push(() => window.clearTimeout(id));
  };
  const one = <T extends Element = HTMLElement>(selector: string, root: ParentNode = D) =>
    root.querySelector(selector) as T;
  const all = <T extends Element = HTMLElement>(selector: string, root: ParentNode = D) =>
    Array.from(root.querySelectorAll(selector)) as T[];

  splitGlitchLetters();
  if (R.dataset.motion !== "on") return dispose;
  R.dataset.engine = "";
  const NARROW = R.dataset.layout === "narrow";

  const rig = one("#rig");
  const screen = one("#rigScreen");
  const pings = one("#rigPings");
  const tour = one("#app");
  const tourStage = one("#tourStage");
  const heroRun = one("#heroRun");
  const hero = one("#top");
  const heroTitle = one("#heroTitle");
  const sceneRun = one("#sceneRun");
  const scene = one("#scene");
  const STICKY = new Set<HTMLElement>([hero, tourStage, scene]);

  /** Page y of an element as laid out, ignoring where pinned sections are stuck right now. */
  const flowTop = (el: HTMLElement) => {
    let y = 0;
    for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
      if (!STICKY.has(e)) y += e.offsetTop;
    }
    return y;
  };

  let W = innerWidth;
  let H = innerHeight;
  /** The phone's width before per-seat scaling. */
  let PW = 360;
  /** Smoothed scroll: what every animation follows. */
  let S = scrollY;
  let drawnAt = -1;
  let running = false;
  let lastTime = 0;
  let rafId = 0;
  let maxScroll = 1;
  let ready = false;
  let tiltFrom = 0;
  const T = { tour: 0, tourEnd: 0, heroA: 0, heroB: 0, sceneA: 0, sceneB: 0 };

  // ----------------------------------------------------------- screen layers

  const layers: Record<string, HTMLElement> = {};
  all("[data-layer]", screen).forEach((el) => (layers[el.dataset.layer!] = el));
  const layerState: Record<string, string> = {};

  type Seq = {
    info: SequenceInfo;
    ctx: CanvasRenderingContext2D;
    images: HTMLImageElement[];
    loading: boolean;
    drawn: number;
    wanted: number;
  };
  const seqs: Record<string, Seq> = {};
  Object.entries(SEQUENCES).forEach(([name, info]) => {
    const canvas = layers[name] as HTMLCanvasElement;
    seqs[name] = { info, ctx: canvas.getContext("2d")!, images: [], loading: false, drawn: -1, wanted: 0 };
  });

  // Frames load coarse to fine (every 8th, then every 4th, 2nd, the rest), so
  // a recording that has only partly loaded already plays end to end and
  // sharpens as the rest arrives. Narrow windows stop at every 2nd frame:
  // half the download and memory, still 30 fps of the recording.
  const STRIDE = NARROW ? 2 : 1;
  const loadOrder = (n: number) => {
    const order: number[] = [];
    const queued = new Set<number>();
    for (const step of [8, 4, 2, 1]) {
      if (step < STRIDE) break;
      for (let i = 0; i < n; i += step) {
        if (queued.has(i)) continue;
        queued.add(i);
        order.push(i);
      }
    }
    if (!queued.has(n - 1)) order.push(n - 1);
    return order;
  };
  const queue: { q: Seq; name: string; i: number }[] = [];
  let inFlight = 0;
  let urgentSeq = "";
  const pump = () => {
    while (alive && inFlight < 6 && queue.length) {
      const { q, name, i } = queue.shift()!;
      inFlight++;
      const img = new Image();
      img.decoding = "async";
      const settle = () => {
        inFlight--;
        pump();
      };
      img.onload = () => {
        settle();
        img.decode?.().catch(() => {});
        // Show it at once if it is nearer the frame the scroll wants than the one on screen.
        if (q.drawn < 0 || Math.abs(i - q.wanted) < Math.abs(q.drawn - q.wanted)) drawFrame(q, q.wanted, true);
      };
      img.onerror = settle;
      img.src = `/assets/seq/${name}/${String(i).padStart(3, "0")}.webp`;
      q.images[i] = img;
    }
  };
  /** Queues a recording's frames; `urgent` moves its waiting frames to the front. */
  const loadSeq = (name: string, urgent = false) => {
    const q = seqs[name];
    if (!q) return;
    if (!q.loading) {
      q.loading = true;
      loadOrder(q.info.frames).forEach((i) => queue.push({ q, name, i }));
    }
    if (urgent && urgentSeq !== name) {
      urgentSeq = name;
      const mine = queue.filter((job) => job.q === q);
      const rest = queue.filter((job) => job.q !== q);
      queue.splice(0, queue.length, ...mine, ...rest);
    }
    pump();
  };
  /** Draws frame `index`, or the nearest frame that has loaded. */
  const drawFrame = (q: Seq, index: number, force: boolean) => {
    q.wanted = index;
    if (index === q.drawn && !force) return;
    const usable = (img?: HTMLImageElement) => img && img.complete && img.naturalWidth > 0;
    for (let d = 0; d < q.info.frames; d++) {
      for (const i of d ? [index - d, index + d] : [index]) {
        if (!usable(q.images[i])) continue;
        if (q.drawn !== i || force) q.ctx.drawImage(q.images[i], 0, 0, FRAME_W, FRAME_H);
        q.drawn = i;
        return;
      }
    }
  };
  const seek = (name: string, progress: number) => {
    const q = seqs[name];
    if (!q) return;
    const steps = q.info.map;
    drawFrame(q, steps[Math.round(clamp(progress, 0, 1) * (steps.length - 1))], false);
  };

  // ---------------------------------------------------------------- seats

  const seats: Record<string, Seat> = {};
  all("[data-seat]").forEach((el) => {
    seats[el.dataset.seat!] = { el, x: 0, y: 0, s: 1, pinned: false, from: 0, to: 0 };
  });

  const chapters: Chapter[] = CHAPTER_PLAN.map((plan) => {
    const el = one(`[data-chapter="${plan.id}"]`);
    return {
      ...plan,
      top: 0,
      a: 0,
      p0: 0,
      p1: 0,
      b: 0,
      flipA: 0,
      flipB: 0,
      el,
      parts: all("[data-enter]", el).map((part) => ({ el: part, kind: part.dataset.enter! })),
      points: all("[data-at]", el).map((point) => ({ el: point, at: parseFloat(point.dataset.at!) })),
      light: one<HTMLElement>(`.tour-lights [data-light="${plan.id}"]`),
      lightOp: -1,
    };
  });
  /** The tracklist under the tour: one track per indexed chapter. */
  const tracks = all("#tourIndex .track").map((el) => ({
    el,
    lit: one<SVGElement>(".wave-lit", el),
    head: one(".track-playhead", el),
    state: "",
    p: -1,
  }));
  const moreLeft = one("#moreLeft");
  const moreRight = one("#moreRight");
  let moreFlipped: boolean | undefined;

  const reveals: Reveal[] = all("[data-reveal]").map((el) => ({
    el,
    kind: el.dataset.reveal!,
    top: 0,
    delay: parseFloat(el.dataset.delay || "0"),
  }));
  const counters = all("[data-count]").map((el) => ({
    el,
    to: parseInt(el.dataset.count!, 10),
    reveal: reveals.find((r) => r.el === el.parentElement),
    shown: -1,
  }));
  const floats = all("[data-float]").map((el) => ({
    el,
    speed: parseFloat(el.dataset.speed || "0.2"),
    spin: parseFloat(el.dataset.spin || "0"),
    inScene: !!el.closest("#scene"),
    ref: 0,
    tr: "",
  }));

  let KEYS: Key[] = [];

  // ----------------------------------------------------------- the hero type

  const heroWords = all(".hero-word", heroTitle);
  const heroSeat = seats.hero.el;
  const heroLede = one(".hero-lede", hero);
  const floatA = one(".float-pin-a", hero);
  const floatB = one(".float-pin-b", hero);

  /** Sizes the headline to the room beside the phone, and pins the floats to the phone. */
  const fitHeroType = () => {
    heroWords.forEach((el) => (el.style.transform = ""));
    const heroTop = flowTop(hero);
    const shift = scrollY - heroTop;
    if (NARROW) {
      heroTitle.style.fontSize = "100px";
      let widest = 0;
      all(".hero-row", heroTitle).forEach((row) => {
        const [left, right] = Array.from(row.children) as HTMLElement[];
        widest = Math.max(widest, left.offsetWidth + right.offsetWidth + 22);
      });
      const pad = parseFloat(getComputedStyle(hero).paddingLeft) || 20;
      heroTitle.style.fontSize = Math.min((100 * (innerWidth - 2 * pad)) / widest, H * 0.07, 66).toFixed(1) + "px";
      const seat = heroSeat.getBoundingClientRect();
      Object.assign(floatA.style, { width: "28px", left: seat.right + 12 + "px", top: seat.top + shift + seat.height * 0.08 + "px" });
      Object.assign(floatB.style, { width: "22px", left: seat.left - 34 + "px", top: seat.top + shift + seat.height * 0.7 + "px" });
      return;
    }
    const gap = Math.max(26, W * 0.026);
    const mid = heroSeat.offsetWidth + 2 * gap;
    heroTitle.style.setProperty("--mid", mid + "px");
    heroTitle.style.fontSize = "100px";
    let widest = 0;
    all(".hero-word > span", heroTitle).forEach((span) => (widest = Math.max(widest, span.offsetWidth)));
    const pad = parseFloat(getComputedStyle(heroLede).left) || 40;
    const room = (W - 2 * pad - mid) / 2;
    const size = Math.min((100 * room * 0.96) / widest, (heroSeat.offsetHeight * 0.72) / (4 * 0.92), 190);
    heroTitle.style.fontSize = size.toFixed(1) + "px";
    const seat = heroSeat.getBoundingClientRect();
    const first = heroWords[1].getBoundingClientRect();
    const last = heroWords[6].getBoundingClientRect();
    const wa = Math.min(52, Math.max(32, W * 0.03));
    const wb = Math.min(40, Math.max(24, W * 0.022));
    Object.assign(floatA.style, {
      width: wa + "px",
      left: seat.right + gap * 0.3 + "px",
      top: first.top + shift - (wa * 121) / 95 - H * 0.018 + "px",
    });
    Object.assign(floatB.style, {
      width: wb + "px",
      left: seat.left - gap * 0.3 - wb + "px",
      top: last.bottom + shift + H * 0.03 + "px",
    });
  };

  // How each headline line flies into the title of its card, measured once per layout.
  const overview = one("#overview", hero);
  const ovCards = all(".ov-card", hero);
  const ovTitles = all(".ov-title", hero);
  const ovTops = all(".ov-top", hero);
  const ovTexts = all(".ov-text", hero);
  const ovPhones = all(".ov-phone", hero);
  const ovKicker = one(".ov-kicker", hero);
  let overviewOn: boolean | undefined;
  const cardLive: boolean[] = [];
  const heroFades = [one(".hero-kicker", hero), heroLede, one(".hero-cta", hero)];
  const heroBg = one(".hero-bg", hero);
  const heroFloats = [floatA, floatB];
  type Flight = { L: HTMLElement; R: HTMLElement; dx: number; k: number; lx: number; ly: number; rx: number; tLx: number; tRx: number; ty: number; r: number };
  let flights: Flight[] = [];
  let heroP = -1;
  let heroInView = true;

  const measureHeroFlight = () => {
    heroWords.forEach((el) => (el.style.transform = ""));
    ovTitles.forEach((el) => (el.style.opacity = el.style.translate = ""));
    ovCards.forEach((el) => (el.style.opacity = el.style.translate = el.style.scale = ""));
    const box = hero.getBoundingClientRect();
    const size = parseFloat(heroTitle.style.fontSize) || 120;
    flights = [];
    for (let i = 0; i < 4; i++) {
      const L = heroWords[2 * i];
      const Rw = heroWords[2 * i + 1];
      const lr = L.getBoundingClientRect();
      const rr = Rw.getBoundingClientRect();
      const tr = ovTitles[i].getBoundingClientRect();
      const targetSize = parseFloat(getComputedStyle(ovTitles[i]).fontSize);
      // Close the gap the phone left, then shrink onto the column's title,
      // small enough that the line fits inside its column.
      const dx = (rr.left - lr.right - size * 0.22) / 2;
      const lineWidth = lr.width + rr.width + size * 0.22;
      const k = Math.min(targetSize / size, (tr.width * 0.98) / lineWidth);
      const ox = lr.left + dx;
      const ty = tr.top + targetSize * 0.46 - (lr.height * k) / 2;
      flights.push({
        L,
        R: Rw,
        dx,
        k,
        lx: lr.left - box.left,
        ly: lr.top - box.top,
        rx: rr.left - box.left,
        tLx: tr.left - box.left,
        tRx: tr.left - box.left + (rr.left - dx - ox) * k,
        ty: ty - box.top,
        r: i % 2 ? 3 : -3,
      });
    }
    heroP = -1;
  };

  /** Runs a card's screen (home.css animates it) only while it is up and the hero is in view. */
  const setLive = (i: number, live: boolean) => {
    if (live === cardLive[i]) return;
    cardLive[i] = live;
    ovCards[i].toggleAttribute("data-live", live);
  };

  const updateHero = () => {
    const hp = band(S, T.heroA, T.heroB);
    const inView = S < T.heroB + H;
    if (hp === heroP && inView === heroInView) return;
    heroP = hp;
    heroInView = inView;
    const out = smoother(hp / 0.2);
    const close = smoother(band(hp, 0.08, 0.34));
    // At the top the stylesheet owns these: it runs the hero's entrance.
    const atTop = hp <= 0;
    heroFades.forEach((el) => {
      el.style.opacity = atTop ? "" : (1 - out).toFixed(3);
      el.style.translate = atTop ? "" : `0 ${(-out * 26).toFixed(1)}px`;
    });
    heroFloats.forEach((el) => (el.style.opacity = atTop ? "" : (1 - smoother(band(hp, 0.02, 0.2))).toFixed(3)));
    heroBg.style.opacity = atTop ? "" : (1 - 0.45 * smoother(band(hp, 0.1, 0.7))).toFixed(3);
    // Left to right, one card after another; the flying lines stay above the cards.
    flights.forEach((q, i) => {
      const start = 0.26 + i * 0.07;
      const f = smoother(band(hp, start, start + 0.3));
      const arc = Math.sin(Math.PI * f) * H * 0.05;
      const scale = lerp(1, q.k, f);
      const rot = Math.sin(Math.PI * f) * q.r;
      const y = lerp(0, q.ty - q.ly, f) - arc;
      // The flown line hands over to the card's title as it lands.
      const op = 1 - smooth((f - 0.8) / 0.16);
      const tail = `${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      q.L.style.transform = `translate(${lerp(q.dx * close, q.tLx - q.lx, f).toFixed(1)}px,${tail}`;
      q.R.style.transform = `translate(${lerp(-q.dx * close, q.tRx - q.rx, f).toFixed(1)}px,${tail}`;
      q.L.style.opacity = q.R.style.opacity = op.toFixed(3);
      q.L.style.visibility = q.R.style.visibility = op <= 0 ? "hidden" : "";
      const land = smooth((f - 0.8) / 0.2);
      ovTitles[i].style.opacity = land.toFixed(3);
      ovTitles[i].style.translate = `0 ${((1 - land) * 0.18).toFixed(3)}em`;
      // The card rises just ahead of its line, so the line lands inside it.
      const card = smoother(band(hp, start - 0.08, start + 0.16));
      const el = ovCards[i];
      el.style.opacity = card.toFixed(3);
      el.style.translate = card >= 1 ? "none" : `0 ${((1 - card) * 56).toFixed(1)}px`;
      el.style.scale = card >= 1 ? "none" : (0.94 + 0.06 * card).toFixed(4);
      // Then the number row and the text, and the phone rises out of the card's foot.
      const detail = smoother(band(hp, start + 0.18, start + 0.34));
      [ovTops[i], ovTexts[i]].forEach((d, r) => {
        const v = smoother((detail - r * 0.16) / 0.7);
        d.style.opacity = v.toFixed(3);
        d.style.translate = `0 ${((1 - v) * 16).toFixed(1)}px`;
      });
      const rise = smoother(band(hp, start + 0.16, start + 0.38));
      ovPhones[i].style.translate = rise >= 1 ? "none" : `0 ${((1 - rise) * 105).toFixed(1)}%`;
      el.style.setProperty("--rise", rise.toFixed(3));
      setLive(i, rise > 0.96 && inView);
    });
    const kicked = smoother(band(hp, 0.22, 0.5));
    ovKicker.style.opacity = kicked.toFixed(3);
    ovKicker.style.translate = `0 ${((1 - kicked) * 12).toFixed(1)}px`;
    const on = hp > 0.45;
    if (on !== overviewOn) {
      overview.classList.toggle("is-on", on);
      overviewOn = on;
    }
  };

  // -------------------------------------------------------------- measuring

  const measure = () => {
    W = innerWidth;
    H = tourStage.offsetHeight || innerHeight;
    fitHeroType();
    let tallest = 0;
    Object.values(seats).forEach((seat) => (tallest = Math.max(tallest, seat.el.offsetHeight)));
    PW = Math.round(tallest / PHONE_RATIO);
    rig.style.setProperty("--pw", PW + "px");
    R.style.setProperty("--seat-w", seats.wallet.el.offsetWidth + "px");

    // The tour's timeline, laid out in stage heights from its top.
    let y = 0;
    chapters.forEach((c) => {
      c.top = y;
      c.a = y + c.enter * H;
      c.p0 = c.a;
      c.p1 = c.a + c.play * H;
      if (c.flip) {
        c.flipA = c.p1;
        c.flipB = c.p1 + c.flip * H;
        y = c.flipB + (c.after ?? 0) * H + c.hold * H;
      } else {
        y = c.p1 + c.hold * H;
      }
      c.b = y;
    });
    const run = y + 0.05 * H;
    tour.style.height = run + H + "px";
    const tourTop = flowTop(tour);
    chapters.forEach((c) => {
      c.top += tourTop;
      c.a += tourTop;
      c.p0 += tourTop;
      c.p1 += tourTop;
      c.b += tourTop;
      c.flipA += tourTop;
      c.flipB += tourTop;
    });
    chapters[0].top = tourTop - 0.38 * H;
    T.tour = tourTop;
    T.tourEnd = tourTop + run;
    T.heroA = flowTop(heroRun);
    T.heroB = T.heroA + heroRun.offsetHeight - hero.offsetHeight;
    T.sceneA = flowTop(sceneRun);
    T.sceneB = T.sceneA + sceneRun.offsetHeight - scene.offsetHeight;
    maxScroll = Math.max(1, R.scrollHeight - H);

    const sy = scrollY;
    Object.values(seats).forEach((seat) => {
      const r = seat.el.getBoundingClientRect();
      seat.x = r.left + r.width / 2;
      seat.s = r.height / (PW * PHONE_RATIO);
      const pin = seat.el.closest("#tourStage") ? tourStage : seat.el.closest("#scene") ? scene : seat.el.closest("#top") ? hero : null;
      seat.pinned = !!pin;
      if (pin) {
        seat.y = r.top + r.height / 2 - pin.getBoundingClientRect().top;
        seat.from = pin === tourStage ? T.tour : pin === scene ? T.sceneA : T.heroA;
        seat.to = pin === tourStage ? T.tourEnd : pin === scene ? T.sceneB : T.heroB;
      } else {
        seat.y = r.top + r.height / 2 + sy;
      }
    });

    // The phone's path down the page.
    const first = chapters[0];
    const heroOut = T.heroA + 0.3 * (T.heroB - T.heroA);
    KEYS = [
      { seat: seats.hero, a: -1e9, b: T.heroA + 0.015 * H, live: true, layer: "hero" },
      { seat: seats.hero, a: heroOut, b: heroOut + 1, off: "heroLeft", layer: "hero" },
      { seat: seats.map, a: heroOut + 2, b: Math.max(heroOut + 3, first.top), off: "left", layer: "map", rz: -16, ry: 34 },
    ];
    chapters.forEach((c) => {
      KEYS.push({
        seat: seats[c.id],
        a: c.a,
        b: c.flip ? c.flipA : c.b,
        layer: c.layer,
        seq: c.seq,
        p0: c.p0,
        p1: c.p1,
        chapter: c,
        live: c === first,
        path: c.id === "wallet" ? "close" : undefined,
      });
      if (c.flip) KEYS.push({ seat: seats[c.id], a: c.flipB, b: T.tourEnd, layer: "tickets", path: "flip", chapter: c });
    });
    // Beside the scene intro, then out to the right before the claim flows.
    const sceneSeat = seats.scene;
    const scenePageY = T.sceneA + sceneSeat.y;
    const sceneIn = NARROW ? scenePageY - 1.05 * H : T.sceneA - 0.12 * H;
    const sceneOut = NARROW ? scenePageY - 0.4 * H : T.sceneB;
    const gone = sceneOut + 0.45 * H;
    const getY = seats.get.y;
    KEYS.push(
      { seat: sceneSeat, a: sceneIn, b: sceneOut, live: true, layer: "scene", rz: -22, rx: 30, ry: 12 },
      { seat: sceneSeat, a: gone, b: gone + 1, off: "right", layer: "scene", rz: -12, ry: -34 },
      { seat: seats.get, a: gone + 2, b: Math.max(gone + 3, getY - 1.05 * H), off: "top", layer: "get", rz: 20 },
      { seat: seats.get, a: Math.max(gone + 4, getY - 0.42 * H), b: 1e9, live: true, layer: "get", rz: 20, path: "fall" },
    );

    measureHeroFlight();
    reveals.forEach((r) => {
      r.top = flowTop(r.el);
      r.p = undefined;
    });
    floats.forEach((f) => {
      f.el.style.transform = "";
      f.tr = "";
      const centre = flowTop(f.el) + f.el.offsetHeight / 2;
      f.ref = f.inScene ? T.sceneA : centre < H ? 0 : centre - H / 2;
    });
    chapters.forEach((c) => {
      c.parts.forEach((p) => (p.tr = p.op = undefined));
      c.lightOp = -1;
    });
    Object.keys(layerState).forEach((k) => delete layerState[k]);
    drawnAt = -1;
    kick();
  };

  // ------------------------------------------------------------- the phone

  const seatPose = (seat: Seat, s: number): Pose => {
    const y = seat.pinned ? (s < seat.from ? seat.from - s : s > seat.to ? seat.to - s : 0) + seat.y : seat.y - s;
    return { x: seat.x, y, s: seat.s, rz: 0, rx: 0, ry: 0 };
  };
  const keyPose = (k: Key, s: number): Pose => {
    if (k.off === "heroLeft") {
      const p = seatPose(k.seat, T.heroA);
      return { ...p, x: -(PW * p.s * 0.9) - W * 0.04, y: p.y + H * 0.08, rz: -14, ry: 30 };
    }
    const p = seatPose(k.seat, k.live || k.off ? s : T.tour);
    p.rz = k.rz ?? 0;
    p.rx = k.rx ?? 0;
    p.ry = k.ry ?? 0;
    if (k.off === "left") p.x = -(PW * p.s * 0.85) - W * 0.03;
    if (k.off === "right") p.x = W + PW * p.s * 0.85 + W * 0.03;
    if (k.off === "top") p.y = -(PW * PHONE_RATIO * p.s * 0.65);
    return p;
  };

  const drawn = { transform: "", glow: -1, hidden: undefined as boolean | undefined };
  const pointer = { x: 0, y: 0, cx: 0, cy: 0 };
  let phoneVisible = false;

  const updatePhone = () => {
    const s = S;
    let i = 0;
    while (i < KEYS.length - 1 && s > KEYS[i].b) i++;
    let A: Key;
    let B: Key;
    let t: number;
    if (i > 0 && s < KEYS[i].a) {
      A = KEYS[i - 1];
      B = KEYS[i];
      t = (s - A.b) / Math.max(1, B.a - A.b);
    } else {
      A = B = KEYS[i];
      t = 1;
    }
    const e = smoother(t);
    // Poses follow the real scroll so the phone stays glued to its seat;
    // only the glide between keys follows the smoothed one.
    const now = scrollY;
    const pa = keyPose(A, now);
    const pb = A === B ? pa : keyPose(B, now);
    let x = lerp(pa.x, pb.x, e);
    let y = lerp(pa.y, pb.y, e);
    let sc = lerp(pa.s, pb.s, e);
    const rz = lerp(pa.rz, pb.rz, e);
    let rx = lerp(pa.rx, pb.rx, e);
    let ry = lerp(pa.ry, pb.ry, e);
    const swing = Math.sin(Math.PI * clamp(t, 0, 1));
    if (A !== B) {
      const dir = pb.x >= pa.x ? 1 : -1;
      if (B.path === "flip") {
        ry = t < 0.5 ? 180 * e : -180 * (1 - e);
        x = pa.x;
        y = pa.y;
        sc = pa.s * (1 - 0.06 * swing);
      } else if (B.path === "fall") {
        ry += -10 * swing;
        rx += 12 * swing;
      } else if (B.path === "close") {
        sc *= 1 + 0.1 * swing;
        ry += dir * 10 * swing;
      } else {
        ry += dir * 18 * swing;
        rx += -4 * swing;
        y -= H * 0.035 * swing;
      }
    }
    // At rest in the hero, the phone leans towards the pointer.
    if (i === 0 && A === B && ready) {
      const lean = smoother((performance.now() - tiltFrom) / 1100);
      rx += -pointer.cy * 5 * lean;
      ry += pointer.cx * 7 * lean;
    }
    const hidden = A === B && !!A.off;
    if (phoneVisible && hidden !== drawn.hidden) {
      rig.classList.toggle("is-on", !hidden);
      drawn.hidden = hidden;
    }
    const transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(1900px) rotateZ(${rz.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    if (transform !== drawn.transform) {
      rig.style.transform = transform;
      drawn.transform = transform;
    }
    const glow = A === B ? (i === 0 ? 0.9 : 0.55) : 0.4 + 0.25 * swing;
    if (Math.abs(glow - drawn.glow) > 0.01) {
      rig.style.setProperty("--glow", glow.toFixed(2));
      drawn.glow = glow;
    }

    // Which screen shows: during a glide the next one slides in over the last.
    const shown: Record<string, [opacity: number, shift: number, z: number]> = {};
    if (A === B) shown[A.layer] = [1, 0, 1];
    else if (B.path === "flip") shown[t < 0.5 ? A.layer : B.layer] = [1, 0, 1];
    else {
      const f = smoother((t - 0.28) / 0.44);
      if (A.layer === B.layer) shown[A.layer] = [1, 0, 1];
      else {
        shown[A.layer] = [1 - f * 0.7, -f * 28, 1];
        shown[B.layer] = [f > 0 ? 1 : 0, (1 - f) * 100, 2];
      }
    }
    Object.entries(layers).forEach(([name, el]) => {
      const [op, shift, z] = shown[name] ?? [0, 0, 1];
      const state = `${op.toFixed(3)}|${shift.toFixed(2)}|${z}`;
      if (layerState[name] === state) return;
      layerState[name] = state;
      el.style.opacity = String(op);
      el.style.transform = shift ? `translate3d(${shift.toFixed(2)}%,0,0)` : "";
      el.style.zIndex = String(z);
      el.classList.toggle("is-on", op > 0);
    });
    const pingOp = shown.hero && shown.hero[1] === 0 ? shown.hero[0] : 0;
    if (layerState.pings !== String(pingOp)) {
      pings.style.opacity = String(pingOp);
      pings.classList.toggle("is-on", pingOp > 0.3);
      layerState.pings = String(pingOp);
    }
    [A, B].forEach((k) => {
      if (k.seq && k.p0 != null && k.p1 != null) seek(k.seq, (s - k.p0) / (k.p1 - k.p0));
    });
    // The recording the phone is on (or flying to) first, then its neighbours.
    const current = (A === B ? A : B).seq;
    if (current) loadSeq(current, true);
    for (let j = Math.max(0, i - 1); j < Math.min(KEYS.length, i + 3); j++) {
      const seq = KEYS[j].seq;
      if (seq) loadSeq(seq);
    }
  };

  // ------------------------------------------------------------ the chapters

  const updateChapters = () => {
    const s = S;
    chapters.forEach((c, ci) => {
      const enter =
        ci === 0 ? band(s, T.tour - 0.62 * H, T.tour - 0.1 * H) : band(s, c.top + (c.a - c.top) * 0.42, c.a + 0.05 * H);
      const next = chapters[ci + 1];
      const nextTop = next ? next.top : T.tourEnd + 2 * H;
      const nextA = next ? next.a : nextTop + 1;
      const leave = band(s, nextTop, nextTop + (nextA - nextTop) * 0.45);
      const shown = enter > 0 && leave < 1;
      if (c.shown !== shown) {
        c.el.classList.toggle("is-on", shown);
        c.shown = shown;
      }
      let light = shown ? smooth(enter) * (1 - smooth(leave)) : 0;
      // The wallet's white light comes up as the QR opens.
      if (c.id === "wallet") light *= 0.35 + 0.65 * smooth((band(s, c.p0, c.p1) - 0.05) / 0.25);
      if (c.light && Math.abs(c.lightOp - light) > 0.005) {
        c.light.style.opacity = light.toFixed(3);
        c.lightOp = light;
      }
      if (!shown) return;
      const n = c.parts.length;
      c.parts.forEach((part, pi) => {
        const pIn = smoother((enter - pi * 0.07) / Math.max(0.35, 1 - (n - 1) * 0.07));
        const pOut = smoother((leave - (n - 1 - pi) * 0.03) / 0.7);
        let tr: string;
        let op: number;
        if (part.kind === "line") {
          tr = `translate3d(0,${((1 - pIn) * 145 - pOut * 145).toFixed(1)}%,0) rotate(${((1 - pIn) * 4).toFixed(2)}deg)`;
          op = pIn > 0 && pOut < 1 ? 1 : 0;
        } else {
          tr = `translate3d(0,${((1 - pIn) * 46 - pOut * 40).toFixed(1)}px,0)`;
          op = pIn * (1 - pOut);
        }
        if (part.tr !== tr) part.el.style.transform = part.tr = tr;
        if (part.op !== op) {
          part.el.style.opacity = op.toFixed(3);
          part.op = op;
        }
      });
      // Bullets and chips light up as the recording reaches them.
      const played = band(s, c.p0, c.p1);
      let latest: (typeof c.points)[number] | null = null;
      c.points.forEach((point) => {
        const on = played >= point.at && leave < 0.3;
        if (point.on !== on) {
          point.el.classList.toggle("is-on", on);
          point.on = on;
        }
        if (on) latest = point;
      });
      c.points.forEach((point) => {
        const current = point === latest;
        if (point.current !== current) {
          point.el.classList.toggle("is-current", current);
          point.current = current;
        }
      });
      if (c.flip) {
        const flipped = s >= (c.flipA + c.flipB) / 2;
        if (moreFlipped !== flipped) {
          moreLeft.classList.toggle("is-quiet", flipped);
          moreRight.classList.toggle("is-quiet", !flipped);
          moreFlipped = flipped;
        }
      }
    });
    updateTracks(s);
  };

  /** Fills each track's waveform as you scroll through its chapter. */
  const updateTracks = (s: number) => {
    tracks.forEach((track, ti) => {
      const c = chapters[ti];
      const start = ti === 0 ? T.tour : c.top;
      const p = band(s, start, c.b);
      const state = p >= 1 ? "done" : p > 0 ? "on" : "";
      if (state !== track.state) {
        track.el.classList.toggle("is-done", state === "done");
        track.el.classList.toggle("is-on", state === "on");
        track.state = state;
      }
      const q = Math.round(p * 1000) / 1000;
      if (q === track.p) return;
      track.p = q;
      track.lit.style.clipPath = `inset(0 ${((1 - q) * 100).toFixed(1)}% 0 0)`;
      track.head.style.left = (q * 100).toFixed(1) + "%";
    });
  };

  // ------------------------------------------------------ reveals and floats

  const updateReveals = () => {
    const s = S;
    reveals.forEach((r) => {
      const end = Math.min(r.top + r.delay * H - 0.8 * H, maxScroll);
      const p = smoother((s - end + 0.32 * H) / (0.32 * H));
      if (r.p === p) return;
      r.p = p;
      let tr = "";
      let op = 1;
      switch (r.kind) {
        case "up":
          tr = `translate3d(0,${((1 - p) * 70).toFixed(1)}px,0)`;
          op = p;
          break;
        case "line":
          tr = `translate3d(0,${((1 - p) * 145).toFixed(1)}%,0) rotate(${((1 - p) * 5).toFixed(2)}deg)`;
          break;
        case "venue":
          tr = `translate3d(0,${((1 - p) * 55).toFixed(1)}px,0) skewX(${((1 - p) * -14).toFixed(2)}deg)`;
          op = p;
          break;
        case "slash":
          tr = `scaleY(${(0.2 + 0.8 * p).toFixed(3)}) rotate(${((1 - p) * 30).toFixed(1)}deg)`;
          op = p;
          break;
        case "drop":
          tr = `translate3d(0,${((1 - p) * -140).toFixed(1)}%,0)`;
          op = clamp(p * 2, 0, 1);
          break;
        case "grow":
          tr = `scale(${p.toFixed(3)})`;
          op = clamp(p * 3, 0, 1);
          break;
        case "pop": {
          const k = p < 0.7 ? (p / 0.7) * 1.12 : 1.12 - ((p - 0.7) / 0.3) * 0.12;
          tr = `scale(${k.toFixed(3)})`;
          op = clamp(p * 3, 0, 1);
          break;
        }
        case "rule":
          tr = `scaleX(${p.toFixed(4)})`;
          break;
        case "send":
          tr = `translate3d(${((1 - p) * 18).toFixed(1)}px,${((1 - p) * 26).toFixed(1)}px,0) scale(${(0.94 + 0.06 * p).toFixed(3)})`;
          op = p;
          break;
        default:
          op = p;
      }
      r.el.style.transform = tr;
      r.el.style.opacity = op.toFixed(3);
      r.el.style.visibility = p <= 0 ? "hidden" : "";
    });
    counters.forEach((c) => {
      const p = c.reveal?.p ?? 1;
      const v = Math.round(c.to * smoother(p));
      if (c.shown !== v) {
        c.el.textContent = v + "+";
        c.shown = v;
      }
    });
    floats.forEach((f) => {
      // Inside the pinned scene, floats only drift while the scene scrolls.
      const sf = f.inScene ? (s < T.sceneA ? s : s < T.sceneB ? T.sceneA : s - (T.sceneB - T.sceneA)) : s;
      const d = sf - f.ref;
      if (Math.abs(d) > H * 1.8) return;
      const tr = `translate3d(0,${(-d * f.speed).toFixed(1)}px,0) rotate(${((d / H) * f.spin).toFixed(2)}deg)`;
      if (f.tr !== tr) f.el.style.transform = f.tr = tr;
    });
  };

  // ------------------------------------------------------------- the loop

  const frame = (now: number) => {
    const dt = Math.min(64, now - (lastTime || now));
    lastTime = now;
    const target = scrollY;
    if (Math.abs(target - S) > H * 1.5) S = target;
    else {
      S += (target - S) * (1 - Math.pow(1 - 0.16, dt / 16.67));
      if (Math.abs(target - S) < 0.05) S = target;
    }
    pointer.cx += (pointer.x - pointer.cx) * 0.08;
    pointer.cy += (pointer.y - pointer.cy) * 0.08;
    const leaning =
      ready && (Math.abs(pointer.x - pointer.cx) > 0.002 || Math.abs(pointer.y - pointer.cy) > 0.002 || now - tiltFrom < 1200);
    if (S !== drawnAt || leaning) {
      updatePhone();
      updateHero();
      updateChapters();
      updateReveals();
      drawnAt = S;
    }
    if (S !== target || leaning || !ready) rafId = requestAnimationFrame(frame);
    else running = false;
  };
  function kick() {
    if (running) return;
    running = true;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }
  disposers.push(() => {
    cancelAnimationFrame(rafId);
    running = false;
  });

  listen("scroll", kick, { passive: true });
  listen(
    "pointermove",
    (event) => {
      pointer.x = event.clientX / W - 0.5;
      pointer.y = event.clientY / H - 0.5;
      kick();
    },
    { passive: true },
  );
  let lastW = innerWidth;
  let lastH = innerHeight;
  let resizeTimer = 0;
  listen("resize", () => {
    if ("switching" in R.dataset) return;
    // Phones resize the window as the address bar slides; that is not a new layout.
    if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 140) return;
    lastW = innerWidth;
    lastH = innerHeight;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(measure, 120);
  });
  disposers.push(() => window.clearTimeout(resizeTimer));

  // Links that name a place on this page glide there instead of jumping.
  const ALIASES: Record<string, string> = { app: "map" };
  const targetFor = (name: string): number | null => {
    name = ALIASES[name] ?? name;
    if (name === "top") return 0;
    if (name === "scene") return T.sceneA - H * 0.02;
    const chapter = chapters.find((c) => c.id === name);
    if (chapter) return chapter.a + H * 0.02;
    const el = D.getElementById(name);
    if (!el) return null;
    return clamp(flowTop(el) - parseFloat(getComputedStyle(R).getPropertyValue("--hdh") || "76") - 24, 0, maxScroll);
  };
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.("a[data-go]") as HTMLAnchorElement | null;
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const y = targetFor(link.dataset.go!);
    if (y == null) return;
    event.preventDefault();
    window.scrollTo({ top: y, behavior: "smooth" });
  };
  D.addEventListener("click", onClick);
  disposers.push(() => D.removeEventListener("click", onClick));

  // ------------------------------------------------------------ the intro

  const intro = one("#intro");
  const shutter = one("#introShutter");
  const introInner = one("#introInner");
  const introMap = one("#introMap");
  const introBar = one("#introBar");
  const statusLines = all("#introStatus span");
  const animations: Animation[] = [];
  disposers.push(() => animations.splice(0).forEach((a) => a.cancel()));
  const animate = (el: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const a = el.animate(frames, options);
    animations.push(a);
    return a;
  };

  /** Where the hero phone's screen is on the page right now. */
  const heroScreen = () => {
    const r = heroSeat.getBoundingClientRect();
    const sc = r.height / (PW * PHONE_RATIO);
    return { x: r.left + PW * 0.034 * sc, y: r.top + PW * 0.034 * sc, w: PW * 0.932 * sc, h: PW * 2.02556 * sc };
  };

  /** The intro is done (or skipped): hand the page over. */
  const settle = (delay: number) => {
    ready = true;
    tiltFrom = performance.now();
    later(() => (R.dataset.settled = ""), delay);
    try {
      sessionStorage.setItem(INTRO_SEEN, "1");
    } catch {}
    kick();
  };

  const finishIntroAtOnce = () => {
    measure();
    phoneVisible = true;
    rig.classList.add("is-on");
    rig.style.opacity = "1";
    animate(rig, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" });
    R.style.setProperty("--d0", "0.05s");
    R.dataset.glitch = "";
    R.dataset.intro = "done";
    const jump = R.dataset.jump;
    delete R.dataset.jump;
    if (jump) {
      const y = targetFor(jump);
      if (y != null) {
        window.scrollTo({ top: y, behavior: "instant" });
        S = scrollY;
      }
    }
    settle(1600);
  };

  if ("introSkip" in R.dataset) {
    const go = () => alive && finishIntroAtOnce();
    if (D.fonts?.ready) D.fonts.ready.then(go, go);
    else go();
    listen("load", () => ready && measure());
    return dispose;
  }

  // The page holds still while the intro plays.
  const hold = (event: Event) => event.preventDefault();
  const holdKeys = (event: KeyboardEvent) => {
    if ([" ", "PageUp", "PageDown", "End", "Home", "ArrowUp", "ArrowDown"].includes(event.key)) event.preventDefault();
  };
  const release = () => {
    window.removeEventListener("wheel", hold);
    window.removeEventListener("touchmove", hold);
    window.removeEventListener("keydown", holdKeys);
  };
  window.addEventListener("wheel", hold, { passive: false });
  window.addEventListener("touchmove", hold, { passive: false });
  window.addEventListener("keydown", holdKeys);
  disposers.push(release);

  /** The logo switches on part by part, like the app's "Neon, reflected" loader. */
  const ignite = () => {
    const TOTAL = 2600;
    const parts: [string, number, number][] = [
      ["v", 0, 0.08],
      ["i", 180, 0.08],
      ["b", 360, 0.08],
      ["e", 540, 0.08],
      ["ring", 720, 0.12],
      ["pin", 900, 0.12],
    ];
    const frames = (stops: [number, number][], prop: (v: number) => Keyframe) =>
      stops.map(([t, v]) => ({ offset: clamp(t / TOTAL, 0, 1), ...prop(v) }));
    parts.forEach(([key, s, dim]) => {
      const flicker: [number, number][] = [
        [0, dim],
        [s, dim],
        [s + 64, 1],
        [s + 96, 0.15],
        [s + 160, 1],
        [s + 208, 0.3],
        [s + 288, 1],
      ];
      // Halfway through, the B stutters like a tired tube.
      if (key === "b") flicker.push([1440, 1], [1466, 0.2], [1491, 1], [1517, 0.35], [1542, 0.9], [1568, 1]);
      flicker.push([TOTAL, 1]);
      const glow: [number, number][] = [
        [0, 0],
        [s, 0],
        [s + 64, 1],
        [s + 96, 0],
        [s + 160, 0.8],
        [s + 208, 0.2],
        [s + 288, 0.75],
      ];
      if (key === "pin") glow.push([1600, 1], [1984, 0.75], [2368, 1]);
      glow.push([TOTAL, 0.75]);
      const options: KeyframeAnimationOptions = { duration: TOTAL, delay: 120, fill: "forwards" };
      all(`.neon-part[data-part="${key}"]`, intro).forEach((group, gi) => {
        animate(one(".neon-tube", group), frames(flicker, (v) => ({ opacity: v })), options);
        animate(one(".neon-glow", group), frames(glow, (v) => ({ opacity: v })), options);
        // The pin flares from its tip as it lights (not in the reflection).
        if (key === "pin" && gi === 1)
          animate(
            group,
            frames(
              [
                [0, 1],
                [s, 1],
                [s + 64, 1.25],
                [s + 288, 1],
                [TOTAL, 1],
              ],
              (v) => ({ transform: `scale(${v})` }),
            ),
            options,
          );
      });
    });
  };

  const imageReady = (src: string) =>
    new Promise<void>((done) => {
      const img = new Image();
      img.onload = () => (img.decode ? img.decode() : Promise.resolve()).then(() => done(), () => done());
      img.onerror = () => done();
      img.src = src;
    });
  const gates = [
    D.fonts?.ready ?? Promise.resolve(),
    imageReady("/assets/screens/map-tonight-880w.webp"),
    imageReady("/assets/seq/map/000.webp"),
  ];
  let gatesDone = 0;
  gates.forEach((g) => g.then(() => gatesDone++));
  later(() => (gatesDone = gates.length), 6000);

  const started = performance.now();
  let progress = 0;
  let statusShown = 0;
  const showStatus = (n: number) => {
    if (n <= statusShown) return;
    statusLines[statusShown].classList.remove("is-on");
    statusLines[statusShown].classList.add("is-gone");
    statusLines[n].classList.add("is-on");
    statusShown = n;
  };
  let loadRaf = 0;
  disposers.push(() => cancelAnimationFrame(loadRaf));
  const loading = (now: number) => {
    const elapsed = now - started;
    const real = gatesDone / gates.length;
    const floor = Math.min(0.92, elapsed / 2400);
    const ceiling = Math.max(0, (elapsed - 700) / 1300);
    let goal = Math.min(Math.max(floor, real), ceiling, 1);
    if (real >= 1) goal = Math.min(1, ceiling);
    progress += (goal - progress) * 0.12;
    if (goal >= 1 && progress > 0.995) progress = 1;
    introBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (progress > 0.34) showStatus(1);
    if (progress > 0.67) showStatus(2);
    if (progress >= 1 && elapsed > 2100) return beginReveal();
    loadRaf = requestAnimationFrame(loading);
  };

  const HOLD = 420;
  const SHRINK = 1900;
  let shutterFrom = { k0: 1, tx: 0, ty: 0 };
  /** Blows the shutter up from the phone's screen to cover the window. */
  const setupShutter = () => {
    const K = heroScreen();
    Object.assign(shutter.style, { left: K.x + "px", top: K.y + "px", width: K.w + "px", height: K.h + "px" });
    const k0 = Math.max(innerWidth / K.w, innerHeight / K.h) * 1.015;
    const tx = innerWidth / 2 - (K.x + K.w / 2);
    const ty = innerHeight / 2 - (K.y + K.h / 2);
    shutter.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k0.toFixed(5)})`;
    void shutter.offsetWidth;
    shutter.style.willChange = "transform";
    introInner.style.willChange = "transform, opacity";
    shutterFrom = { k0, tx, ty };
  };

  const beginReveal = () => {
    measure();
    setupShutter();
    phoneVisible = true;
    rig.classList.add("is-on");
    rig.style.opacity = "0.01";
    R.style.setProperty("--d0", ((HOLD + SHRINK * 0.6) / 1000).toFixed(2) + "s");
    R.dataset.glitch = "";
    R.dataset.intro = "run";
    later(() => requestAnimationFrame(shrink), HOLD);
  };

  /** A cubic-bezier easing as a function, for building the shrink's keyframes. */
  const bezier = (p1x: number, p1y: number, p2x: number, p2y: number) => {
    const cx = 3 * p1x;
    const bx = 3 * (p2x - p1x) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * p1y;
    const by = 3 * (p2y - p1y) - cy;
    const ay = 1 - cy - by;
    const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
    const sy = (t: number) => ((ay * t + by) * t + cy) * t;
    const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
    return (x: number) => {
      let t = x;
      for (let i = 0; i < 8; i++) {
        const err = sx(t) - x;
        if (Math.abs(err) < 1e-6) return sy(t);
        const d = dx(t);
        if (Math.abs(d) < 1e-6) break;
        t -= err / d;
      }
      let lo = 0;
      let hi = 1;
      t = x;
      for (let j = 0; j < 40; j++) {
        const v = sx(t);
        if (Math.abs(v - x) < 1e-6) break;
        if (x > v) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
      return sy(t);
    };
  };

  /** The shutter shrinks into the phone; the logo rides it down and fades; the map comes up. */
  const shrink = () => {
    intro.classList.add("is-open");
    const ease = bezier(0.6, 0, 0.2, 1);
    const N = 44;
    const { k0, tx, ty } = shutterFrom;
    const lk = Math.log(k0);
    const shut: Keyframe[] = [];
    const inner: Keyframe[] = [];
    const map: Keyframe[] = [];
    const phone: Keyframe[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = ease(t);
      // Scale eases in log space so the shrink feels even at every size.
      const s = Math.exp(lk * (1 - p));
      shut.push({ offset: t, transform: `translate(${(tx * (1 - p)).toFixed(2)}px,${(ty * (1 - p)).toFixed(2)}px) scale(${s.toFixed(5)})` });
      inner.push({
        offset: t,
        transform: `translate(${(-tx * p).toFixed(2)}px,${(-ty * p).toFixed(2)}px) scale(${(s / k0).toFixed(5)})`,
        opacity: +(1 - smooth((2.1 - s) / 0.95)).toFixed(3),
      });
      map.push({ offset: t, opacity: +smooth((3.2 - s) / 1.9).toFixed(3) });
      phone.push({ offset: t, opacity: +Math.max(0.01, smooth((1.7 - s) / 0.62)).toFixed(3) });
    }
    const options: KeyframeAnimationOptions = { duration: SHRINK, easing: "linear", fill: "forwards" };
    const shrinking = animate(shutter, shut, options);
    animate(introInner, inner, options);
    animate(introMap, map, options);
    animate(rig, phone, options);
    shrinking.finished
      .then(() => {
        if (!alive) throw new Error("gone");
        rig.style.opacity = "1";
        return animate(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out", fill: "forwards" }).finished;
      })
      .then(() => {
        if (!alive) return;
        R.dataset.intro = "done";
        release();
        settle(900);
      })
      .catch(() => {});
  };

  const begin = () => {
    measure();
    setupShutter();
    ignite();
    loadRaf = requestAnimationFrame(loading);
  };
  begin();
  D.fonts?.ready.then(() => alive && !ready && fitHeroType());
  listen("load", () => ready && measure());
  return dispose;
}
