"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../site";
import AppStoreBadge from "./AppStoreBadge";
import { Wordmark } from "./Wordmark";

// Plain <a> links on purpose, here and in the footer: the homepage sets up
// its motion before the page paints, which only happens on a full page load.
// `go` names the homepage target its scroll engine glides to; on any other
// page the link just navigates.
const LINKS = [
  { href: "/#app", go: "map", label: "The app" },
  { href: "/#scene", go: "scene", label: "For artists & organisers" },
  { href: "/support/", label: "Support" },
];

const PARTS = [
  { href: "/#map", go: "map", label: "Find the night" },
  { href: "/#lineup", go: "lineup", label: "Know the running order" },
  { href: "/#wallet", go: "wallet", label: "Walk straight in" },
  { href: "/#ratings", go: "ratings", label: "Rate the night" },
];

const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [moving, setMoving] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  // Android goes to Google Play; everything else keeps the App Store link.
  // The server snapshot is false, so server and first client render match.
  const isAndroid = useSyncExternalStore(
    () => () => {},
    () => /android/i.test(navigator.userAgent),
    () => false,
  );
  const storeUrl = isAndroid ? GOOGLE_PLAY_URL : APP_STORE_URL;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: the page underneath stays put, Escape closes it,
  // and focus moves into it once the shutter is down.
  useEffect(() => {
    const root = document.documentElement;
    if (!open) return;
    root.dataset.menuOpen = "";
    const hold = (event: Event) => event.preventDefault();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("wheel", hold, { passive: false });
    window.addEventListener("touchmove", hold, { passive: false });
    window.addEventListener("keydown", onKey);
    const focus = window.setTimeout(() => panel.current?.querySelector("a")?.focus({ preventScroll: true }), 650);
    return () => {
      window.removeEventListener("wheel", hold);
      window.removeEventListener("touchmove", hold);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focus);
      delete root.dataset.menuOpen;
    };
  }, [open]);

  const toggle = (next: boolean) => {
    setOpen(next);
    setMoving(true);
    window.setTimeout(() => setMoving(false), 800);
  };

  return (
    <>
      <header className="site-header" data-solid={solid || undefined}>
        <a className="site-logo" href="/" data-go="top" aria-label="VIBE home" onClick={() => open && toggle(false)}>
          <Wordmark className="h-[26px]" />
        </a>

        <nav className="site-nav" aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} data-go={link.go}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header-end">
          <a className="pill pill-lime" href={storeUrl} target="_blank" rel="noopener">
            Get the app
          </a>
          <button
            ref={button}
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Menu"}
            onClick={() => toggle(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      <div ref={panel} className="menu-panel" id="menu" aria-label="Menu" inert={!open} data-moving={moving || undefined}>
        <nav className="menu-main" aria-label="Main">
          {LINKS.map((link, index) => (
            <a key={link.href} href={link.href} data-go={link.go} onClick={() => toggle(false)}>
              <span className="menu-num menu-in" style={order(index)}>
                0{index + 1}
              </span>
              <span className="menu-title">
                <span style={order(index)}>{link.label}</span>
              </span>
              <i className="menu-arrow menu-in" style={order(index)} />
            </a>
          ))}
        </nav>
        <nav className="menu-parts" aria-label="The app, in four parts">
          {PARTS.map((part, index) => (
            <a
              key={part.href}
              className="menu-in"
              href={part.href}
              data-go={part.go}
              onClick={() => toggle(false)}
              style={order(index + 3)}
            >
              <b>0{index + 1}</b>
              <span>{part.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu-foot menu-in" style={order(7)}>
          <AppStoreBadge />
        </div>
      </div>
    </>
  );
}
