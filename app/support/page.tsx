import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Page from "../components/Page";
import { SUPPORT_EMAIL } from "../site";

const description =
  "Get help with the VIBE app: contact support, manage or delete your account, and find our privacy and terms documents.";

export const metadata: Metadata = {
  title: "Support",
  description,
  alternates: { canonical: "/support" },
  openGraph: { title: "Support · VIBE", description, url: "/support", siteName: "VIBE", type: "website" },
};

const helpTopics = [
  "Problems signing in or with your account",
  "Incorrect event, venue, or artist information",
  "Tickets missing from or not importing into your wallet",
  "Reporting content that shouldn't be on VIBE",
  "Privacy requests and data protection questions",
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-5 border-b border-line py-10 sm:grid-cols-[13rem_1fr] sm:py-12">
      <h2 className="display text-balance text-[2.125rem]">{title}</h2>
      <div className="space-y-4 leading-relaxed">{children}</div>
    </section>
  );
}

export default function SupportPage() {
  return (
    <Page label="Help & contact" title="Support">
      <Section title="Contact us">
        <p>The fastest way to reach us is email. We read every message.</p>
        <p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link text-xl font-semibold">
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p>We aim to reply within 2 business days.</p>
        <p>Reports of content that shouldn&apos;t be on VIBE are reviewed and actioned within 24 hours.</p>
      </Section>

      <Section title="What we can help with">
        <ul className="border-t border-line">
          {helpTopics.map((topic) => (
            <li key={topic} className="border-b border-line py-3.5 leading-snug text-ink">
              {topic}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Deleting your account">
        <p>You can delete your VIBE account and all associated data at any time, directly in the app:</p>
        <p className="border-l-2 border-lime bg-surface px-5 py-4 font-semibold text-ink">
          Profile → Settings → Delete Account
        </p>
        <p>
          Deletion is immediate and permanent. If you can&apos;t access the app, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link">
            {SUPPORT_EMAIL}
          </a>{" "}
          from the address on your account and we&apos;ll process the deletion for you.
        </p>
      </Section>

      <Section title="Legal">
        <ul className="border-t border-line">
          {[
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/terms", label: "Terms of Service" },
          ].map((doc) => (
            <li key={doc.href} className="border-b border-line">
              <Link
                href={doc.href}
                className="group flex items-center justify-between py-3.5 font-semibold text-ink transition-colors hover:text-lime"
              >
                {doc.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Who operates VIBE">
        <p className="text-ink">VIBE is operated by Horváth Dávid E.V., a Hungarian sole trader.</p>
        <p>7631 Pécs, Kiss János utca 36., Hungary</p>
        <p>
          Contact:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="link">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </Section>
    </Page>
  );
}
