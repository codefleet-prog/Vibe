/* eslint-disable @next/next/no-img-element -- static export has no image optimiser. */
import type { LogoPart } from "./LogoDefs";
import { screenSrc } from "./Seat";

const PARTS: LogoPart[] = ["v", "i", "b", "e", "ring", "pin"];
const PURPLE = new Set<LogoPart>(["ring", "pin"]);

/** The lockup as a neon sign: each part is a blurred glow under a crisp tube. */
function Sign({ reflection = false }: { reflection?: boolean }) {
  return (
    <>
      {PARTS.map((part) => (
        <g
          key={part}
          className="neon-part"
          data-part={part}
          fill={PURPLE.has(part) ? "#9100ff" : "#fff"}
          // The pin flares out from its tip, like the app's loader.
          style={part === "pin" && !reflection ? { transformOrigin: "856px 171px" } : undefined}
        >
          <use className="neon-glow" href={`#logo-${part}`} filter="url(#neon-blur)" />
          <use className="neon-tube" href={`#logo-${part}`} />
        </g>
      ))}
    </>
  );
}

/**
 * The first-visit intro. The logo switches on part by part over a wet floor
 * (the app's "Neon, reflected" loader), the app's boot lines tick through,
 * then the black shutter shrinks into the hero phone's screen and the map is
 * what was behind it all along. Driven by motion.ts; hidden without motion.
 */
export default function Intro() {
  return (
    <div className="intro" id="intro" aria-hidden>
      <div className="intro-shutter" id="introShutter">
        <img className="intro-map" id="introMap" src={screenSrc("map-tonight", 880)} alt="" />
      </div>
      <div className="intro-inner" id="introInner">
        <svg className="intro-logo" viewBox="0 0 928 340" aria-hidden>
          <defs>
            <filter id="neon-blur" x="-40%" y="-80%" width="180%" height="260%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
            <linearGradient id="neon-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="neon-floor" maskUnits="userSpaceOnUse" x="0" y="212" width="928" height="128">
              <rect x="0" y="212" width="928" height="128" fill="url(#neon-fade)" />
            </mask>
          </defs>
          <g mask="url(#neon-floor)">
            <g transform="translate(0 420) scale(1 -1)">
              <Sign reflection />
            </g>
          </g>
          <Sign />
        </svg>
        <div className="intro-status" id="introStatus">
          <span className="is-on">Signing you in…</span>
          <span>Loading map…</span>
          <span>Finding venues nearby…</span>
        </div>
        <div className="intro-bar">
          <i id="introBar" />
        </div>
      </div>
    </div>
  );
}
