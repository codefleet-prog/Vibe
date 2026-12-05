import type { Metadata } from "next";
import AppStoreBadge from "../components/AppStoreBadge";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../site";

// The QR stickers point here (vibevents.eu/get, plus a ?s=<tag> per design so
// nginx logs can tell them apart). The site is a static export and CI never
// touches nginx, so the store redirect runs in the page: this script sits at
// the top of the static HTML and fires while it is still being parsed, before
// any of the site's JS or fonts load. Phones go straight to their store;
// desktops (and anything unrecognised) stay on the page with both badges.
//
// iPadOS reports a desktop Mac user agent, so a Mac with a touch screen counts
// as an iPad. location.replace keeps /get out of history, so Back from the
// store does not bounce the visitor straight back into it.
const redirect = `(function(){try{var u=navigator.userAgent||"",d="";if(/android/i.test(u))d=${JSON.stringify(
  GOOGLE_PLAY_URL,
)};else if(/iPhone|iPad|iPod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))d=${JSON.stringify(
  APP_STORE_URL,
)};if(d)location.replace(d)}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Get the app",
  description: "Download VIBE for iPhone or Android.",
  alternates: { canonical: "/get" },
  robots: { index: false, follow: true },
};

export default function GetPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <Nav />
      <main className="shell flex flex-1 flex-col justify-center pb-24 pt-40">
        <p className="label">Get the app</p>
        <h1 className="display mt-6 text-[clamp(3.5rem,16vw,10rem)]">Find the rave.</h1>
        <p className="mt-7 max-w-md text-lg">
          VIBE is on the App Store and Google Play. On a phone this page opens the right store by itself.
        </p>
        <AppStoreBadge className="mt-9" />
        {/* A plain link: the homepage sets up its motion on a full page load. */}
        <a href="/" className="link mt-9 self-start">
          What is VIBE?
        </a>
      </main>
      <Footer />
    </>
  );
}
