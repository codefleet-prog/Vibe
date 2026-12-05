import type { LegalDocument } from './types';

export const termsDocument: LegalDocument = {
  title: "VIBE — Terms of Service",
  meta: [
    { key: "Effective date", value: "17 August 2026" },
    { key: "Last updated", value: "11 November 2026" },
    { key: "Language", value: "English (the only authoritative version of these Terms)" },
    { key: "Available", value: "In the App" },
  ],
  blocks: [
    { type: 'related', label: "Privacy Policy", href: "/privacy" },
    { type: "h2", text: "1. Scope and acceptance" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.1** These Terms of Service (the \"**Terms**\") govern your use of the VIBE mobile application for iOS and Android (the \"**App**\"), the website at `vibevents.eu`, the related backend services and application programming interfaces operated at `api.vibevents.eu`, and any content, features or functionality made available through them (together, the \"**Service**\")." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.2** The Service is operated by Horváth Dávid E.V. (\"**we**\", \"**us**\", \"**the Operator**\"). Details are in Section 3." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.3** By creating an account, signing in, or otherwise using the Service, you accept these Terms and the " },
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: ", available in the App. If you do not accept them, you must not use the Service and should uninstall the App." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.4** Acceptance is given electronically, by tapping the sign-up or sign-in control on the account screens where these Terms and the Privacy Policy are referenced, and by continuing to use the Service. No signature is required." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.5** These Terms form the entire agreement between you and the Operator concerning the Service, and replace any earlier version of the Terms. They do not create any agreement between you and a venue, event organiser, artist, ticket seller or app store." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**1.6** Where you use the Service as a consumer, mandatory Hungarian and EU consumer protection rules apply regardless of anything in these Terms, and nothing here limits those rights." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "2. Summary of the key points (non-binding)" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "This summary is provided for convenience only. The numbered sections below are what actually applies." },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "VIBE is a **discovery app** for Budapest nightlife and electronic music events. It is free to use." },
        ],
        [
            { type: 'text', text: "**We do not sell tickets.** \"Get tickets\" links take you to third-party sellers. Any purchase is a contract between you and that seller." },
        ],
        [
            { type: 'text', text: "The **ticket wallet** stores tickets that you import yourself. It is a convenience feature, not proof of a valid ticket." },
        ],
        [
            { type: 'text', text: "**Event, venue and artist information may be incomplete or out of date**, and some of it comes from third-party sources." },
        ],
        [
            { type: 'text', text: "You must be **18 or older**." },
        ],
        [
            { type: 'text', text: "Content you post (ratings, reviews, tags, screenshots) stays yours, but you give us a licence to display it, and we may remove it." },
        ],
        [
            { type: 'text', text: "You can **delete your Account in the App** at any time, from Profile → Settings → Delete Account. Deletion is immediate and permanent, subject to the exceptions in Section 17.3. Data export and other data requests are handled by email — see Section 17." },
        ],
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "3. The Operator (contracting party)" },
    {
      type: 'table',
      rows: [
        ["", ""],
        ["Legal name", "Horváth Dávid E.V. (Hungarian sole trader / egyéni vállalkozó)"],
        ["Registered seat and postal address", "7631 Pécs, Kiss János utca 36., Hungary"],
        ["Tax number (adószám)", "90810918-1-22"],
        ["Sole-trader registration number (egyéni vállalkozói nyilvántartási szám)", "60152983"],
        ["Registry court (cégbíróság)", "Not applicable — sole trader, no company registry entry"],
        ["Country of establishment", "Hungary"],
        ["Support, privacy and data protection contact", "support@flintworks.hu"],
        ["App Store / Google Play publisher name", "DÁVID HORVÁTH"],
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**3.1 Brands.** \"VIBE\", \"VIBE.\", \"Flintworks\" and \"Flintworks Studio\" are brand and product names used by the Operator. They are **not** registered legal entity names. The contracting party is always Horváth Dávid E.V." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**3.2 Hosting.** The backend services and our email are hosted on infrastructure provided by **Rackhost Zrt.**, 6722 Szeged, Tisza Lajos körút 41., Hungary (company registration number 06-10-000489, tax number 25333572-2-06, info@rackhost.hu). A complete list of service providers and processors that handle personal data is set out in " },
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: ", not in these Terms." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**3.3 Formal notices.** Formal notices to the Operator may be sent by email to support@flintworks.hu or by post to the seat address above." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "4. Definitions" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "For these Terms:" },
      ],
    },
    {
      type: 'list',
      ordered: false,
      items: [
        [
            { type: 'text', text: "**\"Account\"** — the personal user account you create in the App." },
        ],
        [
            { type: 'text', text: "**\"Catalog\"** — the event, venue, artist, lineup, genre and ticket-offer information shown in the Service, including data obtained from or about third parties." },
        ],
        [
            { type: 'text', text: "**\"User Content\"** — anything you submit, upload or generate through the Service, including ratings, review text and notes, vibe tags, RSVPs and attendance records, follows and saves, imported ticket files, community lineup screenshots, artist claims, reports, and anything you publish as a Manager (events, line-ups, cover images, profile photos and texts)." },
        ],
        [
            { type: 'text', text: "**\"Manager\"** — a user whose Account we have allowed to manage the page of an organiser or an artist in the Service." },
        ],
        [
            { type: 'text', text: "**\"Ticket Seller\"** — any third-party platform that sells or distributes tickets for an event, for example Cooltix, OneTicket or Resident Advisor." },
        ],
        [
            { type: 'text', text: "**\"App Store\"** — Apple's App Store or Google Play, through which the App is distributed." },
        ],
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "5. Eligibility" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**5.1 Minimum age.** The Service is intended for adults. You must be **at least 18 years old** to create an Account or use the Service. By using the Service you confirm that you meet this requirement." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**5.2 Why.** VIBE relates to nightlife venues and events that are generally restricted to adults. We do not knowingly permit minors to use the Service, and we may suspend or delete an Account if we have reason to believe the holder is under 18." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**5.3 Capacity.** You confirm that you have the legal capacity to enter into these Terms and that you are not barred from using the Service under applicable law." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**5.4 Personal use.** Accounts are personal. You may not share your Account with others, transfer it, or use the Service on behalf of another person without our written agreement." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "6. Accounts and sign-in" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**6.1 Creating an Account.** You can create an Account with an email address and password, or by using **Sign in with Apple**, **Google Sign-In** or **Facebook Login**. When you use one of these providers, we receive limited profile information (such as your email address and, on first sign-in, your name) in order to create or link your Account." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**6.2 Sessions.** After sign-in the App holds session tokens on your device so that you stay logged in. Sessions do not expire on a timer: you stay signed in on a device until you sign out there. Signing out ends that session and clears its tokens from the device; resetting your password or deleting your Account ends all of your sessions." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**6.3 Accuracy.** You must provide accurate information and keep it up to date. You can correct your profile data using the editing controls available in the App; where a field is not editable in the App, write to support@flintworks.hu." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**6.4 Security.** You are responsible for keeping your password and your third-party sign-in credentials confidential, and for activity that takes place through your Account. Tell us at support@flintworks.hu without undue delay if you suspect unauthorised access." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**6.5 One person, one Account.** Please do not create multiple Accounts to circumvent moderation decisions, to inflate ratings or attendance counts, or otherwise to manipulate the Service." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "7. Licence to use the App" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**7.1** Subject to your compliance with these Terms, the Operator grants you a limited, personal, non-exclusive, non-transferable, non-sublicensable and revocable licence to install and use the App on devices that you own or control, and to use the Service for your own personal, non-commercial purposes." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**7.2** The App is **licensed, not sold**, to you. No ownership rights in the App, the Service, or their software transfer to you." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**7.3** You may not, and may not permit anyone else to:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) copy, modify, translate, adapt or create derivative works of the App or the Service, except as permitted by mandatory law; (b) reverse engineer, decompile or disassemble the App, or attempt to derive its source code, except to the extent that applicable law expressly permits this despite this restriction; (c) rent, lease, lend, sell, sublicense or otherwise make the App or the Service available to third parties; (d) remove, obscure or alter any proprietary notice or branding; (e) use bots, scrapers, crawlers or other automated means to access, extract or copy the Catalog or any other part of the Service, or to build a competing or derivative database or product; (f) circumvent rate limits, authentication, or any technical measure protecting the Service; access the backend API other than through the App as intended; or place unreasonable load on our infrastructure; (g) use the Service for commercial resale, systematic redistribution, or commercial data mining." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**7.4 Organiser and artist Managers.** You can ask in the App to manage an organiser's page, or claim an artist's page by proving it is you (for example with a message from the artist's Instagram account). Whether we grant, keep or remove that access is at our discretion. If you are a Manager:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) you confirm that you are entitled to act for the organiser or artist, and that the proof you give us is genuine; (b) you are responsible for the accuracy of what you publish — events, dates, times, venues, line-ups, prices and ticket links — and for correcting or cancelling it promptly when it changes; (c) you confirm you hold the rights needed for the images and texts you upload, including for the people, artwork and logos shown in them, and Section 11 applies to them; (d) access is personal to your Account; tell us at support@flintworks.hu when you are no longer entitled to it or someone else should take over; (e) we may edit, hide or remove what you publish, and limit or remove your access, for example where your entitlement ends, where several people claim the same page, or where you breach these Terms; and (f) what you publish stays in the catalog as content of the organiser or artist after your access ends or your Account is deleted." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**7.5 Additional tools.** Manager tools are free today. We may offer further roles or paid tools for venues, organisers or artists; those may be subject to separate additional terms, and Section 15.3 applies to any payment." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "8. What the Service is — and what it is not" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**8.1 Discovery service.** VIBE is an information and discovery service. It helps you find events, venues and artists, save and follow them, indicate that you are attending, rate and review what you experienced, and keep imported tickets in one place." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**8.2 Catalog information is indicative.** Catalog information — including line-ups, set times, opening hours, entry prices, last entry, capacity, ticket availability and ticket prices — is provided for information only. It may be incomplete, outdated or inaccurate, and part of it is compiled from third-party sources, public listings or user submissions. **Always check the official source (the venue, the organiser or the Ticket Seller) before you travel, pay or rely on it.**" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**8.3 No endorsement.** Listing a venue, event, artist or organiser in the Catalog is not an endorsement of them, and does not mean we have any relationship with them or have verified them." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**8.4 We are not the organiser.** We do not organise, host, run, staff or control any event or venue. Entry decisions, door policies, safety, cancellations, reschedules and the quality of an event are entirely the responsibility of the relevant venue or organiser." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**8.5 Corrections.** If you find incorrect Catalog information, please report it to support@flintworks.hu. We aim to correct clear errors but do not guarantee any correction timeframe." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "9. Tickets and third-party Ticket Sellers" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.1 We do not sell tickets.** The Operator **does not sell tickets and is not the merchant of record** for any ticket, entry fee, or other purchase relating to an event." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.2 Deep links.** Where the App shows a ticket link, selecting it takes you to a third-party Ticket Seller's website or app (for example Cooltix, OneTicket or Resident Advisor). Everything from that point — the offer, the price, payment, fees, delivery of the ticket, entry rights, refunds, cancellations, exchanges, and customer support — is governed by the contract and terms between you and that Ticket Seller or the event organiser, and by their privacy policy." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.3 No liability for third-party sales.** We are not a party to that contract and are not liable for the acts or omissions of Ticket Sellers or organisers, including sold-out, cancelled, rescheduled, mispriced, invalid or fraudulent tickets, or refusal of entry." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.4 Prices.** Any price shown in the App is indicative, may exclude fees, and may be out of date. The price that applies is the one shown by the Ticket Seller at checkout." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.5 Ticket wallet.** The ticket wallet lets you import ticket files (for example PDFs) that you already hold, so you can find them quickly. It is a **convenience feature only**:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) we do not issue, validate, guarantee or endorse any imported ticket; (b) an imported ticket appearing in the App is not evidence that it is genuine, valid, or accepted at the door; (c) you are responsible for having a valid ticket in whatever form the venue or organiser requires, and for keeping your own copy; (d) you must only import tickets that are yours or that you are authorised to hold, and you must not import, share or distribute tickets in a way that breaches the Ticket Seller's or organiser's terms; (e) barcodes and QR codes are sensitive — treat a ticket in the wallet as you would a paper ticket and do not share screenshots publicly." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**9.6 No resale platform.** The Service is not a ticket marketplace, resale platform or escrow service, and must not be used to offer tickets for sale." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "10. Attendance, location and notifications" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.1 Location features.** Some features use your device location — for example showing events near you, search by radius, setting your main city, and confirming that you were at a venue. Location access is requested through your device's operating system and you can withdraw it at any time in your device settings. Some features will not work if you do." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.2 Accuracy.** Location, geofencing and attendance-verification features depend on your device, its sensors and network conditions. They are best-effort and may be inaccurate or unavailable. Attendance records in the App have no evidentiary value towards venues, organisers or any third party." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.3 Attendance visibility.** If you mark yourself as attending an event, limited social-proof information may be shown to other users depending on your profile setting for public attendance. How this works is described in the Privacy Policy." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.4 Notifications.** If you allow notifications, we may send you service-related push notifications, such as prompts to rate an event or venue you attended or to verify your attendance, alerts when an artist or organiser you follow has a new night, and updates on requests you made. You can turn off alerts about artists and organisers you follow in Settings, and all notifications in your device settings." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**10.5 Personal safety.** The Service does not assess or guarantee the safety of any venue, event, area or route. Use your own judgement, follow venue rules and applicable law, and do not use the App while driving or in any way that endangers you or others." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "11. User Content" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.1 You keep your rights.** You retain all rights you already hold in your User Content. These Terms do not transfer ownership of it to us." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.2 Licence you grant.** By submitting User Content that is intended to be visible to other users or to contribute to aggregated information (such as ratings, reviews, notes, vibe tags, RSVPs, community lineup submissions, and anything you publish as a Manager), you grant the Operator a worldwide, non-exclusive, royalty-free, sublicensable (to our service providers only) and transferable licence to host, store, reproduce, adapt for formatting purposes, translate, aggregate, publish, display and distribute that User Content, for the purpose of operating, providing, improving and promoting the Service. The licence lasts as long as the User Content is on the Service, plus a reasonable period for backups and for aggregated or anonymised statistics that can no longer be linked to you." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.3 Private content.** Ticket files that you import into your wallet are treated as private to your Account and are not published to other users. Our staff may access them where necessary to provide support, to operate the Service, or where legally required — see the Privacy Policy." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.4 Your warranties.** For all User Content you submit, you confirm that:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) you own it or have all necessary rights, licences and permissions to submit it and to grant the licence in Section 11.2; (b) it does not infringe anyone's copyright, trade mark, image rights, personality rights, trade secrets or other rights; (c) it does not breach any law, contract or third-party terms — including the terms of a Ticket Seller or organiser; (d) any factual statements in reviews or ratings reflect your genuine experience; (e) where it contains other identifiable people, you have the necessary basis to submit it." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.5 Community lineup submissions.** If you upload a lineup screenshot or similar image so that the Service can extract event information from it, you confirm you are entitled to share that image, and you accept that the image is processed by an automated (AI) service in order to read the information in it, as described in the Privacy Policy. Extracted results may be inaccurate and may be reviewed, edited or rejected by us before publication." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**11.6 No obligation to publish.** We are not obliged to publish, keep publishing, store or back up any User Content." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "12. Acceptable use and community rules" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**12.1** You must not use the Service to submit, upload or distribute content, or engage in conduct, that:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) is unlawful, or promotes or facilitates unlawful activity, including the supply of illegal drugs; (b) is defamatory, harassing, threatening, hateful, discriminatory, or incites violence; (c) is sexually explicit, exploitative, or otherwise inappropriate for a general adult audience in this context; (d) violates someone's privacy or exposes another person's personal data without a lawful basis, including doxxing of venue staff, artists or other users; (e) is spam, advertising, or undisclosed paid promotion; (f) is knowingly false, including fake reviews or ratings, ratings for events you did not attend, impersonation of a venue, artist, organiser or other person, and manipulation of attendance or popularity signals; (g) contains malware or attempts to compromise the security or integrity of the Service or other users; (h) offers tickets for sale or transfer in breach of Section 9.6; (i) scrapes, republishes or resells the Catalog in breach of Section 7.3." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**12.2 Reviews.** Reviews and ratings should describe your own genuine experience. Criticism is welcome; targeted abuse of named individuals is not." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**12.3 Reporting.** Suspected breaches, illegal content or rights infringements can be reported with the Report option in the App where it is available, or to support@flintworks.hu with enough detail to identify the content and the problem. Do not misuse reports to harass others or to remove content you merely disagree with." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "13. Moderation, suspension and termination" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**13.1 Our rights.** We may, at our reasonable discretion and without being obliged to monitor content proactively:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) review, edit, refuse to publish, hide, remove or delete User Content or Catalog entries; (b) issue warnings, limit features, suspend or terminate an Account; (c) take measures against automated or abusive use of the Service." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**13.2 Grounds.** We will normally act where content or conduct breaches these Terms or the law, where a competent authority or a rights holder requires it, where content is manifestly false or misleading, or where necessary to protect the Service, other users or third parties." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**13.3 Notice.** Where reasonably possible and legally permitted, we will inform you of a removal, suspension or termination and the reason for it, using the email address on your Account. Immediate action without prior notice may be taken in urgent cases, for example illegal content or a security threat." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**13.4 Your right to stop.** You may stop using the Service at any time, sign out, and delete your Account in the App as described in Section 17." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**13.5 Effect of termination.** On termination, your licence in Section 7 ends and access to the Account and its content may be lost. Provisions that by their nature should survive — including Sections 11.2 (to the extent stated), 14, 18, 19, 20, 21 and 22 — survive termination." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "14. Availability and changes to the Service" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.1** The Service is provided on an \"as available\" basis. We do not promise uninterrupted or error-free operation, and we give no uptime guarantee." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.2** We may modify, suspend, limit or discontinue any part of the Service, temporarily or permanently, including for maintenance, security, technical, legal or business reasons. Where a change is significant and we can reasonably foresee it, we will try to give advance notice through the App or by email." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.3** The Service depends on third parties — app stores, operating systems, network operators, map, push-notification and hosting providers. Interruptions caused by them are outside our control." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**14.4** You are responsible for your device, its operating system version, your network connection and any associated costs, including mobile data and roaming charges. We may require you to update to a supported version of the App; older versions may stop working." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "15. Fees and possible future paid features" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**15.1 Free today.** The Service is currently provided free of charge. There are no subscriptions, in-app purchases, or payments taken by the Operator inside the App, and the Operator does not issue invoices to end users for use of the Service." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**15.2 Costs charged by others.** Money you spend on tickets, entry, drinks, travel or mobile data is charged by third parties, not by us." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**15.3 Future paid features.** We may introduce optional paid features in future (for example enhanced features for users, or tools for venues, organisers or artists). If we do, we will publish the applicable prices, payment terms, billing method and cancellation and withdrawal rights **before** you can commit to any payment, and no charge will be made without your express prior agreement. Core features that are free today will not become chargeable retroactively for a period you have already used." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**15.4 Withdrawal rights.** Because the Service is free and no payment is made to the Operator, the statutory 14-day withdrawal right for distance contracts has no practical application today; you may simply stop using the Service and delete your Account in the App at any time. If paid features are introduced, withdrawal and cancellation rights will be set out at that time." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "16. Intellectual property" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**16.1 Our rights.** The App, the Service, the backend software, the user interface, its layout, design, graphics, icons, text written by us, database structure, and the \"VIBE\" and \"Flintworks\" names and logos are protected by copyright and other intellectual property rights and belong to the Operator or its licensors. Except for the licence in Section 7, no rights are granted to you." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**16.2 Third-party marks.** Names, logos, artwork and trade marks of venues, artists, labels, events, organisers and Ticket Sellers belong to their respective owners. They are used in the Service to identify and describe those third parties, in a descriptive and informational manner. Their appearance does not imply affiliation, sponsorship or endorsement." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**16.3 Database rights.** The Catalog, taken as a compilation, is protected and may not be extracted or re-used in substantial parts without our prior written consent." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**16.4 Infringement notices.** If you believe content on the Service infringes your rights, contact support@flintworks.hu with a description of the work, the location of the content in the App, your contact details, and a statement of your rights. We will review and act as appropriate, including removal." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "17. Account deletion, data requests and privacy" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**17.1 Privacy Policy.** How we handle personal data — what we collect, why, on what legal basis, who we share it with, transfers, retention and your rights — is described in the " },
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: " in the App, which forms part of your agreement with us and which you accept alongside these Terms." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**17.2 Deleting your Account, and data requests.** You can delete your Account yourself, at any time, from **Profile → Settings → Delete Account**. You will be asked to confirm once. You do not need to re-enter your password, and the route is the same whether you signed up with an email address or through Apple, Google or Facebook. Deletion is **immediate and permanent**: there is no grace period, no deactivated state, no way for you to undo it in the App, and we will not restore the Account or its content on request. What this does and does not reach is set out in 17.3. The App does **not** offer in-app data export. To exercise your data protection rights (access, rectification, erasure, restriction, portability, objection) — or to ask us to delete your Account by email instead of using the in-app control — send a request from your registered email address to **support@flintworks.hu**. We aim to complete requests within 15 days and, where a request is complex, within 30 days at the latest." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**17.3 What deletion means.** Deleting your Account removes the personal data associated with it, with these exceptions: lineup screenshots and drafts you submitted to the community lineup feature, and any record of a ticket transfer between you and another user, are **kept with the link to you removed**; usage statistics stay tied to the random device identifier on your phone, without the link to your Account; reports you made are kept with the link to you removed; content you published as a Manager stays in the catalog; content that has already been aggregated into statistics that can no longer be linked to you may remain; uploaded files on our server are not deleted automatically and remain until we remove them manually; data may persist in backups until those backups expire on their normal cycle; server logs, email-provider records and queued background jobs may still contain your identifiers until they age out; and we may keep data we are required to keep to comply with a legal obligation or to establish, exercise or defend legal claims. Section 10 of the " },
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: " describes this in more detail." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**17.4 Store-level deletion requirements.** Where an app store requires an in-app account deletion path, we provide one, as described in 17.2." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**17.5 Partial deletion in the App.** Some content can be removed by you directly in the App where the interface provides for it, for example deleting a ticket from your wallet or un-saving an event." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "18. App stores and platform terms" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**18.1 Distribution.** The App is distributed through Apple's App Store and Google Play. Those stores are operated by third parties and are not parties to these Terms. Your use of a store, and your device's operating system, is governed by that provider's own terms." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**18.2 Publisher.** The App is published under the display name **DÁVID HORVÁTH**. The contracting party remains Horváth Dávid E.V." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**18.3 Relationship to store terms.** If you obtained the App from Apple's App Store, the following applies and, to the extent these Terms are less restrictive than or otherwise conflict with Apple's standard Licensed Application End User Licence Agreement, the applicable terms of that agreement apply to the extent required by Apple:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) **Acknowledgement.** These Terms are concluded between you and the Operator only, and not with Apple. The Operator, not Apple, is solely responsible for the App and its content. (b) **Scope of licence.** The licence granted to you in Section 7 is limited to a non-transferable licence to use the App on Apple-branded products that you own or control, as permitted by the Usage Rules in the Apple Media Services Terms and Conditions, including any sharing with family members permitted by those rules. (c) **Maintenance and support.** The Operator is solely responsible for any maintenance and support services for the App. Apple has no obligation to furnish any maintenance or support services. (d) **Warranty.** In the event of any failure of the App to conform to any applicable warranty, you may notify Apple, and Apple may refund the purchase price of the App to you (the App is currently provided free of charge, so no purchase price applies). To the maximum extent permitted by applicable law, Apple has no other warranty obligation whatsoever with respect to the App. Any other claims, losses, liabilities, damages, costs or expenses attributable to a failure to conform to a warranty are the sole responsibility of the Operator. (e) **Product claims.** The Operator, not Apple, is responsible for addressing any claims by you or a third party relating to the App or your possession and use of it, including product liability claims, claims that the App fails to conform to a legal or regulatory requirement, and claims arising under consumer protection, privacy or similar legislation, including in connection with the App's use of frameworks such as HealthKit or HomeKit where applicable. (f) **Intellectual property claims.** In the event of a third-party claim that the App or your possession and use of it infringes that third party's intellectual property rights, the Operator, not Apple, is solely responsible for the investigation, defence, settlement and discharge of that claim. (g) **Legal compliance.** You represent and warrant that you are not located in a country subject to a US Government embargo or designated as a \"terrorist supporting\" country, and that you are not listed on any US Government list of prohibited or restricted parties. (h) **Third-party beneficiary.** Apple and Apple's subsidiaries are third-party beneficiaries of these Terms, and upon your acceptance Apple has the right (and is deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary. (i) **Contact.** Questions, complaints or claims concerning the App should be directed to support@flintworks.hu." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**18.4 Google Play.** If you obtained the App from Google Play, your use is additionally subject to the Google Play Terms of Service. Google is not a party to these Terms and is not responsible for the App." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**18.5 No in-app purchases.** The App currently offers no in-app purchases or subscriptions through any app store. Section 15.3 applies if this changes." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "19. Disclaimers" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**19.1** To the maximum extent permitted by applicable law, and without prejudice to mandatory consumer rights, the Service is provided **\"as is\" and \"as available\"**, without warranties of any kind, whether express or implied, including any implied warranty of merchantability, fitness for a particular purpose, accuracy or non-infringement." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**19.2** In particular, we do not warrant that:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) the Catalog, line-ups, times, prices, opening hours or availability are accurate, complete or current; (b) any event will take place, will proceed as announced, or that you will be admitted; (c) tickets obtained from a Ticket Seller are valid or will be honoured; (d) imported tickets in the wallet are genuine or accepted; (e) location, geofencing or attendance features are accurate; (f) User Content submitted by other users is true, accurate or reliable; (g) the Service will be uninterrupted, secure or free of errors or harmful components." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**19.3 Other users.** We do not vet users. Interactions with other users, and reliance on their reviews, ratings or submissions, are at your own risk." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**19.4** Nothing in this Section excludes liability that cannot lawfully be excluded, including liability for death or personal injury caused by our negligence, for wilful misconduct or gross negligence, or under mandatory Hungarian consumer or product liability rules." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "20. Limitation of liability" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**20.1** To the maximum extent permitted by applicable law, the Operator is not liable for:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) indirect or consequential loss, loss of profit, loss of opportunity, loss of data, or non-material loss; (b) loss or damage arising from your dealings with venues, organisers, artists, Ticket Sellers or other users; (c) the cancellation, postponement, alteration or non-performance of any event; (d) refusal of entry, ticket problems, or the consequences of relying on Catalog information; (e) unavailability, interruption or malfunction of the Service, or loss of User Content, where this is not attributable to our intentional or grossly negligent conduct; (f) content, products, services, websites or apps of third parties, including the destinations of ticket deep links." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**20.2 Cap.** Where liability is not excluded, the aggregate liability of the Operator arising out of or in connection with the Service is limited to the amount you have paid to the Operator for the Service in the twelve months preceding the event giving rise to the claim. Because the Service is currently free of charge, that amount is currently zero, and in that case liability is limited to a total of HUF 50,000." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**20.3** The limitations in this Section do not apply to liability that cannot lawfully be limited, as described in Section 19.4, and do not affect your mandatory rights as a consumer." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**20.4 Your own compliance.** You remain responsible for your conduct at venues and events, for compliance with venue rules and applicable law, and for your own safety and property." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "21. Indemnity" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**21.1** To the extent permitted by applicable law, you will indemnify and hold the Operator harmless against any third-party claim, proceeding, authority fine, damages, and reasonable costs (including reasonable legal fees) arising from:" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "(a) User Content you submitted that is unlawful or infringes third-party rights; (b) your breach of these Terms or of applicable law; (c) your misuse of the Service, including scraping, security circumvention, manipulation of ratings or attendance, and unauthorised handling of tickets." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**21.2** We will notify you of any such claim without undue delay, will not settle it without consulting you where reasonably practicable, and will give you a reasonable opportunity to participate in the defence." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "22. Governing law and disputes" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**22.1 Governing law.** These Terms and any non-contractual obligations arising out of them are governed by the law of **Hungary**, excluding its conflict-of-law rules. If you are a consumer habitually resident in another EEA state, this choice of law does not deprive you of the protection of the mandatory provisions of the law of your country of residence." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**22.2 Jurisdiction.** Disputes are subject to the jurisdiction of the competent Hungarian courts, determined by the general rules of procedure. Consumers may also bring proceedings in the courts of their country of residence where EU law so provides." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**22.3 Amicable settlement.** Please contact support@flintworks.hu first. We aim to resolve complaints directly and without formal proceedings." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**22.4 Consumer dispute resolution.** As a consumer you may be entitled to turn to the conciliation board (*békéltető testület*) competent for the Operator's seat, or to your local consumer protection authority." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**22.5 Data protection complaints.** Complaints about the handling of personal data, including the route to the Hungarian supervisory authority, are dealt with in " },
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: "." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "23. Changes to these Terms" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**23.1** We may amend these Terms, for example to reflect changes in the Service, in our providers, or in the law." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**23.2** The current version is always published in the App and is made available in the App. The \"Effective date\" and \"Last updated\" fields at the top show when it last changed." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**23.3** For material changes we will give notice in advance — in the App, or by email to the address on your Account — normally at least 15 days before the change takes effect, unless a shorter period is required by law or by an urgent security or legal need." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**23.4** If you continue to use the Service after the change takes effect, the amended Terms apply. If you do not accept them, stop using the Service and, if you wish, delete your Account under Section 17." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "24. Miscellaneous" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.1 Form of contract.** The contract concluded through the App is not a written contract in the legal sense, is not filed by the Operator as a separate paper document, and is not subsequently retrievable by you from us in that form. It is concluded electronically. You can save or print these Terms at any time from the App." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.2 Language.** These Terms are provided in English only, and English is the language of the contract and of communication with support." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.3 Input errors.** Where the App allows you to enter data (profile fields, reviews, ticket details), you can correct entries using the editing controls provided before and, where available, after submission. Where a field cannot be corrected in the App, contact support@flintworks.hu." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.4 Severability.** If a provision of these Terms is or becomes invalid or unenforceable, the remaining provisions stay in force, and the invalid provision is replaced by a valid one that comes closest to its economic purpose." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.5 No waiver.** Failure to enforce a provision is not a waiver of it." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.6 Assignment.** You may not assign your rights or obligations under these Terms. We may assign them to a successor of the business, provided this does not reduce your rights; where required, we will notify you in advance." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.7 Force majeure.** We are not liable for failure to perform caused by events beyond our reasonable control, including network or hosting failures, power outages, strikes, official measures, and natural disasters." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.8 No agency.** Nothing in these Terms creates a partnership, agency, employment or joint venture between you and the Operator." },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**24.9 Feedback.** If you send us suggestions or feedback about the Service, we may use them without restriction and without obligation to you." },
      ],
    },
    { type: 'rule' },
    { type: "h2", text: "25. Contact" },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "**Horváth Dávid E.V.** 7631 Pécs, Kiss János utca 36., Hungary Support, privacy and data protection: **support@flintworks.hu**" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'link', text: "Privacy Policy", href: "/privacy" },
          { type: 'text', text: " These Terms: available in the App" },
      ],
    },
    {
      type: 'paragraph',
      spans: [
          { type: 'text', text: "*VIBE and Flintworks are brand names of Horváth Dávid E.V.*" },
      ],
    },
    { type: 'rule' },
    { type: 'rule' },
  ],
};
