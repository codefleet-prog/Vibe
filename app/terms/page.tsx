import type { Metadata } from "next";
import Page from "../components/Page";
import { LegalDocumentView } from "../legal/LegalDocumentView";
import { termsDocument } from "../legal/termsContent";

const description =
  "Terms of Service governing the use of the VIBE mobile application and services operated by Horváth Dávid E.V.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title: "Terms of Service · VIBE", description, url: "/terms", siteName: "VIBE", type: "website" },
};

export default function TermsPage() {
  return (
    <Page label="Legal" title="Terms of Service">
      <LegalDocumentView document={termsDocument} />
    </Page>
  );
}
