import type { ReactNode } from "react";
import {
  ARTIST_CLAIM_MAILTO,
  ARTIST_CLAIM_MESSAGE,
  CLAIM_EMAIL,
  INSTAGRAM_DM_URL,
  INSTAGRAM_HANDLE,
} from "../../site";
import AppStoreBadge from "../AppStoreBadge";
import CopyButton from "./CopyButton";
import { FloatPin } from "./Hero";
import Seat from "./Seat";

function InstagramGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7.5 8 5.5 8-5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A headline whose lines rise out of their own slots as it scrolls in. */
function Lines({ lines, delay = 0 }: { lines: string[]; delay?: number }) {
  return (
    <>
      {lines.map((line, index) => (
        <span key={line} className="line">
          <span data-reveal="line" data-delay={(delay + index * 0.04).toFixed(2)}>
            {line}
          </span>
        </span>
      ))}
    </>
  );
}

/** The message, with the parts to fill in marked in lime. */
function Message() {
  const parts = ARTIST_CLAIM_MESSAGE.split(/(\[[^\]]+\])/);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("[") ? (
          <span key={index} className="rounded-md bg-lime/12 px-[0.2em] py-px font-semibold whitespace-nowrap text-lime">
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/** A DM thread drawn in CSS: the message an artist sends to VIBE. */
function DmPreview() {
  return (
    <figure className="rounded-[1.5rem] border border-line bg-bg p-4 sm:p-5">
      <figcaption className="flex items-center gap-3 border-b border-line pb-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-raised text-ink ring-1 ring-line-strong">
          <InstagramGlyph className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          <span className="block font-semibold text-ink">@{INSTAGRAM_HANDLE}</span>
          <span className="mt-0.5 block text-sm text-mute">VIBE on Instagram</span>
        </span>
      </figcaption>
      <div className="flex justify-end pt-5">
        <p
          className="dm-bubble max-w-[25rem] rounded-[1.25rem] rounded-br-md bg-raised px-4 py-3.5 text-[0.9375rem] leading-relaxed text-ink ring-1 ring-line"
          data-reveal="send"
        >
          <Message />
        </p>
      </div>
      <p className="mt-2 text-right text-xs text-faint">Sent from your artist account</p>
    </figure>
  );
}

/** The Settings row an organiser taps in the app, drawn the way the app draws it. */
function SettingsPreview() {
  return (
    <figure className="rounded-[1.5rem] border border-line bg-bg p-4 sm:p-5">
      <figcaption className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line pb-4 text-sm leading-10 text-mute">
        <span>Profile</span>
        <Chevron className="h-3.5 w-3.5 text-faint" />
        <span>Settings</span>
        <Chevron className="h-3.5 w-3.5 text-faint" />
        <span className="font-semibold text-ink">Organizer</span>
      </figcaption>
      <div className="relative mt-5 rounded-[1.125rem] bg-raised ring-1 ring-line">
        <span aria-hidden className="claim-pulse pointer-events-none absolute -inset-px rounded-[1.125rem]" />
        <div className="flex items-center gap-4 px-4 py-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bg text-ink ring-1 ring-line">
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 20V6.5A1.5 1.5 0 0 1 5.5 5h7A1.5 1.5 0 0 1 14 6.5V20" strokeLinejoin="round" />
              <path d="M14 10h4.5a1.5 1.5 0 0 1 1.5 1.5V20M3 20h18" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7.5 9h3M7.5 12.5h3M7.5 16h3" strokeLinecap="round" />
            </svg>
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block font-semibold text-ink">Request an organization</span>
            <span className="mt-1 block text-sm text-mute">Run events on VIBE as an organizer</span>
          </span>
          <Chevron className="h-4 w-4 shrink-0 text-mute" />
        </div>
      </div>
      <p className="mt-3 text-xs text-faint">In the app. Name and one proof link are all it needs.</p>
    </figure>
  );
}

/** Numbered steps on hairlines. */
function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="claim-steps">
      {items.map((item, index) => (
        <li key={index}>
          <span className="claim-step-num display">0{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Kicker({ children, dot }: { children: ReactNode; dot: "lime" | "ink" }) {
  return (
    <p className="claim-kicker">
      <span aria-hidden className={dot === "lime" ? "bg-lime" : "bg-ink"} />
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
      <path d="m6.5 12.5 3.6 3.6 7.4-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** What claiming gets you, ticked off. */
function Perks({ items }: { items: string[] }) {
  return (
    <div className="claim-perks">
      <p className="kicker">What you get</p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span className="claim-check">
              <Check />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ARTIST_PERKS = [
  "Edit your bio, photos, genres and links",
  "See your followers, ratings and profile opens",
  "Your Budapest dates and releases in one place",
];

const ORGANISER_PERKS = [
  "Create and edit your events, lineups and set times",
  "Ticket links go straight to your own shop",
  "Followers, event views and ratings in one dashboard",
];

/**
 * One way in, as a card: the pitch and the action on the left, what it
 * looks like and the steps on the right. The card rises in as one piece.
 */
function ClaimCard({
  id,
  children,
  side,
}: {
  id: string;
  children: ReactNode;
  side: ReactNode;
}) {
  return (
    <article id={id} aria-labelledby={`${id}-title`} className="claim" data-reveal="up">
      <div className="claim-main">{children}</div>
      <div className="claim-side">{side}</div>
    </article>
  );
}

function Artists() {
  return (
    <ClaimCard
      id="artists"
      side={
        <>
          <div className="claim-preview">
            <DmPreview />
          </div>
          <Steps
            items={[
              "Make a free VIBE account in the app.",
              <>
                Message <span className="font-semibold text-ink">@{INSTAGRAM_HANDLE}</span> from your artist account
                with your artist name and the email you signed up with.
              </>,
              "We check it by hand and link the page to your account.",
            ]}
          />
        </>
      }
    >
      <Kicker dot="lime">Artists</Kicker>
      <h3 id="artists-title" className="claim-title display">
        Claim your artist page.
      </h3>
      <p className="claim-lead">
        Message us from your artist Instagram. It is the quickest way for us to see the page is really yours.
      </p>
      <Perks items={ARTIST_PERKS} />
      <div className="claim-actions">
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener" className="pill pill-lime">
          <InstagramGlyph className="h-[1.125rem] w-[1.125rem]" />
          Message @{INSTAGRAM_HANDLE}
        </a>
        <CopyButton text={ARTIST_CLAIM_MESSAGE} label="Copy message" className="h-11" />
      </div>
      <p className="claim-fallback">
        <MailGlyph className="mt-px h-[1.125rem] w-[1.125rem] shrink-0 text-mute" />
        <span>
          No Instagram?{" "}
          <a href={ARTIST_CLAIM_MAILTO} className="link font-semibold">
            Email {CLAIM_EMAIL}
          </a>{" "}
          with the same message and a link that shows you are the artist.
        </span>
      </p>
    </ClaimCard>
  );
}

function Organisers() {
  return (
    <ClaimCard
      id="organisers"
      side={
        <>
          <div className="claim-preview">
            <SettingsPreview />
          </div>
          <Steps
            items={[
              "Get the app and sign in.",
              <>
                Open <span className="font-semibold text-ink">Profile</span>, tap the settings gear and choose{" "}
                <span className="font-semibold text-ink">Request an organization</span>.
              </>,
              "Add its name and proof links: its Instagram, Facebook, Resident Advisor page or website.",
              "You get a notification when it is decided. Once approved, you run its page and events from your dashboard.",
            ]}
          />
        </>
      }
    >
      <Kicker dot="ink">Organisers</Kicker>
      <h3 id="organisers-title" className="claim-title display">
        Request your organisation.
      </h3>
      <p className="claim-lead">
        Organisations are requested right in the app. Tell us who you are, add links that show you run it, and we
        check it by hand.
      </p>
      <Perks items={ORGANISER_PERKS} />
      <div className="claim-actions">
        <AppStoreBadge />
      </div>
    </ClaimCard>
  );
}

/**
 * For artists and organisers. The intro is pinned while the phone sits beside
 * it showing an artist page; then the two ways in follow in plain flow (the
 * phone has left by then) as two cards: artists message VIBE on Instagram,
 * organisers request their organisation in the app.
 */
export default function Scene() {
  return (
    <>
      <div className="scene-run" id="sceneRun">
        <section className="scene" id="scene" aria-labelledby="scene-title">
          <div className="scene-copy">
            <p className="kicker" data-reveal="up">
              For artists &amp; organisers
            </p>
            <h2 className="display" id="scene-title">
              <Lines lines={["You are probably", "already listed."]} />
            </h2>
            <p className="lead" data-reveal="up" data-delay="0.06">
              VIBE builds its listings from public event pages, so your artist or organiser page may already exist.
              Claim it and it is yours to run. It is free, and every claim is checked by a person.
            </p>
            <div className="scene-actions" data-reveal="up" data-delay="0.1">
              <a className="pill pill-lime" href="#artists" data-go="artists">
                Claim your artist page
                <span className="pill-arrow down" aria-hidden />
              </a>
              <a className="pill pill-line" href="#organisers" data-go="organisers">
                Request your organisation
                <span className="pill-arrow down" aria-hidden />
              </a>
            </div>
          </div>
          <Seat name="scene" screen="artist-page" alt="An artist page in VIBE, the kind you can claim and run." />
          <a
            className="claim-badge"
            href="#artists"
            data-go="artists"
            aria-label="Claim your artist page, it is free"
            data-float
            data-speed="0.18"
            data-spin="0"
          >
            <svg viewBox="0 0 120 120" aria-hidden>
              <defs>
                <path id="claim-badge-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <g className="claim-badge-text">
                <text>
                  <textPath href="#claim-badge-path" textLength="289" lengthAdjust="spacing">
                    Claim it · it&apos;s free · claim it · it&apos;s free ·
                  </textPath>
                </text>
              </g>
              <g className="claim-badge-mark">
                <svg x="46" y="40" width="28" height="36" viewBox="836 53 95 121">
                  <use href="#logo-pin" />
                </svg>
              </g>
            </svg>
          </a>
          <FloatPin className="float-pin-c" speed={0.24} spin={9} style={{ right: "9vw", top: "14svh" }} />
        </section>
      </div>

      <section className="claims" aria-label="How to claim your page">
        <Artists />
        <Organisers />
      </section>
    </>
  );
}
