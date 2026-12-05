import type { Metadata } from "next";
import Page from "../components/Page";
import { LegalDocumentView } from "../legal/LegalDocumentView";
import { privacyDocument } from "../legal/privacyContent";

const description =
  "Privacy Policy and GDPR notice for the VIBE mobile application and services operated by Horváth Dávid E.V.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy Policy · VIBE", description, url: "/privacy", siteName: "VIBE", type: "website" },
};

export default function PrivacyPage() {
  return (
    <Page label="Data protection" title="Privacy Policy">
      <LegalDocumentView document={privacyDocument} />
    </Page>
  );
}
