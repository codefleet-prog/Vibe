/* eslint-disable @next/next/no-img-element -- The store badges are used as supplied, unmodified. */

import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../site";

/** Apple's and Google's official badges, each linked to its listing. */
export default function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-4 ${className}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener"
        className="inline-block rounded-[9px] transition-opacity hover:opacity-85"
      >
        <img
          src="/assets/brand/app-store-badge.svg"
          alt="Download on the App Store"
          width={156}
          height={52}
          className="h-[52px] w-auto"
        />
      </a>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener"
        className="inline-block rounded-[9px] transition-opacity hover:opacity-85"
      >
        <img
          src="/assets/brand/google-play-badge.png"
          alt="Get it on Google Play"
          width={564}
          height={168}
          className="h-[52px] w-auto"
        />
      </a>
    </div>
  );
}
