// Facts the whole site shares. Change them here, not in the components.

export const SITE_URL = "https://vibevents.eu";

export const APP_STORE_URL =
  "https://apps.apple.com/hu/app/vibe-passport-to-nightlife/id6777436186";
export const APP_STORE_ID = "6777436186";

export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.davidh.vibe";

export const SUPPORT_EMAIL = "support@flintworks.hu";
// Artists claim their page by messaging VIBE, Instagram first, email second.
// Organisations are requested inside the app (Profile > Settings).
export const CLAIM_EMAIL = "info@vibevents.eu";
export const INSTAGRAM_HANDLE = "vibeventshu";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
/** Opens a DM thread with VIBE. Instagram can't prefill text, so the page offers a copy button. */
export const INSTAGRAM_DM_URL = `https://ig.me/m/${INSTAGRAM_HANDLE}`;

export const ARTIST_CLAIM_MESSAGE =
  "Hi VIBE! This is [your artist name]. I'd like to claim my artist page. The email on my VIBE account is [your email].";
export const ARTIST_CLAIM_MAILTO = `mailto:${CLAIM_EMAIL}?subject=${encodeURIComponent(
  "Artist claim: [your artist name]",
)}&body=${encodeURIComponent(`${ARTIST_CLAIM_MESSAGE}\n\nMy artist Instagram: @`)}`;

// Rounded down from the production catalogue (369 events, 956 artists and 22
// organisers on 2026-10-08), so they stay true as it grows. Re-check before
// raising them.
export const CATALOGUE = [
  { value: "350+", label: "events listed" },
  { value: "900+", label: "artists" },
  { value: "20+", label: "organisers" },
] as const;

// Budapest venues with upcoming events in the catalogue, busiest first.
export const VENUES = [
  "A38",
  "Akvárium",
  "Turbina",
  "Toldi Klub",
  "Arzenál",
  "Kassa Hajó",
  "Atno",
  "Off Kultur",
  "SpotX",
] as const;

export const TICKET_SOURCES = ["Cooltix", "OneTicket", "Resident Advisor"] as const;
