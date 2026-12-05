import type { LegalDocument } from './types';

export const privacyDocument: LegalDocument = {
  title: "VIBE — Privacy Policy",
  meta: [
    { key: "Effective date", value: "17 August 2026" },
    { key: "Last updated", value: "11 November 2026" },
    { key: "Language", value: "English (the only authoritative version of this Policy)" },
    { key: "Available", value: "In the App" },
  ],
  blocks: [
    { type: 'related', label: "Terms of Service", href: "/terms" },
    { type: "h2", text: "1. Who we are and how to reach us" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "This Policy is the information notice required by Articles 13 and 14 of Regulation (EU) 2016/679 (the \"**GDPR**\"). It explains how we process the personal data of natural persons who use the VIBE mobile application for iOS and Android (the \"**App**\"), the website at `vibevents.eu` and the related backend services at `api.vibevents.eu` (together, the \"**Service**\")." },
      ],
    },
    { type: "h3", text: "1.1 Controller" },
    {
      type: 'table',
      rows: [
        ["", ""],
        ["Controller", "Horváth Dávid E.V. (Hungarian sole trader / egyéni vállalkozó)"],
        ["Registered seat and postal address", "7631 Pécs, Kiss János utca 36., Hungary"],
        ["Tax number (adószám)", "90810918-1-22"],
        ["Sole-trader registration number (egyéni vállalkozói nyilvántartási szám)", "60152983"],
        ["Registry court (cégbíróság)", "Not applicable — sole trader"],
        ["Country of establishment", "Hungary"],
        ["Contact — support, privacy, data protection rights and incident reports", "support@flintworks.hu"],
        ["App Store / Google Play publisher display name", "DÁVID HORVÁTH"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "\"VIBE\", \"VIBE.\" and \"Flintworks\" / \"Flintworks Studio\" are **brand and product names only**. They are not registered legal entities. The controller is always Horváth Dávid E.V." },
      ],
    },
    { type: "h3", text: "1.2 Hosting provider" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "The backend, the database, uploaded files and our email (the mailbox at our domain and the account emails we send) are hosted on infrastructure provided by the following company, in its data centres in Hungary:" },
      ],
    },
    {
      type: 'table',
      rows: [
        ["", ""],
        ["Provider", "Rackhost Zrt."],
        ["Registered seat", "6722 Szeged, Tisza Lajos körút 41., Hungary"],
        ["Company registration number", "06-10-000489 (Szegedi Törvényszék Cégbírósága)"],
        ["Tax number", "25333572-2-06"],
        ["Contact", "info@rackhost.hu · +36 1 445 1200"],
        ["Privacy information", "https://www.rackhost.hu/privacy-policy"],
      ],
    },
    { type: "h3", text: "1.3 Data protection officer" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**We have not appointed a data protection officer (DPO).** We are a single-person sole trader; our core activity is not the large-scale regular and systematic monitoring of data subjects, and we do not process special categories of data on a large scale, so we consider that Article 37(1) GDPR does not require a DPO. All data protection questions go to **support@flintworks.hu**." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "2. Scope of this Policy" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**2.1** This Policy covers processing carried out by us as controller in connection with the App and the backend Service, including the tools for organiser and artist managers inside the App (6.15) and the operator admin panel used to run them." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**2.2** It does **not** cover:" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**Third-party ticket sellers.** When you follow a \"get tickets\" link, you leave the Service. What Cooltix, OneTicket, Resident Advisor or any other seller does with your data is governed by their own privacy policies and their contract with you. We are not the merchant of record and receive no purchase or payment data from them." },
        ],
        [
            { type: 'text', text: "**Venues, organisers and artists** you interact with in the physical world." },
        ],
        [
            { type: 'text', text: "**Apple, Google, Meta and your operating system** where they act as independent controllers for your device, your app store account, and your sign-in identity with them." },
        ],
        [
            { type: 'text', text: "**Other users** who read your public content." },
        ],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**2.3** The Service is intended only for people aged **18 or over** (Section 16)." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "3. Principles we apply" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We process personal data lawfully, fairly and transparently; only for the purposes described here (purpose limitation); only to the extent needed for those purposes (data minimisation); we correct or delete inaccurate data without delay (accuracy); we keep data no longer than needed (storage limitation); and we protect it with appropriate technical and organisational measures (integrity and confidentiality). We are accountable for demonstrating this." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "4. Short glossary" },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**Personal data** — any information relating to an identified or identifiable natural person." },
        ],
        [
            { type: 'text', text: "**Processing** — anything done with personal data: collection, storage, use, disclosure, erasure, and so on." },
        ],
        [
            { type: 'text', text: "**Controller** — the party that decides why and how personal data is processed. For the Service, that is us." },
        ],
        [
            { type: 'text', text: "**Processor** — a party that processes personal data on our instructions, for example our hosting or analytics provider." },
        ],
        [
            { type: 'text', text: "**Third country** — a country outside the European Economic Area (EEA)." },
        ],
        [
            { type: 'text', text: "**NAIH** — Nemzeti Adatvédelmi és Információszabadság Hatóság, the Hungarian supervisory authority." },
        ],
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "5. Where the data comes from" },
    {
      type: 'table',
      rows: [
        ["Source", "Examples"],
        ["Directly from you", "Registration details, profile fields, taste picks made during onboarding, reviews and ratings, tags and notes, imported ticket files, lineup screenshots, artist claims, organiser requests and the content managers publish, reports, support and rights-request emails"],
        ["From your device, with your permission", "Approximate or precise location, photos you pick, push notification token"],
        ["Generated by your use of the Service", "Saves, follows, RSVPs, attendance and verification records, a random device identifier and in-app usage events (6.13), product analytics events, session replay recordings, server logs"],
        ["From sign-in providers", "Apple, Google or Meta send us a signed token containing an identifier and, usually, an email address; a name is normally sent only on your first sign-in"],
        ["From third-party and public sources", "Event, venue, artist and ticket-offer catalog data. This is information about businesses and public figures and their events, not about you as a user, although a publicly performing artist may be a natural person"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We do not buy personal data, and we do not build advertising profiles or sell data." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "6. What we process, why, on what basis, and for how long" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Each block below is one processing purpose. Legal-basis references are to Article 6(1) GDPR." },
      ],
    },
    {
      type: 'callout',
      spans: [
          { type: 'text', text: "**A note on retention across this section.** Our systems apply very few automatic deletion timers. In practice most account-linked data lives until you delete your account in the App, until you ask us to delete it, or until you remove the item yourself — and we say so honestly rather than quoting periods we do not enforce. Concrete retention periods are still being set — see Section 10." },
      ],
    },
    { type: "h3", text: "6.1 Creating an account and signing you in" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** everyone who registers. **Purpose:** creating your account, authenticating you, keeping you signed in, and protecting the account." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["First name, last name, email address, account creation date", "Art. 6(1)(b) — performance of the contract (the Terms)", "Until you delete your account or ask us to delete it"],
        ["Password, stored only as a bcrypt hash — we never see or store your plain password", "Art. 6(1)(b)", "Same as above"],
        ["Sign-in provider (Apple / Google / Facebook) and the provider's user identifier for you", "Art. 6(1)(b)", "Same as above; deleted if you unlink or delete the account"],
        ["A session record for each device you are signed in on (session identifier, refresh tokens, the time the session was last used), and the access/refresh tokens held in your device's app storage", "Art. 6(1)(b), and Art. 6(1)(f) — our legitimate interest in session security", "Sessions do not expire on a timer. A session's records are deleted when you sign out on that device; resetting your password or deleting your account ends all of your sessions. Refresh tokens are rotated on each use; device tokens are cleared when you sign out"],
        ["Password reset: a single-use reset token, stored only as a hash, and the reset email sent to your address", "Art. 6(1)(b)", "The link expires after 1 hour; the token cannot be used again once used"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** You can register with an email address and a password, or use Sign in with Apple, Google Sign-In or Facebook Login. With a sign-in provider we verify the signed token the provider issues, then create or link your account. If the email address in that token already belongs to an existing account, we link the two rather than creating a duplicate. You stay signed in until you sign out: sessions have no time limit. Each request is checked against your session record, so signing out, resetting your password or deleting your account ends a session immediately. The refresh token that keeps you signed in is replaced each time it is used." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Providing this data is necessary to have an account. Without it the Service cannot be used in a signed-in state." },
      ],
    },
    { type: "h3", text: "6.2 Your profile and social visibility" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** signed-in users. **Purpose:** showing your profile, and letting other users see limited \"who's going\" information where you allow it." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Name, main city", "Art. 6(1)(b)", "Until changed or account deleted"],
        ["\"Show that I'm attending\" setting", "Art. 6(1)(a) — consent, expressed through the in-app setting", "Until you change it or delete the account"],
        ["Social-proof display derived from your name (initials shown next to events you are attending)", "Art. 6(1)(a), through the same setting; Art. 6(1)(f) for aggregate attendee counts that do not identify you", "While the setting is on and the event record exists"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** If you enable public attendance, other users can see that someone with your initials is attending an event. Turning the setting off stops this. Aggregate counts (\"42 going\") do not identify individual users." },
      ],
    },
    { type: "h3", text: "6.3 Maps, search and location" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who grant location permission. **Purpose:** showing the map and nearby events, radius search, setting your main city, and verifying that you were at a venue." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Device location (latitude/longitude) used to render the map and to sort or filter results near you", "Art. 6(1)(a) — consent given through the operating system permission prompt", "Used in the moment; not stored as a location history by us"],
        ["Latitude/longitude sent to the server to check whether you are inside the geofence of a venue for attendance verification", "Art. 6(1)(b) / Art. 6(1)(a)", "Evaluated on receipt; the raw coordinates are not persisted. Only the outcome is stored (see 6.5)"],
        ["City name derived from your location (reverse geocoding) and stored as your main city, and city-level signals used for \"typical crowd\" style aggregates", "Art. 6(1)(a) / Art. 6(1)(f)", "Until you change your main city or delete your account"],
        ["Map tile and style requests made by your device to our maps provider", "Art. 6(1)(f) — legitimate interest in providing a functioning map", "Handled by Mapbox under their own policy"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** Location is requested through your device's operating system, and you can withdraw it at any time in your device settings; the affected features then stop working or fall back to manual choices. We store **city-level strings**, not a trail of coordinates. Coordinates used for geofenced attendance verification are checked against the venue position and discarded — what remains is the fact that a check succeeded or failed." },
      ],
    },
    { type: "h3", text: "6.4 Ticket wallet" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who import tickets. **Purpose:** storing tickets you already hold so you can find them in the App, and grouping them by event." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["The ticket file you import (typically a PDF), stored on our server's file system in a per-user folder", "Art. 6(1)(b)", "Until you delete the ticket or your account"],
        ["The barcode/QR payload extracted from the ticket", "Art. 6(1)(b)", "Same as above"],
        ["Ticket metadata: event name, date, venue, seat/category, order or reference data present in the file, wallet grouping, transfer-related fields", "Art. 6(1)(b)", "Same as above"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** Ticket files are private to your account and are not shown to other users. A ticket in the wallet is a convenience copy: it is not issued, validated or guaranteed by us." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Staff access.** Our operator staff can access wallet records through the admin panel where this is necessary to provide support, to fix a technical problem, or where we are legally required to. See 6.10." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Note on the file contents.** A ticket PDF issued by a seller may itself contain personal data (your name, order number, sometimes an address). We do not extract more than we need for the wallet, but the original file is stored as you supplied it." },
      ],
    },
    { type: "h3", text: "6.5 Attendance and attendance verification" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who mark themselves as attending, or verify attendance. **Purpose:** keeping your going/attended list, unlocking the ability to rate what you attended, and reducing fake ratings." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["RSVP / \"I'm going\" records linked to your account and an event", "Art. 6(1)(b)", "Until you remove the RSVP or delete your account"],
        ["Attendance verification records: which method was used (ticket in wallet, or location check) and the result; a reference to the ticket used, where relevant", "Art. 6(1)(b), and Art. 6(1)(f) — legitimate interest in the integrity of ratings", "Retained with the attendance record"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Attendance records in the App are for the Service only. They have no evidentiary value towards venues, organisers or any third party." },
      ],
    },
    { type: "h3", text: "6.6 Ratings, reviews, tags and other content you post" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who post content. **Purpose:** publishing your content, and building the aggregate ratings and tag summaries shown on event, venue and artist pages." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Event and venue ratings, per-dimension venue scores (sound, crowd, lineup, door, bar wait, safety), performance ratings for artists", "Art. 6(1)(b)", "Until you delete the item or your account"],
        ["Review text and private notes", "Art. 6(1)(b)", "Same as above"],
        ["Vibe tags you submit for a venue", "Art. 6(1)(b)", "Same as above"],
        ["When you last changed a rating (you can change an event rating for 7 days after posting it)", "Art. 6(1)(b)", "With the rating"],
        ["Rating prompts you skipped, and how often, so we stop asking about the same event or venue", "Art. 6(1)(f) — legitimate interest in not nagging you", "Until you delete your account"],
        ["Aggregate figures computed from the above (averages, counts, most-used tags)", "Art. 6(1)(f) — legitimate interest in providing useful aggregated information", "Aggregates may survive deletion of the underlying item where they can no longer be linked to you"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Please do not post special-category data.** Reviews are not the place for information about anyone's health, sex life, sexual orientation, religion, politics, ethnicity or trade union membership — yours or anyone else's. We do not intend to process special categories of data and will remove such content when we become aware of it." },
      ],
    },
    { type: "h3", text: "6.7 Saves, follows and discovery" },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Saved events, followed artists, followed organisers and similar lists", "Art. 6(1)(b)", "Until you un-save/un-follow, or delete your account"],
        ["Genres and vibes you pick during onboarding, whether you have completed onboarding, your map search radius, and when you confirmed your main city", "Art. 6(1)(b)", "Until you change them or delete your account"],
        ["Use of these signals to order or highlight content for you inside the App, and to decide whether to send you a relevant prompt", "Art. 6(1)(f) — legitimate interest in a useful product", "Same as above"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Follower counts shown on artist pages are aggregate numbers, not lists of names." },
      ],
    },
    { type: "h3", text: "6.8 Push notifications" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who allow notifications. **Purpose:** sending service-related prompts." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Expo push token and platform (iOS/Android) for your device", "Art. 6(1)(a) — consent given through the notification permission; Art. 6(1)(f) for delivery and error handling", "Until you sign out, revoke the permission, or the token becomes invalid"],
        ["Records of notifications sent to you and their outcome", "Art. 6(1)(f) — legitimate interest in not sending duplicates and in diagnosing delivery failures", ""],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**What we actually send today:** (a) prompts to rate an event you attended or a venue's dimensions; (b) a reminder to verify your attendance at an event you saved or said you were going to, a few hours after it starts; (c) alerts when an artist you follow is booked for an upcoming published night, or an organiser you follow announces a night; (d) the outcome of a request you made — an organiser request or an artist claim approved or declined; and (e) for staff only, alerts about new requests. All of these are triggered by your own activity or follows. We do **not** currently send marketing or promotional push notifications." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Preferences.** The **followed artists** switch in Settings works: turning it off stops the alerts in (c), for both artists and organisers you follow. The **recommendations** and **low ticket alerts** switches are saved but do not yet control anything, because we do not send those notifications today; we will honour them before we do. Notifications can also be turned off entirely in your device settings." },
      ],
    },
    { type: "h3", text: "6.9 Community lineup submissions processed by AI" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who upload a lineup screenshot. **Purpose:** reading event and lineup information out of an image so it can be added to the catalog." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["The image file you upload, stored on our server", "Art. 6(1)(b) / Art. 6(1)(a)", "Retained with the submission record; no automatic deletion after extraction today, and not deleted automatically if you delete your account (see 10.5)"],
        ["The image contents sent to Google's Gemini vision model for text extraction", "Art. 6(1)(b) / Art. 6(1)(a)", "Processing at Google is governed by Google's terms for that API"],
        ["The structured draft extracted from the image, linked to your user account", "Art. 6(1)(b)", "Until the submission is deleted; kept, with the link to you removed, if you delete your account (see 10.6)"],
        ["Your account identifier, so we can attribute and moderate the submission", "Art. 6(1)(f) — legitimate interest in moderation and abuse prevention", "With the submission record"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** When you submit a lineup screenshot, the server reads the stored image and sends it to Google's Gemini API, which returns extracted text as structured data. **Any personal data visible in the image — names, faces, handles, anything in a screenshot of a social media post — is sent to Google as part of that image.** Please do not upload images containing other people's personal data that you have no basis to share, and do not upload screenshots of private messages. Extracted results may be inaccurate and may be reviewed, edited or rejected by us before anything is published." },
      ],
    },
    { type: "h3", text: "6.10 Operating the Service, support and administration" },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Access by our staff, through an admin panel, to user records including profile data, ratings and reviews, attendance and ticket wallet entries, where necessary to provide support, to moderate, or to fix problems", "Art. 6(1)(f) — legitimate interest in operating and supporting the Service; Art. 6(1)(b) where support is part of providing it", "Access is not permanent storage; any records created are kept as described elsewhere in this Section"],
        ["Correspondence you send to support@flintworks.hu, including your email address and whatever you write", "Art. 6(1)(b) and Art. 6(1)(f); Art. 6(1)(c) where the request is a statutory data protection request", ""],
        ["Administrator accounts (usernames and hashed passwords for our own staff, encrypted two-factor secrets, the IP address and a hashed browser fingerprint of each sign-in, used to alert on new sign-ins) and an audit log of staff actions", "Art. 6(1)(f) — legitimate interest in secured operations and accountability", "While the person needs access; the audit log is kept as a record of who changed what"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Staff access is limited to what an operational task requires. We are a very small team, and every person with admin access is bound to confidentiality." },
      ],
    },
    { type: "h3", text: "6.11 Product analytics and session replay (PostHog)" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users of production builds of the App. **Purpose:** understanding how the App is actually used, finding where it breaks or confuses people, and prioritising work." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["A distinct analytics identifier and product events (screens opened, actions taken, app version, platform)", "Art. 6(1)(f) — legitimate interest, as currently implemented.", "PostHog's retention for our project"],
        ["Person traits: your email address and your name, attached to the analytics profile when you sign in", "— see the honesty note below", "Until deleted from PostHog on request"],
        ["Session replay recordings of your interaction with the App, with all text inputs masked (images, such as event posters and photos, are not masked)", "", ""],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Where it goes.** We use **PostHog on its EU Cloud** (`eu.i.posthog.com`), so the analytics data is stored in the European Union. PostHog acts as our processor." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**When it is on.** Analytics is **disabled in development builds** and is **enabled by default in production builds** of the App where an analytics key is configured. Session replay is enabled together with analytics, with text-input masking turned on. When you sign out, we reset the analytics identity on your device." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Separately from PostHog, we keep our own usage statistics in our database — see 6.13. **Honest disclosure — no consent toggle today.** The App currently has **no in-app control to opt out of analytics or session replay**, and we do not ask for consent before starting them in production builds. We are disclosing this as our actual practice rather than describing a control that does not exist. We intend to add an in-app analytics setting." },
      ],
    },
    { type: "h3", text: "6.12 Security, abuse prevention and legal claims" },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Server and infrastructure logs generated when your device contacts our API, which may include IP address, timestamps and request metadata", "Art. 6(1)(f) — legitimate interest in security, availability and abuse prevention", "Short operational retention"],
        ["Records used to detect and act on manipulation of ratings, fake attendance, scraping or account abuse", "Art. 6(1)(f)", "As long as needed for the investigation and any consequence"],
        ["Records kept to establish, exercise or defend legal claims, and to demonstrate compliance", "Art. 6(1)(f), and Art. 6(1)(c) where a law requires the record", ""],
        ["Records of data protection requests and of any personal data breach", "Art. 6(1)(c) — legal obligation under Articles 5(2), 30 and 33 GDPR", ""],
      ],
    },
    { type: "h3", text: "6.13 Our own usage statistics" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** everyone who uses the App, signed in or not. **Purpose:** counting how often events, venues, artists and organisers are opened and where people came from, measuring active users and retention, and showing aggregate figures to us and, in aggregate form, to the organisers and artists concerned." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["A random device identifier created by the App and kept in its storage on your device, a session identifier, and your account identifier when you are signed in", "Art. 6(1)(f) — legitimate interest in understanding use of the Service", "Not set — no automatic deletion today (see 10.3)"],
        ["Usage events: app opened; event, venue, artist or organiser page opened and the screen or link you came from; search terms you type and how many results they returned; ticket links opened; shares sent; links to shared pages opened; push notifications sent and opened; directions opened; events added to your calendar; platform and app version", "Art. 6(1)(f)", "Same as above"],
        ["Openings of a shared page on our website, with the platform worked out from the browser's user agent (the user agent itself is not stored; known link-preview bots are skipped)", "Art. 6(1)(f)", "Same as above"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**How it works.** These events are sent to our own server, in batches, and stored in our database on our hosting provider's servers in Hungary. They are not sent to PostHog or anyone else. They are used to compute statistics; individual events are not shown to organisers or artists. **Search terms are stored as typed**, so please do not type personal data into the search box. The device identifier is not linked to your name, but when you are signed in your events are also linked to your account. If you delete your account, the link to your account is removed, but the events stay tied to the device identifier (10.6). Reinstalling the App creates a new device identifier." },
      ],
    },
    { type: "h3", text: "6.14 Artist claims" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who claim an artist page, or ask us to create one, from Settings. **Purpose:** checking that you are the artist, and linking your Account to the artist page." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["The artist page you claim, or the name, city and country of the page you ask us to create; the claim's status, including that you told us you sent proof; our decision, its reason and which staff member made it", "Art. 6(1)(b)", "Deleted with your account"],
        ["Your proof: a direct message from the artist's Instagram account to our Instagram account, or an email to info@vibevents.eu. We match it to your claim by name", "Art. 6(1)(b), and Art. 6(1)(f) — legitimate interest in preventing impersonation", "The message stays in our Instagram inbox or mailbox until we delete it; Instagram messages are also processed by Meta under its own terms"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Staff see your name and email address with the claim so they can match your message. If we approve, your Account becomes the artist page's manager (6.15) and the page shows a verified tick next to the artist's name. If several people claim the same page, approving one claim declines the others." },
      ],
    },
    { type: "h3", text: "6.15 Organiser and artist managers" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Who:** users who request or are given access to manage an organiser or artist page. **Purpose:** checking that you are entitled to act for the organiser or artist, giving you the management tools, and contacting you about that access." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["An organiser request: the organiser's name, city, country and description, the links you give us as proof, an optional profile image, and our decision and its reason", "Art. 6(1)(b)", "Deleted with your account; the organiser page itself stays in the catalog"],
        ["The link between your account and the organiser or artist pages you manage", "Art. 6(1)(b)", "Until access is removed or you delete your account"],
        ["Content you publish as a manager — events, line-ups, cover images, profile photos and texts — which is public", "Art. 6(1)(b)", "Stays in the catalog as content of the organiser or artist; not deleted with your account"],
        ["Emails we send you about your access (for example confirming that your account is linked to an artist page): recipient address, which page it concerns, which staff member sent it, and when", "Art. 6(1)(b), and Art. 6(1)(f) — keeping a record of what we sent", "Kept as a record of the email; the copy in our mailbox follows our mailbox retention"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If you sign in with Apple's private relay address, we may write to the address you used to contact us instead." },
      ],
    },
    { type: "h3", text: "6.16 Reports you send us" },
    {
      type: 'table',
      rows: [
        ["Data", "Legal basis", "Retention"],
        ["Reports of content, events or users made with the Report option in the App: your account identifier, what you reported, the reason, any text you add, your app version and platform, and how we handled it", "Art. 6(1)(f) — legitimate interest in moderation; Art. 6(1)(c) where a law requires us to act on illegal content", "Not set; if you delete your account the report stays with the link to you removed (10.6)"],
      ],
    },
    { type: "h3", text: "6.17 What we do not do" },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "We do **not** sell personal data." },
        ],
        [
            { type: 'text', text: "We do **not** run advertising networks in the App, and we do not use the advertising identifier (IDFA/AAID). App Tracking Transparency tracking is not requested, and advertiser-ID collection in the Facebook SDK is disabled." },
        ],
        [
            { type: 'text', text: "We do **not** bill end users, so we hold **no payment card data, no billing addresses and no invoices** for use of the Service. The accounting-retention rules that apply to invoices therefore do not apply to us here." },
        ],
        [
            { type: 'text', text: "We do **not** send marketing emails or marketing push notifications today." },
        ],
        [
            { type: 'text', text: "We do **not** knowingly process special categories of personal data." },
        ],
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "7. Device permissions" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "The App asks your operating system for the following. You can grant or withdraw each one in your device settings at any time; where you withdraw one, the related feature stops working." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Permission", "What it is used for"],
        ["Location (while in use)", "Map, nearby/radius search, reverse-geocoding your main city, geofenced attendance verification (6.3)"],
        ["Photo library", "Choosing images you upload: community lineup screenshots (6.9), event cover images and organiser or artist profile photos (6.15)"],
        ["Camera", "Declared for image capture; current flows use the photo library"],
        ["Notifications", "Delivering the transactional prompts described in 6.8"],
        ["Files / documents and share sheet", "Importing ticket files into the wallet (6.4)"],
        ["Calendar", "Adding an event to your calendar, only when you tap Add to calendar. The App does not read your calendar"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Microphone and motion.** No feature in the Service uses the microphone or motion sensors, the App's own code never requests those permissions, and we do not collect audio or motion data. On iOS the App contains a motion description only because Apple requires one from apps whose map and location components link motion APIs." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "8. Who receives your data" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We share personal data only with the parties below, and only for the purposes stated. Most of them act as our **processors** and handle the data on our instructions under a contract meeting Article 28 GDPR. Some act as **independent controllers** for their own part of the interaction — where they do, their own privacy policy governs." },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Recipient", "Role", "What they receive", "Where they process it"],
        ["Rackhost Zrt. (Hungary)", "Processor — hosting of the server, database, uploaded files and our email", "All server-side data: account records, tickets and uploaded files, ratings, attendance, usage statistics, logs, and the emails we send and receive", "Hungary / EU"],
        ["PostHog (EU Cloud)", "Processor — product analytics and session replay", "Analytics identifier, email and name, product events, session recordings (text inputs masked)", "EU (eu.i.posthog.com); vendor is US-headquartered"],
        ["Mapbox", "Processor / independent controller for its own service — map tiles and styles", "Map requests from your device, which reveal the area you are viewing, plus technical request data", "US and other locations"],
        ["Expo (Expo Push Service)", "Processor — push notification delivery", "Push token, notification content", "US"],
        ["Apple (APNs)", "Push delivery infrastructure", "Push token, notification payload", "US and global"],
        ["Google (FCM)", "Push delivery infrastructure", "Push token, notification payload", "US and global"],
        ["Apple (Sign in with Apple)", "Independent controller for the sign-in", "The sign-in event; Apple returns a signed token with an identifier and email to us", "US and global"],
        ["Google (Google Sign-In)", "Independent controller for the sign-in", "As above", "US and global"],
        ["Meta / Facebook (Facebook Login)", "Independent controller for the sign-in", "As above", "US and global"],
        ["Meta (Instagram)", "Independent controller for its messaging service", "A direct message you choose to send to our Instagram account to prove an artist claim (6.14)", "US and global"],
        ["Google (Gemini API)", "Processor — AI extraction of text from lineup screenshots", "The uploaded image and its contents (6.9)", "US and global"],
        ["Ticket sellers — Cooltix, OneTicket, Resident Advisor and others", "Not our processors. Outbound destinations only", "Nothing is sent by us. You leave the App and deal with them directly. A ticket PDF you import may contain data they put in it", "Per their own policies"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Also possible:** competent authorities, courts, or our professional advisers, where we are legally obliged to disclose data or need to establish or defend a legal claim. Where the Service is transferred to a successor of the business, data may be transferred with it; we would notify you in advance." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We do not share your personal data with venues, organisers or artists in an identifiable form. What they may see are aggregate figures." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "9. Transfers outside the EEA" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Some of the processing described above involves transfers of personal data to countries outside the European Economic Area, principally the United States.** We are not claiming otherwise. Specifically:" },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Transfer", "Trigger", "Intended safeguard"],
        ["Sign in with Apple / Google Sign-In / Facebook Login", "You choose a third-party sign-in", "The provider's own transfer framework — these providers act largely as independent controllers"],
        ["Mapbox", "Map usage", "Standard Contractual Clauses and/or the provider's certification"],
        ["Expo Push, Apple APNs, Google FCM", "Push notification delivery", "Standard Contractual Clauses and/or the provider's certification"],
        ["Instagram direct messages", "You choose to prove an artist claim through Instagram", "Meta acts as an independent controller under its own transfer framework"],
        ["Google Gemini API", "AI extraction from lineup screenshots", "Google Cloud/AI terms and their transfer framework"],
        ["PostHog EU Cloud", "Analytics", "Data is stored in the EU, but the vendor is US-headquartered, so support access or sub-processing from outside the EEA is possible"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Where a transfer to a third country occurs, it must rest on a valid Article 46 GDPR mechanism — an adequacy decision (including, where the recipient is certified, the EU-US Data Privacy Framework), or Standard Contractual Clauses with supplementary measures where needed." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "You may request information about the safeguards applying to a specific transfer by writing to support@flintworks.hu." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "10. How long we keep data" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.1 The honest general rule.** For account-linked data, the default is: **we keep it until you delete it in the App, until you delete your account, until you ask us to delete your account or that data, or until the purpose it was collected for ends** — whichever happens first. Deleting your account from Profile → Settings → Delete Account happens immediately and cannot be undone, and takes the data linked to it with it — subject to the carve-outs in 10.5 and 10.6. Beyond that, our systems apply very few automatic deletion timers." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.2 Specific points already fixed by how the Service works:**" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**Raw location coordinates** used for the map and for geofenced attendance checks are **not stored** as a location history. Only city-level strings and verification outcomes persist." },
        ],
        [
            { type: 'text', text: "**Passwords** are only ever held as a bcrypt hash. Deleting the account deletes the hash." },
        ],
        [
            { type: 'text', text: "**Refresh tokens** are rotated on each use, and are deleted on sign-out." },
        ],
        [
            { type: 'text', text: "**Push tokens** are removed when they become invalid or when you sign out." },
        ],
        [
            { type: 'text', text: "**Analytics identity** is reset on your device when you sign out; data already sent to PostHog is deleted on request or according to PostHog's project retention." },
        ],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.3 Still to be set.** Most of the following retention periods are **not yet finalised** and are being decided. Where a point has since been settled, the table says so:" },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Item", "Status"],
        ["Inactive accounts (deletion after a period of no sign-in)", "Not set — no automatic deletion today"],
        ["Ticket files and QR payloads after the event has passed", "Not set — kept until you delete the ticket, or delete your account in the App"],
        ["Ratings, reviews and other content after account deletion — delete or anonymise", "Decided — deleted with the account; unlinkable aggregates may remain (see 10.6)"],
        ["Community lineup screenshots after extraction", "Not set — no automatic purge today; anonymised rather than deleted if you delete your account (see 10.6)"],
        ["Server logs and notification delivery records", "Not set"],
        ["Our own usage statistics (6.13)", "Not set — no automatic deletion today"],
        ["Reports (6.16)", "Not set"],
        ["Analytics events and session replays in PostHog", "Vendor default; not explicitly set by us"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.4 Backups.** Data removed from the live system may persist in backups until those backups expire on their normal cycle. It is not used for anything else in the meantime." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.5 Files on disk.** Uploaded ticket files and screenshots are stored on the server's file system. Deleting a database record does not delete the underlying file automatically today. When you delete your account, the database records go immediately, but the files behind them are **not** deleted with them: they stay on our server until we remove them manually, and we do not currently run that cleanup on a fixed schedule. **[ENGINEERING — automate this.]**" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.6 What account deletion removes, and what survives.** Deleting your account deletes your user record, and with it the data attached to it — profile fields, sign-in provider links, sessions and refresh tokens, onboarding picks, imported tickets, RSVPs, saved events, followed artists and organisers, the ratings and reviews you wrote, your organiser requests and artist claims, and your access to organiser and artist pages. Some things do not disappear, and you should know about them before you delete:" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**Community lineup submissions are kept with the link to you removed.** If you submitted a lineup screenshot, the submission record and the extracted draft survive, with the reference to your account cleared, so the lineup data remains available for the event it belongs to." },
        ],
        [
            { type: 'text', text: "**Ticket transfer records are kept with the link to you removed.** If you transferred a ticket to another user, or received one from them, their ticket keeps the transfer record with the reference to your account cleared." },
        ],
        [
            { type: 'text', text: "**Usage statistics stay with the link to you removed.** The events described in 6.13 lose their link to your account but stay tied to the random device identifier on your phone. Deleting the App removes that identifier from your device." },
        ],
        [
            { type: 'text', text: "**Reports you made stay with the link to you removed**, so moderation decisions remain documented." },
        ],
        [
            { type: 'text', text: "**Catalog content stays.** Organiser and artist pages, and the content you published as their manager, remain in the catalog; your link to them is removed." },
        ],
        [
            { type: 'text', text: "**Aggregates stay.** Averages, counts and most-used tags already computed from your ratings remain, because in aggregated form they are no longer attributable to you." },
        ],
        [
            { type: 'text', text: "**Files on disk and backups lag.** See 10.4 and 10.5." },
        ],
        [
            { type: 'text', text: "**Data held outside our database is not reached by the in-app control.** Analytics events already sent to PostHog, records held by our email provider, server logs, and queued background jobs may still contain your identifiers until they age out or we remove them. Write to **support@flintworks.hu** if you want us to chase these down as well." },
        ],
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "11. Profiling and automated decision-making" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.1 No automated decisions with legal effect.** We do not make decisions about you that produce legal effects or similarly significantly affect you, based solely on automated processing, within the meaning of Article 22 GDPR. Nothing in the Service decides your access to money, employment, credit, or any legal entitlement." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.2 But there is automated processing that shapes what you see.** We do not claim otherwise:" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "Product analytics measures how you use the App at the level of an individual, identified profile (6.11), and our own usage statistics record what you open and search for (6.13)." },
        ],
        [
            { type: 'text', text: "Session replay records interaction sequences (6.11)." },
        ],
        [
            { type: 'text', text: "What you save, follow and RSVP to influences the ordering and highlighting of content in the App, and can trigger a prompt or notification (6.7, 6.8)." },
        ],
        [
            { type: 'text', text: "Aggregated signals from many users produce venue and crowd characterisations shown to everyone." },
        ],
        [
            { type: 'text', text: "An AI model automatically extracts information from images you upload (6.9)." },
        ],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.3** You can object to processing based on our legitimate interest, including the personalised ordering and the prompts, under Section 13." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "12. Security" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We use technical and organisational measures appropriate to the risk, and we describe them without overclaiming:" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "Passwords are stored only as **bcrypt hashes**, never in plain text or in a reversible form." },
        ],
        [
            { type: 'text', text: "Every request is checked against a server-side session record, so a session ends the moment you sign out, reset your password or delete your account. Refresh tokens **rotate on every use**." },
        ],
        [
            { type: 'text', text: "Traffic between the App and the production API is protected with **TLS**." },
        ],
        [
            { type: 'text', text: "Access to production systems and the admin panel is limited to people who need it for an operational task, using individual credentials, role-based permissions, mandatory two-factor authentication for staff, and alerts on new staff sign-ins. Server access uses keys only, behind a firewall." },
        ],
        [
            { type: 'text', text: "We select infrastructure providers on the basis of their reliability and their security commitments." },
        ],
        [
            { type: 'text', text: "We monitor for problems and act on vulnerabilities we become aware of." },
        ],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "No system is perfectly secure. We do not guarantee that the Service cannot be compromised, and we ask you to use a strong, unique password and to keep your device secure." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If you discover a security problem in the Service, please report it to **support@flintworks.hu**. We will not pursue good-faith security researchers who report responsibly and do not access or exfiltrate other users' data." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "13. Your rights" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Under Articles 15–22 GDPR you have the right to:" },
      ],
    },
    {
      type: 'table',
      rows: [
        ["Right", "What it means"],
        ["Information and access (Art. 15)", "Ask whether we process your data, what we process, and receive a copy"],
        ["Rectification (Art. 16)", "Have inaccurate data corrected and incomplete data completed"],
        ["Erasure (Art. 17)", "Have your data deleted where one of the grounds in Article 17 applies"],
        ["Restriction (Art. 18)", "Have processing limited while a dispute about accuracy or lawfulness is resolved"],
        ["Portability (Art. 20)", "Receive the data you provided in a structured, commonly used, machine-readable format, and have it transmitted to another controller where technically feasible"],
        ["Objection (Art. 21)", "Object at any time to processing based on our legitimate interest, on grounds relating to your particular situation. We stop unless we can show compelling legitimate grounds that override your interests, or the processing is needed for legal claims"],
        ["Withdraw consent (Art. 7(3))", "Where processing rests on consent, withdraw it at any time. This does not affect the lawfulness of processing before withdrawal"],
        ["Complain (Art. 77) and seek a judicial remedy (Arts. 78–79)", "See Section 14"],
      ],
    },
    { type: "h3", text: "13.1 How to exercise them — the current process" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Send an email to support@flintworks.hu from the email address registered to your account.**" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**We must be honest about the current state of the product:**" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**You can delete your account yourself in the App**, from Profile → Settings → Delete Account. It takes one confirmation and works the same whether you created the account with an email address or through Apple, Google or Facebook. The deletion is immediate — there is no grace period and no way to undo it in the App. Read 10.6 first: some data survives with the link to you removed, and some data held outside our database is not reached this way. You can still ask us to delete your account by email if you prefer." },
        ],
        [
            { type: 'text', text: "**There is no in-app data export today.** A portability copy is produced manually on an emailed request." },
        ],
        [
            { type: 'text', text: "Other things you *can* do yourself in the App, besides deleting the account itself: edit profile fields, turn public attendance on or off, turn off alerts about artists and organisers you follow, change an event rating within 7 days, delete a ticket from your wallet, un-save and un-follow, and sign out." },
        ],
        [
            { type: 'text', text: "Notification permission and location permission can be withdrawn in your device settings, which does take effect immediately." },
        ],
      ],
    },
    { type: "h3", text: "13.2 Deadlines" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We aim to respond within **15 days** of receiving your request. Where a request is complex or you have made several, we may need longer, and in any case we will respond within **30 days**, telling you at that point if a further extension is needed under Article 12(3) GDPR and why." },
      ],
    },
    { type: "h3", text: "13.3 Identity checks" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We may ask you for information reasonably needed to confirm your identity before acting on a request — normally that the request comes from the email address on the account. We will **not** ask you for identity documents, your mother's name, or any other data we do not already hold, unless we have a genuine and documented doubt about who is asking." },
      ],
    },
    { type: "h3", text: "13.4 Limits" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Erasure may be refused or partially refused where we must keep data to comply with a legal obligation, or to establish, exercise or defend a legal claim. Where content has already been aggregated into statistics that can no longer be linked to you, those statistics may remain. We will tell you if we rely on any of these grounds, and why." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "14. Complaints" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.1 To us first, if you are willing.** Write to **support@flintworks.hu**, or by post to Horváth Dávid E.V., 7631 Pécs, Kiss János utca 36., Hungary. Tell us what happened, when, and what you would like us to do. We will investigate and give you a reasoned written answer within 30 days; if the investigation genuinely needs longer, we will tell you and answer within three months at the latest. Your complaint data is used only to handle the complaint." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.2 To the supervisory authority.** You can lodge a complaint with the Hungarian supervisory authority at any time, whether or not you contacted us first:" },
      ],
    },
    {
      type: 'table',
      rows: [
        ["", ""],
        ["Authority", "Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)"],
        ["Address", "1055 Budapest, Falk Miksa utca 9-11., Hungary"],
        ["Postal", "1363 Budapest, Pf. 9."],
        ["Email", "ugyfelszolgalat@naih.hu"],
        ["Phone", "+36 (1) 391 1400"],
        ["Web", "https://www.naih.hu"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If you live or work in another EEA country, or the alleged infringement happened there, you may complain to that country's supervisory authority instead." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.3 To the courts.** You may also bring a claim before the courts. In Hungary, a data protection action may be brought before the regional court (*törvényszék*) with jurisdiction over our seat or over your place of residence, at your choice." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "15. Personal data breaches" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If a personal data breach occurs, we record it, begin investigating without delay, and involve our hosting and other providers where their systems are affected. We document what happened and when, what data and how many people were affected, the likely consequences, and the measures taken." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Where the breach is likely to result in a risk to the rights and freedoms of natural persons, we notify NAIH within 72 hours of becoming aware of it**, in line with Article 33 GDPR. Where the breach is likely to result in a **high** risk to you, we will also inform you directly without undue delay, in line with Article 34." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If you become aware of a breach or a security weakness affecting the Service, please tell us immediately at **support@flintworks.hu**." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "16. Children" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "The Service is for **adults aged 18 and over**, because it concerns nightlife venues and events that are generally restricted to adults. We do not knowingly collect personal data from anyone under 18. There is currently no age-verification step beyond the confirmation you give when you accept the Terms." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "If you believe a person under 18 has created an account, contact **support@flintworks.hu** and we will investigate and delete the account and its data where the report is confirmed." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "17. Changes to this Policy" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "We may update this Policy — for example when we add a feature, change a provider, or when the law changes. The current version is always published in the App and made available in the App, with the \"Effective date\" and \"Last updated\" fields at the top showing when it last changed." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Where a change is material — a new purpose, a new category of recipient, a new transfer, or a change of legal basis — we will give notice in advance in the App or by email to the address on your account, normally at least 15 days before it takes effect, and, where the change requires your consent, we will ask for it." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "18. Contact" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Horváth Dávid E.V.** 7631 Pécs, Kiss János utca 36., Hungary Support, privacy, data protection rights and incidents: **support@flintworks.hu**" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "Terms of Service: " },
          { type: 'link', text: "Terms of Service", href: "/terms" },
          { type: 'text', text: " This Privacy Policy: available in the App" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "*VIBE and Flintworks are brand names of Horváth Dávid E.V. No data protection officer has been appointed — see Section 1.3.*" },
      ],
    },
    { type: 'rule' },
    { type: 'rule' },
  ],
};
