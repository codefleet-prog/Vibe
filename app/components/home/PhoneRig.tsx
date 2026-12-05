/* eslint-disable @next/next/no-img-element -- static export has no image optimiser. */
import { screenSrc } from "./Seat";

/** Sequence canvases match the frames gen-sequences.py writes. */
const SEQUENCES = ["map", "event", "wallet", "rate", "artist"];

/**
 * The one phone that travels the page. It is fixed to the viewport and the
 * engine (motion.ts) flies it between the seats the sections leave for it,
 * turning it in 3D on the way. Its screen holds every layer it can show:
 * still captures, and canvases the engine scrubs through frame sequences as
 * you scroll. Decorative: every seat carries its own alt text.
 */
export default function PhoneRig() {
  return (
    <div className="rig" id="rig" aria-hidden>
      <div className="rig-glow" />
      <div className="rig-edge" />
      <div className="rig-edge" />
      <div className="rig-edge" />
      <div className="rig-edge" />
      <div className="rig-side rig-side-l" />
      <div className="rig-side rig-side-r" />
      <div className="rig-face">
        <div className="rig-screen" id="rigScreen">
          <img className="rig-layer" data-layer="hero" src={screenSrc("map-tonight", 880)} alt="" />
          {SEQUENCES.map((name) => (
            <canvas key={name} className="rig-layer" data-layer={name} width={600} height={1304} />
          ))}
          <img className="rig-layer" data-layer="tickets" src={screenSrc("tickets-from", 880)} alt="" />
          <img className="rig-layer" data-layer="scene" src={screenSrc("artist-page", 880)} alt="" />
          <img className="rig-layer" data-layer="get" src={screenSrc("map-tonight", 880)} alt="" />
          {/* Pings over the hero map: you, the 3-venue cluster, Toldi Klub. */}
          <div className="rig-pings" id="rigPings">
            <i style={{ "--x": 0.498, "--y": 0.431, "--c": "#3d8bff", "--d": "0s" } as React.CSSProperties} />
            <i style={{ "--x": 0.546, "--y": 0.361, "--c": "#94ff00", "--d": "0.9s" } as React.CSSProperties} />
            <i style={{ "--x": 0.398, "--y": 0.27, "--c": "#94ff00", "--d": "1.8s" } as React.CSSProperties} />
          </div>
          <div className="rig-glare" />
        </div>
      </div>
    </div>
  );
}
