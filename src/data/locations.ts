import type { FaqItem, ServiceCity } from "@/types";

export const cityPath = (slug: string) => `/react-native-developer/${slug}`;

export const homeFaqs: FaqItem[] = [
  {
    question: "Who is Adarsh Pandey?",
    answer:
      "Adarsh Pandey is a production React Native developer who ships iOS and Android apps for founders and teams across India — including App Store and Google Play releases for field services, social commerce, NFC, and more.",
  },
  {
    question: "Can I hire you remotely for my city?",
    answer:
      "Yes. Most work happens over video, GitHub, and staged TestFlight / Play builds. Delivery covers Delhi NCR, Uttar Pradesh cities such as Lucknow, Prayagraj, Varanasi, Bhadohi, Mirzapur, Jaunpur, Agra, Etawah, and Mainpuri, plus Mumbai, Bhopal, and other markets.",
  },
  {
    question: "What kind of products do you build?",
    answer:
      "Cross-platform React Native apps (field-service GPS, social commerce, NFC, AI-assisted features) plus modern Next.js / React websites and landing pages. Several apps are live on the App Store and Google Play, and web builds are mobile-first for pitches and launches.",
  },
  {
    question: "How fast can a React Native app go live?",
    answer:
      "A focused MVP often lands in 6–10 weeks once scope is locked — screens, APIs, store listing, and crash monitoring. Complex field tracking, NFC, or AI features take longer. Timeline is agreed up front so you can plan launches with confidence.",
  },
  {
    question: "Do you work with startups and local businesses, not only big tech?",
    answer:
      "Yes. The same production bar applies to product teams, fintech pilots, and growing businesses that need a reliable iOS and Android app without hiring a full in-house mobile squad.",
  },
];

export const serviceCities: ServiceCity[] = [
  {
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    region: "Delhi NCR",
    aliases: ["Vasundhara", "Indirapuram", "Vaishali", "Kaushambi"],
    tagline: "Production React Native apps from Vasundhara, Ghaziabad.",
    metaTitle: "React Native Developer in Ghaziabad | Adarsh Pandey",
    metaDescription:
      "Hire Adarsh Pandey, a React Native developer in Ghaziabad (Vasundhara, Delhi NCR). iOS & Android apps, Firebase, NFC, and App Store / Play releases for NCR teams.",
    intro:
      "Ghaziabad is home base. From Vasundhara I design, build, and ship React Native products that have to survive real Indian networks, Play Store review, and daily field use — not just a polished demo on Wi-Fi.",
    market:
      "Indirapuram, Vaishali, Kaushambi, and Crossings Republik sit on the NCR corridor. Local manufacturers, coaching brands, housing societies, and logistics operators here still run WhatsApp-heavy workflows. A native-feeling iOS and Android app with background location, job photos, and push alerts is often the first serious digital product they ship.",
    approach:
      "We start with a store-ready architecture: React Navigation, Redux Toolkit, Firebase Auth, Crashlytics, and a release checklist for Xcode and Play Console. You get weekly builds, not a six-month black box. On-site workshops in Ghaziabad are easy; the same cadence works for Noida and Delhi offices.",
    industries: [
      "Field services & electrical contractors",
      "Society and facility management",
      "Coaching and edtech",
      "Local commerce & delivery",
    ],
    faqs: [
      {
        question: "Is there a React Native developer available in Ghaziabad?",
        answer:
          "Yes. Adarsh Pandey works from Vasundhara, Ghaziabad, and is available for freelance and full-time React Native roles serving Ghaziabad, Noida, and the wider Delhi NCR.",
      },
      {
        question: "Can you meet in Indirapuram or Vaishali?",
        answer:
          "Discovery calls are usually video-first. In-person reviews in Indirapuram, Vaishali, or Kaushambi can be arranged for kickoff and release walkthroughs.",
      },
    ],
    nearby: ["delhi-ncr", "noida", "new-delhi", "meerut", "faridabad"],
    geo: { lat: 28.6692, lng: 77.4538 },
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    state: "Delhi / Uttar Pradesh / Haryana",
    region: "North India",
    aliases: ["NCR", "National Capital Region"],
    tagline: "A Delhi NCR React Native partner for iOS and Android launches.",
    metaTitle: "React Native Developer in Delhi NCR | Hire iOS & Android",
    metaDescription:
      "Hire a React Native developer in Delhi NCR. Adarsh Pandey ships production iOS & Android apps from Ghaziabad for startups and enterprises across Delhi, Noida, and Gurugram.",
    intro:
      "Delhi NCR hires mobile talent that can talk product, not only tickets. I work with founders and engineering leads who need a cross-platform app that clears App Store review, survives Play integrity checks, and stays maintainable after the first release.",
    market:
      "From Connaught Place agencies to Noida product studios and Gurugram HQs, NCR teams ship for India and for global users. Typical briefs: field-force apps for North India operations, NFC networking products, and AI-assisted mobile flows that must stay on-brand and on-policy.",
    approach:
      "You get a single owner from architecture to store listing. I integrate REST and Firebase, instrument Crashlytics, and hand over a component system your next hire can extend. Timezone overlap with NCR offices is same-day; standups fit IST calendars without offshore lag.",
    industries: [
      "Enterprise field operations",
      "Consumer startups",
      "Legal-tech and AI copilots",
      "NFC identity & networking",
    ],
    faqs: [
      {
        question: "How do I hire a React Native developer in Delhi NCR?",
        answer:
          "Share your iOS/Android scope, timeline, and whether you need store publishing. Adarsh works from Ghaziabad with full NCR coverage and can join as freelance or contract-to-hire.",
      },
      {
        question: "Do you work with both startups and enterprises in NCR?",
        answer:
          "Yes. The same production stack — React Native, Firebase, App Store Connect, Play Console — is used for early MVPs and for live apps that already have users.",
      },
    ],
    nearby: ["ghaziabad", "new-delhi", "noida", "gurugram", "faridabad"],
    geo: { lat: 28.6139, lng: 77.209 },
  },
  {
    slug: "new-delhi",
    name: "New Delhi",
    state: "Delhi",
    region: "Delhi NCR",
    aliases: ["Delhi", "Central Delhi"],
    tagline: "Mobile apps for New Delhi product, agency, and enterprise teams.",
    metaTitle: "React Native Developer in New Delhi | Adarsh Pandey",
    metaDescription:
      "Hire a React Native developer in New Delhi. Production iOS & Android apps, Firebase, and store releases for Delhi agencies, startups, and operations teams.",
    intro:
      "New Delhi clients often need apps that look institutional and still feel fast on mid-range Androids. I build React Native products with that dual bar: polished UI, boring-reliable releases.",
    market:
      "Ministries, associations, consultancies, and media houses in New Delhi still run a surprising amount of work on email and PDFs. A well-scoped mobile app — attendance, grievance, member directory, or field reporting — cuts that friction without a 40-person IT team.",
    approach:
      "Kickoffs can be remote or in Delhi. I document APIs, handle push (FCM HTTP v1), and publish to both stores. You stay in control of Apple and Google accounts; I operate as your mobile engineer, not a black-box vendor.",
    industries: [
      "Associations & membership",
      "Consulting and professional services",
      "Media and events",
      "Civic and operations reporting",
    ],
    faqs: [
      {
        question: "Can a New Delhi company hire you for a full app build?",
        answer:
          "Yes. End-to-end React Native delivery includes UI, API integration, QA on iOS and Android, and App Store / Play publishing from a Ghaziabad base with Delhi meetings on request.",
      },
      {
        question: "Do you only do consumer apps?",
        answer:
          "No. Internal operations apps, field reporting, and NFC tools are a large part of the work — the same class of product already live in production portfolios.",
      },
    ],
    nearby: ["delhi-ncr", "ghaziabad", "noida", "gurugram", "faridabad"],
    geo: { lat: 28.6139, lng: 77.209 },
  },
  {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    region: "Delhi NCR",
    aliases: ["Sector 62", "Sector 142", "Noida Extension"],
    tagline: "React Native for Noida product studios and IT parks.",
    metaTitle: "React Native Developer in Noida | iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer in Noida. Adarsh Pandey builds production mobile apps for Noida startups and IT companies — Firebase, AI features, App Store & Play.",
    intro:
      "Noida’s product culture is sprint-shaped. I plug in as a React Native specialist who can take a Figma file to TestFlight without stalling your backend team.",
    market:
      "Sector 62, 135, and 142 studios ship SaaS companions, marketplace apps, and internal tools for pan-India ops. They need reusable components, typed API layers, and crash-free sessions — not a rewrite every quarter.",
    approach:
      "I align with your existing REST contracts, add Firebase where it earns its keep, and keep iOS and Android parity. Ghaziabad is a short hop from Noida, so release reviews can be in-person when it actually helps.",
    industries: [
      "SaaS companion apps",
      "Marketplaces",
      "HR and workforce tools",
      "AI-assisted mobile UX",
    ],
    faqs: [
      {
        question: "Are you available for Noida office collaboration?",
        answer:
          "Yes. Day-to-day is remote-friendly with optional Noida / Sector 62 reviews. Sprint rituals fit IST product teams.",
      },
      {
        question: "Can you take over an existing React Native codebase in Noida?",
        answer:
          "Yes. Production work already includes stabilizing live store apps (TAPiTAG, PGC Gym) and extending them without breaking users.",
      },
    ],
    nearby: ["ghaziabad", "delhi-ncr", "greater-noida", "gurugram", "new-delhi"],
    geo: { lat: 28.5355, lng: 77.391 },
  },
  {
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    region: "Delhi NCR",
    aliases: ["Gurgaon", "Cyber City"],
    tagline: "Store-ready React Native for Gurugram (Gurgaon) teams.",
    metaTitle: "React Native Developer in Gurugram | Gurgaon iOS & Android",
    metaDescription:
      "Hire a React Native developer in Gurugram (Gurgaon). Production mobile apps, Firebase, NFC, and dual-store publishing for Cyber City and Golf Course Road teams.",
    intro:
      "Gurugram products are judged against global apps. I ship React Native experiences that feel native on iPhone and stay stable on the Android devices your field staff actually carry.",
    market:
      "Cyber City, Udyog Vihar, and Golf Course Road companies need mobile layers on top of existing backends: rider apps, partner apps, NFC onboarding, and AI support chat that must not hallucinate off-policy answers.",
    approach:
      "Security-minded defaults (auth, crash reporting, scoped AI prompts), plus a component library your design system can absorb. Collaboration is IST-business-hours with NCR travel when a war-room release needs it.",
    industries: [
      "Fintech & payments UX",
      "Logistics partner apps",
      "Enterprise HR mobile",
      "Consumer super-app modules",
    ],
    faqs: [
      {
        question: "Do you work with Gurugram startups and MNCs?",
        answer:
          "Yes. The engagement model is senior IC: you keep product ownership, I own mobile delivery, reviews, and store uploads.",
      },
      {
        question: "Gurgaon or Gurugram — does the listing matter?",
        answer:
          "People search both. The work is the same: production React Native for Haryana NCR teams, delivered from neighbouring Ghaziabad.",
      },
    ],
    nearby: ["delhi-ncr", "new-delhi", "noida", "faridabad", "ghaziabad"],
    geo: { lat: 28.4595, lng: 77.0266 },
  },
  {
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    region: "Delhi NCR",
    aliases: ["NIT Faridabad"],
    tagline: "Industrial-grade mobile apps for Faridabad businesses.",
    metaTitle: "React Native Developer in Faridabad | Mobile Apps NCR",
    metaDescription:
      "Hire a React Native developer for Faridabad. iOS & Android apps for manufacturing, field service, and NCR operations — built from Ghaziabad with store publishing.",
    intro:
      "Faridabad still runs on factory floors and dealer networks. I build mobile apps that capture jobs, photos, and GPS without assuming fibre internet at the site.",
    market:
      "Auto-ancillary, metal, and HVAC businesses in Faridabad need technician apps more than another brochure website. Offline-tolerant forms, proof-of-work images, and supervisor dashboards are the usual brief.",
    approach:
      "Same field-service patterns used in TekSol and LuxElectrical: background-aware location, FCM alerts, and modular UI. Delhi NCR proximity means support during IST production hours.",
    industries: [
      "Manufacturing field service",
      "Dealer & warranty apps",
      "Workforce attendance",
      "B2B order capture",
    ],
    faqs: [
      {
        question: "Can Faridabad manufacturers get a custom Android + iOS app?",
        answer:
          "Yes. React Native ships both stores from one codebase, with Kotlin only where NFC or a native module is required.",
      },
      {
        question: "Will the app work on factory shop-floor phones?",
        answer:
          "UI and payload size are tuned for mid-range Android. We QA on the devices your supervisors actually use, not only flagship iPhones.",
      },
    ],
    nearby: ["delhi-ncr", "gurugram", "ghaziabad", "noida", "new-delhi"],
    geo: { lat: 28.4089, lng: 77.3178 },
  },
  {
    slug: "greater-noida",
    name: "Greater Noida",
    state: "Uttar Pradesh",
    region: "Delhi NCR",
    aliases: ["Knowledge Park", "Film City"],
    tagline: "React Native for Greater Noida campuses and product teams.",
    metaTitle: "React Native Developer in Greater Noida | Adarsh Pandey",
    metaDescription:
      "Hire a React Native developer in Greater Noida. iOS & Android apps for campuses, Film City, and NCR startups — Firebase, store releases, IST collaboration.",
    intro:
      "Greater Noida mixes universities, Film City, and new-age housing. I build campus, event, and operations apps that students and staff will actually open twice a day.",
    market:
      "Knowledge Park institutes and township operators need attendance, notices, visitor NFC, and vendor job tickets. Product companies on the Expressway want the same NCR delivery quality as Noida without the Sector 62 rates story.",
    approach:
      "Clear information architecture, bilingual-ready UI if you need Hindi copy later, and store accounts set up correctly from day one. Ghaziabad is the neighbouring city — reviews are practical, not ceremonial.",
    industries: [
      "Campus and edtech",
      "Township / facility apps",
      "Events and media crews",
      "Expressway logistics",
    ],
    faqs: [
      {
        question: "Do you build apps for Greater Noida colleges or societies?",
        answer:
          "Yes. Membership, notices, and visitor flows map well to React Native plus Firebase. Scope is fixed before build so academic calendars can plan launches.",
      },
      {
        question: "Is Greater Noida covered from Ghaziabad?",
        answer:
          "Yes. It is part of the same NCR work radius as Noida and Ghaziabad, with remote delivery as the default.",
      },
    ],
    nearby: ["noida", "ghaziabad", "delhi-ncr", "faridabad", "new-delhi"],
    geo: { lat: 28.4744, lng: 77.504 },
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    region: "West India",
    aliases: ["Bombay", "Navi Mumbai", "Thane"],
    tagline: "IST-overlap React Native for Mumbai product and fintech teams.",
    metaTitle: "React Native Developer in Mumbai | Hire iOS & Android",
    metaDescription:
      "Hire a React Native developer for Mumbai. Remote production iOS & Android apps, NFC payments UX, Firebase, and dual-store publishing with IST overlap from Delhi NCR.",
    intro:
      "Mumbai teams move fast and expect store polish. I deliver React Native as a remote senior IC: standups in IST, PRs on GitHub, and builds on TestFlight and Play Internal Testing.",
    market:
      "Fintech, media, hospitality, and creator tools in BKC, Lower Parel, and Navi Mumbai need mobile that survives peak traffic and Play review. NFC tipping (TapTip) and identity-sharing (TAPiTAG) are the same problem class as Mumbai’s contactless and networking products.",
    approach:
      "You do not need a Mumbai retainer office. You need someone who has already shipped NFC, payments-adjacent UX, and AI chat to production. That is the engagement: architecture, implementation, crash hygiene, and release notes your PM can send upstairs.",
    industries: [
      "Fintech & contactless payments",
      "Media and entertainment",
      "Hospitality & tipping",
      "Consumer networking",
    ],
    faqs: [
      {
        question: "Can a Mumbai startup hire you without relocation?",
        answer:
          "Yes. Delivery is remote-first from Ghaziabad with full IST overlap. Kickoff and demos are video; travel is optional for launch weeks.",
      },
      {
        question: "Have you built payment or NFC related mobile UX?",
        answer:
          "Yes. TapTip is a Kotlin NFC tipping flow; TAPiTAG is a live NFC digital card app on both stores. Those patterns transfer to Mumbai hospitality and networking products.",
      },
    ],
    nearby: ["delhi-ncr", "pune", "ghaziabad", "lucknow", "bhopal"],
    geo: { lat: 19.076, lng: 72.8777 },
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    region: "West India",
    aliases: ["Pimpri-Chinchwad", "Hinjawadi"],
    tagline: "Product-minded React Native for Pune IT and automotive teams.",
    metaTitle: "React Native Developer in Pune | iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer for Pune. Remote iOS & Android delivery for Hinjawadi, Baner, and automotive product teams — Firebase, AI, store publishing.",
    intro:
      "Pune engineering culture is documentation-heavy and quality-sensitive. I match that with typed API layers, reusable RN components, and release discipline.",
    market:
      "Hinjawadi and Magarpatta product companies plus auto-ancillary digital teams need companion apps, dealer apps, and internal tools. They already have backends; they need a mobile engineer who will not fork the design system into chaos.",
    approach:
      "Remote IST sprints, recorded demos, and a backlog you can audit. Native Kotlin only when Android NFC or OS APIs demand it — the rest stays in one React Native codebase.",
    industries: [
      "IT product companies",
      "Automotive companion apps",
      "Edtech",
      "Workforce tools",
    ],
    faqs: [
      {
        question: "Do you collaborate with Pune in-house teams?",
        answer:
          "Yes. I join existing Slack/Jira, follow your Git flow, and own the mobile milestone while your backend stays in-house.",
      },
      {
        question: "Can you work Hinjawadi timezone hours?",
        answer:
          "Engagements run on IST business hours, which already matches Pune product teams.",
      },
    ],
    nearby: ["mumbai", "delhi-ncr", "bhopal", "ghaziabad"],
    geo: { lat: 18.5204, lng: 73.8567 },
  },
  {
    slug: "bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    region: "Central India",
    aliases: ["MP capital"],
    tagline: "React Native for Bhopal startups, campuses, and government-adjacent products.",
    metaTitle: "React Native Developer in Bhopal | MP iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer for Bhopal. Production mobile apps for Madhya Pradesh startups, colleges, and operations teams — remote from Delhi NCR with store publishing.",
    intro:
      "Bhopal’s product scene is smaller than NCR and hungrier for senior mobile help. I give MP founders a production React Native path without flying in a Bengaluru squad.",
    market:
      "State-capital workflows — citizen services, campus apps, tourism around the lakes, and MSME digitisation — still default to websites. A bilingual-ready iOS and Android app with push and simple auth is often the unlock.",
    approach:
      "Remote discovery, a written MVP contract, then weekly TestFlight / Play builds. I have shipped AI Q&A (PocketLaw) and field ops apps, so civic and campus briefs do not start from zero.",
    industries: [
      "Campus and skill edtech",
      "Tourism and local discovery",
      "MSME operations",
      "Civic / citizen reporting",
    ],
    faqs: [
      {
        question: "Is there React Native talent that will take Bhopal projects seriously?",
        answer:
          "Yes. Adarsh takes outstation Indian work at the same production bar as NCR: store apps, crash reporting, and clear communication in English and Hindi.",
      },
      {
        question: "Can you work with a Bhopal agency as white-label mobile?",
        answer:
          "Yes, with a written scope. You keep the client relationship; I own React Native delivery and store uploads under your accounts.",
      },
    ],
    nearby: ["delhi-ncr", "lucknow", "mumbai", "prayagraj", "ghaziabad"],
    geo: { lat: 23.2599, lng: 77.4126 },
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    region: "Awadh / Uttar Pradesh",
    aliases: ["Awadh", "UP capital"],
    tagline: "A Lucknow-ready React Native developer for UP capital products.",
    metaTitle: "React Native Developer in Lucknow | Hire iOS & Android",
    metaDescription:
      "Hire a React Native developer in Lucknow. iOS & Android apps for UP capital startups, government-adjacent products, and local brands — Firebase, AI, App Store & Play.",
    intro:
      "Lucknow is building an IT identity beyond government offices. I help Awadh founders ship mobile products that look as considered as NCR apps and still respect Hindi-first users.",
    market:
      "Gomti Nagar and Hazratganj brands, healthcare chains, and state-linked programmes need member apps, booking, and field reporting. Talent locally is often web-heavy; store-quality React Native is the gap I fill from Ghaziabad with same-state context.",
    approach:
      "Hindi/English UI copy support, IST standups, and a release plan that includes Play listing in India. Field modules (GPS, chat, jobs) are already proven in production — useful for Lucknow logistics and inspection products.",
    industries: [
      "Healthcare and clinic apps",
      "Government-adjacent services",
      "Local brands & D2C",
      "Logistics in Awadh",
    ],
    faqs: [
      {
        question: "Can I hire a React Native developer for a Lucknow startup?",
        answer:
          "Yes. Remote delivery from Ghaziabad with UP market context. You get iOS and Android from one codebase and help with App Store and Play Console.",
      },
      {
        question: "Do you support Hindi UI for Lucknow users?",
        answer:
          "Yes. Layouts are built to tolerate longer Hindi strings, and copy can be bilingual. Actual translation can be yours or a specialist — engineering will not block it.",
      },
    ],
    nearby: ["kanpur", "prayagraj", "ghaziabad", "ayodhya", "delhi-ncr"],
    geo: { lat: 26.8467, lng: 80.9462 },
  },
  {
    slug: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    region: "Uttar Pradesh",
    aliases: ["Cawnpore"],
    tagline: "Industrial mobile apps for Kanpur manufacturers and traders.",
    metaTitle: "React Native Developer in Kanpur | iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer for Kanpur. Mobile apps for leather, manufacturing, and trade — job tracking, dealer apps, and store publishing from a UP-based engineer.",
    intro:
      "Kanpur’s economy is still factories, leather, and wholesale. I build mobile tools those businesses will use on the shop floor and on the road to Delhi or Lucknow.",
    market:
      "Dealer books, jobwork tracking, and quality photos are still Excel. A React Native app with offline-friendly forms and push beats another abandoned web dashboard.",
    approach:
      "Start with one workflow that hurts (orders, jobs, or attendance), ship it to Play, then add iOS. Same field-service DNA as electrical contractor apps already in production.",
    industries: [
      "Leather & manufacturing",
      "Wholesale / dealer networks",
      "Workforce and jobwork",
      "B2B catalog apps",
    ],
    faqs: [
      {
        question: "Will a Kanpur MSME get a simple Android app first?",
        answer:
          "Yes. We can lead with Play Store and add iOS when you have iPhone users. React Native keeps that door open without a rewrite.",
      },
      {
        question: "Do you understand UP industrial workflows?",
        answer:
          "The production portfolio is field jobs, photos, GPS, and chat — the same primitives Kanpur plants need, scoped to your process.",
      },
    ],
    nearby: ["lucknow", "etawah", "mainpuri", "prayagraj", "ghaziabad"],
    geo: { lat: 26.4499, lng: 80.3319 },
  },
  {
    slug: "prayagraj",
    name: "Prayagraj",
    state: "Uttar Pradesh",
    region: "Purvanchal / Uttar Pradesh",
    aliases: ["Allahabad", "Prayag"],
    tagline: "Event-scale and education mobile apps for Prayagraj (Allahabad).",
    metaTitle: "React Native Developer in Prayagraj | Allahabad Apps",
    metaDescription:
      "Hire a React Native developer in Prayagraj (Allahabad). iOS & Android apps for education, pilgrimage, and local business — remote delivery with UP context.",
    intro:
      "Prayagraj is education, courts, and pilgrimage at a scale most cities never see. I build mobile products that stay usable when the city is flooded with visitors — and useful the other 11 months too.",
    market:
      "Coaching institutes, university groups, and hospitality around the Sangam need notices, registration, and staff coordination. Event-year traffic (including Kumbh cycles) punishes naive backends; we plan caching, push, and store listings early.",
    approach:
      "Remote IST delivery from Ghaziabad, with Hindi-ready UI. I have shipped constrained AI Q&A — useful for FAQ bots that must not invent religious or legal claims.",
    industries: [
      "Education and coaching",
      "Pilgrimage & hospitality",
      "Local services",
      "Event operations",
    ],
    faqs: [
      {
        question: "Do you still call it Allahabad in search and copy?",
        answer:
          "The official name is Prayagraj; many users still search Allahabad. Pages and metadata include both so local clients can find the work.",
      },
      {
        question: "Can you build an app for an institute in Prayagraj?",
        answer:
          "Yes. Typical scope is attendance, notices, fees reminders via push, and a simple parent or student login — published on Play and App Store as needed.",
      },
    ],
    nearby: ["varanasi", "jaunpur", "lucknow", "mirzapur", "bhadohi"],
    geo: { lat: 25.4358, lng: 81.8463 },
  },
  {
    slug: "bhadohi",
    name: "Bhadohi",
    state: "Uttar Pradesh",
    region: "Purvanchal",
    aliases: ["Carpet City", "Sant Ravidas Nagar"],
    tagline: "Export-ready mobile tools for Bhadohi’s carpet trade.",
    metaTitle: "React Native Developer in Bhadohi | Carpet City Apps",
    metaDescription:
      "Hire a React Native developer for Bhadohi (Carpet City). Dealer, loom, and export coordination apps for iOS & Android — built for Purvanchal MSMEs.",
    intro:
      "Bhadohi does not need another generic agency template. It needs mobile software that understands looms, lots, buyers, and delayed payments — then still looks credible when a US or EU buyer opens the App Store listing.",
    market:
      "Carpet exporters, contractors, and yarn suppliers run on phone calls. A job-and-photo app, a dealer catalog, or a QC checklist on Android (with iOS for overseas buyers) is a practical first product. I treat that with the same release hygiene as NCR startups.",
    approach:
      "We map one painful workflow (QC photos, lot tracking, or dealer orders), ship a Play build, then iterate. Field-service DNA — forms, images, push — maps cleanly onto loom-floor reality.",
    industries: [
      "Carpet export & QC",
      "Dealer catalogs",
      "Workforce on looms",
      "Buyer-facing showcases",
    ],
    faqs: [
      {
        question: "Can a Bhadohi exporter get a custom mobile app?",
        answer:
          "Yes. Start small: catalog + enquiry or QC photo jobs. React Native keeps iOS available for international buyers without a second team.",
      },
      {
        question: "Will you work with Hindi-speaking factory staff?",
        answer:
          "UI can be Hindi-first. Training is simple screens, not a 40-page manual. Support continues after Play publish.",
      },
    ],
    nearby: ["varanasi", "mirzapur", "jaunpur", "prayagraj", "ayodhya"],
    geo: { lat: 25.394, lng: 82.5663 },
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    region: "Purvanchal",
    aliases: ["Banaras", "Kashi"],
    tagline: "Tourism, silk, and local-business apps for Varanasi (Banaras).",
    metaTitle: "React Native Developer in Varanasi | Banaras iOS & Android",
    metaDescription:
      "Hire a React Native developer in Varanasi (Banaras / Kashi). Mobile apps for tourism, silk, hospitality, and local startups — App Store & Play from a UP engineer.",
    intro:
      "Varanasi sells experience: ghats, silk, guest houses, and now a growing startup layer. I build React Native apps that guests and weavers will use — not just something that looks good in a pitch deck in Hindi and English.",
    market:
      "Hotels, boat operators, silk weavers, and wellness brands need booking, digital catalogs, and staff chat. Tourist-season load is spiky; we design for weak riverside networks and plenty of Android devices.",
    approach:
      "NFC and identity work (TAPiTAG) transfers to artisan tags and guest check-in. AI features stay tightly scoped so spiritual or medical claims cannot drift. Delivery is remote from Ghaziabad with Purvanchal context.",
    industries: [
      "Hospitality and tourism",
      "Silk and handicrafts",
      "Guest and pilgrim services",
      "Local D2C brands",
    ],
    faqs: [
      {
        question: "Can I hire an app developer in Varanasi / Banaras?",
        answer:
          "Yes. Adarsh delivers React Native remotely for Varanasi businesses and can publish on Google Play and the App Store. Banaras and Kashi are treated as the same market.",
      },
      {
        question: "Do you build hotel or tourism apps for Kashi?",
        answer:
          "Yes. Booking, staff coordination, and guest information apps are a natural fit. We keep the first version small enough to launch before peak season.",
      },
    ],
    nearby: ["bhadohi", "mirzapur", "jaunpur", "prayagraj", "ayodhya"],
    geo: { lat: 25.3176, lng: 82.9739 },
  },
  {
    slug: "mirzapur",
    name: "Mirzapur",
    state: "Uttar Pradesh",
    region: "Purvanchal",
    aliases: ["Mirjapur"],
    tagline: "Practical mobile apps for Mirzapur trade and small industry.",
    metaTitle: "React Native Developer in Mirzapur | iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer for Mirzapur. Android-first business apps for carpets, brass, and local trade — with iOS when you need it, published to Play Store.",
    intro:
      "Mirzapur’s digital bar is still “does it work on my supervisor’s phone.” I build React Native apps that do — job lists, photos, and alerts — then add polish for buyers who live on iPhone.",
    market:
      "Carpets, brass, and small manufacturing sit beside a growing services layer. Owners want visibility on jobs and dispatch without hiring a full IT cell. That is a field-service app, not a social network.",
    approach:
      "Android-first Play release, Hindi UI if needed, then iOS. Architecture stays one codebase so you are not trapped. Neighbouring Varanasi and Bhadohi clients use the same delivery model.",
    industries: [
      "Carpets and home textiles",
      "Brass and small industry",
      "Dispatch and jobs",
      "Local wholesale",
    ],
    faqs: [
      {
        question: "People spell it Mirjapur — can they still find you?",
        answer:
          "Yes. Copy and metadata mention Mirzapur, the official spelling, while the page is written for the same district market people mean when they type Mirjapur.",
      },
      {
        question: "Can you start with a simple Android APK for Mirzapur?",
        answer:
          "Yes. Internal APK or Play Internal Testing is a valid first mile. Store listing comes when you are ready for customers, not on day one.",
      },
    ],
    nearby: ["varanasi", "bhadohi", "prayagraj", "jaunpur", "lucknow"],
    geo: { lat: 25.1337, lng: 82.5644 },
  },
  {
    slug: "jaunpur",
    name: "Jaunpur",
    state: "Uttar Pradesh",
    region: "Purvanchal",
    aliases: ["Jamania region"],
    tagline: "Honest mobile software for Jaunpur businesses and campuses.",
    metaTitle: "React Native Developer in Jaunpur | UP Mobile Apps",
    metaDescription:
      "Hire a React Native developer for Jaunpur. iOS & Android apps for education, local business, and services in Purvanchal — remote, production-minded delivery.",
    intro:
      "Jaunpur does not have a surplus of senior mobile engineers. I give local institutes and businesses a direct line to store-quality React Native without a Lucknow middleman markup.",
    market:
      "Degree colleges, coaching, and district-scale traders need notices, attendance, and simple commerce. The winning app is the one staff open in a courtyard on mid-range Android, not a dribbble clone.",
    approach:
      "Tight MVP, Play-first, Hindi-capable UI, weekly builds. Same Firebase and navigation stack used in production NCR apps, scoped down so Jaunpur budgets can finish.",
    industries: [
      "Education",
      "Local services",
      "Retail and wholesale",
      "District logistics",
    ],
    faqs: [
      {
        question: "Is Jaunpur too small for a custom app?",
        answer:
          "No. If you have repeating jobs, students, or dealers, a focused app beats WhatsApp chaos. We keep v1 small enough to actually ship.",
      },
      {
        question: "How do we work from Jaunpur with a Ghaziabad developer?",
        answer:
          "Video kickoff, shared Figma or WhatsApp references, GitHub for code, Play Console for builds. Distance is not the bottleneck — scope is.",
      },
    ],
    nearby: ["varanasi", "prayagraj", "bhadohi", "azamgarh", "lucknow"],
    geo: { lat: 25.746, lng: 82.6837 },
  },
  {
    slug: "ayodhya",
    name: "Ayodhya",
    state: "Uttar Pradesh",
    region: "Awadh",
    aliases: ["Faizabad"],
    tagline: "Tourism and hospitality apps for a rapidly changing Ayodhya.",
    metaTitle: "React Native Developer in Ayodhya | Tourism Mobile Apps",
    metaDescription:
      "Hire a React Native developer for Ayodhya. Mobile apps for hospitality, pilgrimage services, and local business — iOS & Android with Hindi-ready UI.",
    intro:
      "Ayodhya’s visitor graph changed in a few years. Hotels, transport, and local services now need software that scales on festival weeks without forgetting the rest of the calendar.",
    market:
      "Stay operators, guides, and food brands need booking, staff chat, and guest information. Nearby Faizabad businesses ride the same wave. I treat this as hospitality plus operations — not a gimmick app.",
    approach:
      "Launch a thin booking or staff app before peak dates. Use push, simple auth, and crash reporting. Remote from Ghaziabad; Lucknow is the nearest large IT neighbour for your other vendors.",
    industries: [
      "Hospitality",
      "Pilgrim services",
      "Local transport",
      "Food and retail",
    ],
    faqs: [
      {
        question: "Can you ship before a festival rush in Ayodhya?",
        answer:
          "If we lock a small scope early, yes. We will not pretend a full marketplace fits in two weeks. A staff + booking MVP can.",
      },
      {
        question: "Do you still mention Faizabad?",
        answer:
          "Yes. Many searches and businesses still use Faizabad. The work covers the same twin-city market.",
      },
    ],
    nearby: ["lucknow", "varanasi", "bhadohi", "prayagraj", "jaunpur"],
    geo: { lat: 26.7922, lng: 82.1998 },
  },
  {
    slug: "agra",
    name: "Agra",
    state: "Uttar Pradesh",
    region: "Braj / Uttar Pradesh",
    aliases: ["Taj city"],
    tagline: "Hospitality and heritage-business apps for Agra.",
    metaTitle: "React Native Developer in Agra | Tourism iOS & Android",
    metaDescription:
      "Hire a React Native developer in Agra. Mobile apps for hotels, guides, handicrafts, and local startups near the Taj — Firebase, bilingual UI, store publishing.",
    intro:
      "Agra lives on visitors and on the businesses that serve them. I build mobile apps hotels, handicraft exporters, and local operators can run when the Taj corridor is at peak and when it is not.",
    market:
      "Guides, petha and leather exporters, and hotel groups need booking, catalogs, and staff coordination. Guests are on iPhone; staff are on Android. React Native is the honest way to serve both.",
    approach:
      "Bilingual-ready UI, image-heavy catalogs that still load on hotel Wi-Fi, and store listings that look credible to foreign guests. Delivery is remote IST from Ghaziabad — closer than a Bengaluru vendor, same production bar.",
    industries: [
      "Hotels and homestays",
      "Handicrafts and leather",
      "Guides and experiences",
      "Local D2C",
    ],
    faqs: [
      {
        question: "Can an Agra hotel get a branded guest app?",
        answer:
          "Yes. Start with stay info, concierge chat, and upsells. We publish to both stores so international guests can install before arrival.",
      },
      {
        question: "Do you work with Agra exporters on catalog apps?",
        answer:
          "Yes. Photo-heavy catalogs, enquiry forms, and dealer logins are a common first product — similar to other MSME apps in UP.",
      },
    ],
    nearby: ["mathura", "mainpuri", "etawah", "delhi-ncr", "ghaziabad"],
    geo: { lat: 27.1767, lng: 78.0081 },
  },
  {
    slug: "mathura",
    name: "Mathura",
    state: "Uttar Pradesh",
    region: "Braj",
    aliases: ["Vrindavan", "Braj"],
    tagline: "Pilgrimage and local-commerce apps for Mathura–Vrindavan.",
    metaTitle: "React Native Developer in Mathura | Vrindavan Mobile Apps",
    metaDescription:
      "Hire a React Native developer for Mathura and Vrindavan. iOS & Android apps for ashrams, hotels, and Braj businesses — Hindi-ready UI and store releases.",
    intro:
      "Mathura–Vrindavan is faith, footfall, and small enterprise. I build apps that help stays, trusts, and local brands coordinate people without turning the product into noise.",
    market:
      "Dharamshalas, hotels, and prasad or handicraft sellers need bookings, donations UX (handled by your payment partner), and staff tools. Festival spikes are the load test; we plan for them.",
    approach:
      "Respectful, fast UI; no fake spiritual AI. If you want Q&A, we constrain it like PocketLaw was constrained — domain-locked, not a chatbot that invents scripture.",
    industries: [
      "Hospitality",
      "Trust and community ops",
      "Local retail",
      "Experience booking",
    ],
    faqs: [
      {
        question: "Do you cover Vrindavan as well as Mathura?",
        answer:
          "Yes. It is one Braj market for this work. One app can serve both geographies if your operations do.",
      },
      {
        question: "Can NCR tourists install the app before they travel?",
        answer:
          "That is the point of dual-store publishing. We help with listing copy in English and Hindi.",
      },
    ],
    nearby: ["agra", "delhi-ncr", "faridabad", "ghaziabad", "mainpuri"],
    geo: { lat: 27.4924, lng: 77.6737 },
  },
  {
    slug: "mainpuri",
    name: "Mainpuri",
    state: "Uttar Pradesh",
    region: "Uttar Pradesh",
    aliases: ["Mainpuri district"],
    tagline: "District-scale mobile apps for Mainpuri businesses and services.",
    metaTitle: "React Native Developer in Mainpuri | UP Android & iOS",
    metaDescription:
      "Hire a React Native developer for Mainpuri. Practical iOS & Android apps for local business, education, and services in central UP — Play Store first if you want.",
    intro:
      "Mainpuri is a district HQ market: agriculture, education, and local trade. I build small, serious mobile apps those operators will finish paying for because they actually use them.",
    market:
      "Seed and agri dealers, colleges, and service businesses still run on notebooks and WhatsApp. A job list, attendance, or catalog app on Android is a visible upgrade. iOS is added when your customers need it.",
    approach:
      "Play-first, Hindi UI, training via screen recording. No 12-month “platform.” Neighbouring Etawah, Agra, and Kanpur clients use the same model.",
    industries: [
      "Agri trade",
      "Education",
      "Local services",
      "District retail",
    ],
    faqs: [
      {
        question: "Can Mainpuri businesses afford a custom app?",
        answer:
          "If we cut scope to one workflow, yes. The expensive path is copying a 40-screen NCR product. We will not do that.",
      },
      {
        question: "How do you support after launch?",
        answer:
          "Crashlytics, Play releases, and a simple retainer or hourly bucket. You are not abandoned after the first APK.",
      },
    ],
    nearby: ["etawah", "agra", "kanpur", "lucknow", "ghaziabad"],
    geo: { lat: 27.228, lng: 79.0289 },
  },
  {
    slug: "etawah",
    name: "Etawah",
    state: "Uttar Pradesh",
    region: "Uttar Pradesh",
    aliases: ["Etawa"],
    tagline: "Tourism-adjacent and trade apps for Etawah.",
    metaTitle: "React Native Developer in Etawah | iOS & Android Apps",
    metaDescription:
      "Hire a React Native developer for Etawah. Mobile apps for local business, education, and tourism-adjacent services — Android & iOS from a UP-based engineer.",
    intro:
      "Etawah sits on the Kanpur–Agra belt with its own tourism and agri identity. I build mobile products for local operators who need NCR-quality engineering without NCR agency theatre.",
    market:
      "Safari-adjacent hospitality, colleges, and traders need booking, staff, and catalog tools. Spelling varies (Etawa is common in search); the district market is the same.",
    approach:
      "Short discovery, Play Internal Testing, then a public listing. Field patterns (photos, jobs, GPS) apply when you have staff on the move between Etawah, Mainpuri, and Kanpur.",
    industries: [
      "Hospitality and local tourism",
      "Education",
      "Agri and trade",
      "Staff operations",
    ],
    faqs: [
      {
        question: "I searched Etawa — is this the same city?",
        answer:
          "Yes. Etawah is the official name; Etawa is a common spelling. This page is for that district’s businesses and institutes.",
      },
      {
        question: "Can you integrate with our existing website?",
        answer:
          "Yes, if it has APIs or can add them. Otherwise we start with Firebase and migrate when your web stack is ready.",
      },
    ],
    nearby: ["mainpuri", "kanpur", "agra", "lucknow", "ghaziabad"],
    geo: { lat: 26.7769, lng: 79.0216 },
  },
  {
    slug: "meerut",
    name: "Meerut",
    state: "Uttar Pradesh",
    region: "Delhi NCR fringe",
    aliases: ["Meerut Cantt"],
    tagline: "Sports, industry, and NCR-fringe apps for Meerut.",
    metaTitle: "React Native Developer in Meerut | NCR Fringe Mobile Apps",
    metaDescription:
      "Hire a React Native developer in Meerut. iOS & Android apps for sports goods, industry, and local startups — close to Ghaziabad with full store publishing.",
    intro:
      "Meerut is close enough to NCR to expect Delhi-grade apps and distinct enough to need sports-goods and industrial workflows. I build those products from neighbouring Ghaziabad.",
    market:
      "Sports manufacturers, coaching academies, and western-UP traders want dealer apps and staff tools. Many already sell pan-India; their mobile layer is still a weak website.",
    approach:
      "Same NCR delivery as Ghaziabad clients, with optional in-person kickoff. Catalog, NFC identity, and field-service modules are reuse, not science projects.",
    industries: [
      "Sports goods & academies",
      "Manufacturing",
      "Dealer networks",
      "Education",
    ],
    faqs: [
      {
        question: "Are you closer to Meerut than a Delhi agency?",
        answer:
          "Yes. Vasundhara, Ghaziabad is a practical neighbour. You still get remote Git-based delivery; travel is for workshops, not status meetings.",
      },
      {
        question: "Can you build a dealer app for sports exporters?",
        answer:
          "Yes. Catalogs, order capture, and push notifications are a standard React Native brief.",
      },
    ],
    nearby: ["ghaziabad", "delhi-ncr", "noida", "lucknow", "agra"],
    geo: { lat: 28.9845, lng: 77.7064 },
  },
];

const extraNearbyAliases: Record<string, string> = {
  azamgarh: "jaunpur",
};

export function getCity(slug: string): ServiceCity | undefined {
  return serviceCities.find((city) => city.slug === slug);
}

export function getCityOrAlias(slug: string): ServiceCity | undefined {
  const direct = getCity(slug);
  if (direct) return direct;
  const mapped = extraNearbyAliases[slug];
  return mapped ? getCity(mapped) : undefined;
}

export function getNearbyCities(city: ServiceCity): ServiceCity[] {
  return city.nearby
    .map((slug) => getCity(slug))
    .filter((item): item is ServiceCity => Boolean(item));
}

export const featuredCitySlugs = [
  "ghaziabad",
  "delhi-ncr",
  "mumbai",
  "lucknow",
  "varanasi",
  "bhopal",
  "prayagraj",
  "agra",
] as const;
