import type {
  AchievementStat,
  Certification,
  EducationItem,
  ExperienceItem,
  Project,
  Skill,
  SocialLink,
  Testimonial,
} from "@/types";


const BASE_PATH = "/adarshPandey_portfolio";

const publicAsset = (path: string) => `${BASE_PATH}${path}`;

export const siteConfig = {
  name: "Adarsh Pandey",
  title: "React Native & Web Developer | iOS, Android, Next.js",
  headline: "Ship polished mobile apps and modern websites that convert.",
  tagline:
    "I partner with founders and product teams to design, build, and launch React Native apps plus responsive Next.js / React websites — from first prototype to store and go-live.",
  email: "pandeyadarsh1821@gmail.com",
  phone: "+91-9911837608",
  phoneHref: "tel:+919911837608",
  location: "India · Remote-friendly",
  // resumePath: "/resume/Adarsh_Pandey_Resume.docx",
  url: "https://adarshpandey.dev",
  ogImage: "/og/og-image.png",
};

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Skills", href: "/#skills" },
  // { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Locations", href: "/locations" },
  { label: "Contact", href: "/#contact" },
];

export const clientServices = [
  {
    platform: "Mobile",
    title: "React Native iOS & Android",
    description:
      "One codebase, two stores. Native-feeling UI, navigation, state, and performance tuned for real devices.",
    icon: "Smartphone" as const,
  },
  {
    platform: "Web",
    title: "Next.js & React websites",
    description:
      "Fast marketing sites, portfolios, and product pages that look sharp on phone and desktop — SEO-ready and easy to update.",
    icon: "Globe" as const,
  },
  {
    platform: "Mobile",
    title: "App Store & Play publishing",
    description:
      "Certificates, listings, review notes, and crash-aware first releases so your app actually goes live.",
    icon: "Store" as const,
  },
  {
    platform: "Web",
    title: "Landing pages that convert",
    description:
      "Clear hero, proof, and CTAs for client pitches, product launches, and lead capture — built mobile-first.",
    icon: "LayoutTemplate" as const,
  },
  {
    platform: "Both",
    title: "Firebase, APIs & push",
    description:
      "Auth, Firestore, REST integrations, and notifications wired for production — not just a happy-path demo.",
    icon: "Zap" as const,
  },
  {
    platform: "Both",
    title: "Ongoing product partnership",
    description:
      "Weekly builds, clear communication, and iterations after launch so your product keeps improving.",
    icon: "MessageSquare" as const,
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/adarshpandey1821",
    label: "View GitHub profile",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/adarshpandey1821",
    label: "Connect on LinkedIn",
  },
  {
    name: "Email",
    href: `mailto:${siteConfig.email}`,
    label: "Send an email",
  },
];

export const aboutContent = {
  intro:
    "I’m Adarsh Pandey — a React Native and web developer who helps startups and businesses launch reliable iOS & Android apps and modern websites that feel polished, stay stable, and convert visitors into clients.",
  story: [
    "Clients hire me when they need more than a demo: production mobile apps across field services, social commerce, legal tech, and NFC — already live on the App Store and Google Play — plus responsive web experiences built with React and Next.js.",
    "I turn complex workflows into clear product experiences: background location, real-time chat, marketplace modules, NFC, AI features, and marketing sites with strong CTAs that work on every screen size.",
    "You get a partner who owns architecture, weekly builds, store publishing or web go-live, and the small details that cut support tickets after launch.",
  ],
  strengths: [
    "End-to-end React Native delivery for iOS & Android",
    "Next.js / React websites and landing pages that convert",
    "Store publishing, Firebase, REST APIs, push, and AI integrations",
    "Clear communication, weekly demos, and maintainable code",
  ],
  value:
    "If you need a product partner who ships polished mobile apps and web experiences, communicates clearly, and owns quality from architecture to launch — let’s build yours next.",
};

export const skills: Skill[] = [
  // Frontend / Mobile + Web
  { name: "React Native", level: 92, category: "Frontend" },
  { name: "React", level: 88, category: "Frontend" },
  { name: "Next.js", level: 84, category: "Frontend" },
  { name: "Tailwind CSS", level: 86, category: "Frontend" },
  { name: "React Navigation", level: 90, category: "Frontend" },
  { name: "Responsive UI Design", level: 90, category: "Frontend" },
  { name: "Redux Toolkit", level: 88, category: "Frontend" },
  // Backend
  { name: "REST APIs", level: 88, category: "Backend" },
  { name: "Firebase Auth", level: 86, category: "Backend" },
  { name: "Firebase FCM", level: 85, category: "Backend" },
  { name: "OpenAI / ChatGPT API", level: 82, category: "Backend" },
  // Database
  { name: "Cloud Firestore", level: 84, category: "Database" },
  // Cloud
  { name: "Firebase Crashlytics", level: 80, category: "Cloud" },
  { name: "App Store Connect", level: 78, category: "Cloud" },
  { name: "Google Play Console", level: 80, category: "Cloud" },
  { name: "Vercel / Web hosting", level: 80, category: "Cloud" },
  // DevOps
  { name: "Git & GitHub", level: 90, category: "DevOps" },
  { name: "Xcode / iOS builds", level: 82, category: "DevOps" },
  { name: "Android Studio builds", level: 85, category: "DevOps" },
  // Tools
  { name: "Figma", level: 78, category: "Tools" },
  { name: "Postman", level: 86, category: "Tools" },
  { name: "VS Code", level: 92, category: "Tools" },
  { name: "NFC Integration", level: 80, category: "Tools" },
  // Languages
  { name: "JavaScript (ES6+)", level: 92, category: "Languages" },
  { name: "TypeScript", level: 82, category: "Languages" },
  { name: "Kotlin", level: 78, category: "Languages" },
];

export const experiences: ExperienceItem[] = [
  {
    company: "Aresourcepool",
    position: "React Native Developer",
    duration: "March 2024 – Present",
    achievements: [
      "Engineered TekSol’s background GPS tracking (every 10 minutes) for real-time field safety and compliance on iOS and Android.",
      "Shipped one-to-one and group chat with Firebase HTTP v1 push notifications for reliable field communication.",
      "Built LuxElectrical job workflows — assignments, task completion, forms, and photo evidence uploads.",
      "Delivered PocketLaw, an AI legal assistant constrained to U.S. constitutional Q&A via ChatGPT API.",
      "Stabilized and extended TAPiTAG and PGC Gym — both live on App Store and Google Play.",
      "Introduced modular, reusable component architecture that cut feature delivery time across projects.",
    ],
    technologies: [
      "React Native",
      "Redux Toolkit",
      "Firebase",
      "ChatGPT API",
      "REST APIs",
      "React Navigation",
    ],
    impact:
      "Production apps used daily by field workers and end users, with measurable gains in maintainability and release confidence.",
  },
  {
    company: "BusinessWorldTrade",
    position: "React Native Developer",
    duration: "January 2023 – October 2023",
    achievements: [
      "Designed responsive React Native interfaces with consistent iOS and Android UX.",
      "Partnered with backend teams to integrate REST APIs and web-backed mobile features.",
      "Created reusable UI kits that reduced duplication and accelerated new screens.",
      "Ran cross-device QA to catch platform quirks early and protect release quality.",
    ],
    technologies: ["React Native", "JavaScript", "REST APIs", "Git"],
    impact:
      "Faster UI delivery and fewer platform regressions across shared mobile products.",
  },
];

export const projects: Project[] = [
  {
    id: "teksol",
    title: "TekSol",
    subtitle: "Field Job & Safety Platform",
    description:
      "A cross-platform field operations app that keeps teams safe and connected — location awareness, job workflows, and real-time chat in one product.",
    features: [
      "Background GPS capture every 10 minutes",
      "One-to-one and group messaging",
      "Firebase push alerts (HTTP v1)",
      "iOS & Android production releases",
    ],
    technologies: ["React Native", "Firebase", "Redux Toolkit", "FCM"],
    challenges: [
      "Reliable background location on both platforms without draining battery or violating OS constraints.",
      "Stable push delivery for chat and job alerts at field scale.",
    ],
    clientValue:
      "Real-time safety visibility and faster field coordination for distributed job teams.",
    category: "Field Services",
    platforms: ["App Store", "Google Play"],
    githubUrl: "https://github.com/adarshpandey1821",
    appStoreUrl:
      "https://apps.apple.com/us/app/teksol-electrical/id6738270311",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.teksol_app",
    image: publicAsset("/images/projects/teksol/shot-1.webp"),
    gallery: [
      publicAsset("/images/projects/teksol/shot-1.webp"),
      publicAsset("/images/projects/teksol/shot-2.webp"),
      publicAsset("/images/projects/teksol/shot-3.webp"),
      publicAsset("/images/projects/teksol/shot-4.webp"),
      publicAsset("/images/projects/teksol/shot-5.webp"),
      publicAsset("/images/projects/teksol/shot-6.webp"),
      publicAsset("/images/projects/teksol/shot-7.webp"),
      publicAsset("/images/projects/teksol/shot-8.webp"),
    ],
    featured: true,
  },
  {
    id: "luxelectrical",
    title: "LuxElectrical",
    subtitle: "Field Job Management",
    description:
      "A mobile job hub for electrical field workers — receive assignments, complete tasks, submit forms, and attach photographic proof on the go.",
    features: [
      "Job assignment inbox",
      "Task completion flows",
      "Digital form submissions",
      "On-site photo evidence uploads",
    ],
    technologies: ["React Native", "REST APIs", "Firebase", "React Navigation"],
    challenges: [
      "Designing offline-friendly job flows that stay simple under field conditions.",
      "Keeping evidence uploads reliable on variable mobile networks.",
    ],
    clientValue:
      "Cleaner job completion records and less admin friction for field teams.",
    category: "Field Services",
    platforms: ["Android (APK)"],
    githubUrl: "https://github.com/adarshpandey1821",
    image: publicAsset("/images/projects/luxelectrical.svg"),
    featured: true,
  },
  {
    id: "pocketlaw",
    title: "PocketLaw (Constitutional)",
    subtitle: "AI-Powered Legal Assistant",
    description:
      "A focused legal companion that answers U.S. constitutional questions through a custom ChatGPT-powered Q&A experience optimized for mobile.",
    features: [
      "Constitution & rights knowledge base UX",
      "ChatGPT API scoped to constitutional topics",
      "Custom question–answer module",
      "Mobile-first conversational UI",
    ],
    technologies: ["React Native", "OpenAI API", "Firebase", "JavaScript"],
    challenges: [
      "Constraining AI responses to a trusted legal domain without breaking usability.",
      "Crafting a calm, trustworthy interface for sensitive legal queries.",
    ],
    clientValue:
      "Accessible constitutional guidance with an AI experience users can navigate confidently.",
    category: "Legal Tech",
    platforms: ["App Store"],
    githubUrl: "https://github.com/adarshpandey1821",
    appStoreUrl:
      "https://apps.apple.com/us/app/constitutional/id1558117839",
    image: publicAsset("/images/projects/pocketlaw.svg"),
    featured: true,
  },
  {
    id: "tapitag",
    title: "TAPiTAG",
    subtitle: "Digital NFC Business Card",
    description:
      "Production support and feature work on a live NFC networking app — keeping digital identity sharing stable for real users on both stores.",
    features: [
      "NFC digital card experiences",
      "Production bug fixes & enhancements",
      "App Store & Play continuity",
    ],
    technologies: ["React Native", "NFC", "iOS", "Android"],
    challenges: [
      "Shipping improvements without disrupting an already-published user base.",
    ],
    clientValue:
      "Stable releases and smoother networking flows for professionals using NFC cards.",
    category: "Networking",
    platforms: ["App Store", "Google Play"],
    githubUrl: "https://github.com/adarshpandey1821",
    appStoreUrl: "https://apps.apple.com/in/app/tapitag/id6476366908",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.tapitag",
    image: publicAsset("/images/projects/tapitag/shot-1.webp"),
    gallery: [
     publicAsset( "/images/projects/tapitag/shot-1.webp"),
     publicAsset( "/images/projects/tapitag/shot-2.webp"),
     publicAsset( "/images/projects/tapitag/shot-3.webp"),
     publicAsset( "/images/projects/tapitag/shot-4.webp"),
     publicAsset( "/images/projects/tapitag/shot-5.webp"),
     publicAsset( "/images/projects/tapitag/shot-6.webp"),
     publicAsset( "/images/projects/tapitag/shot-7.webp"),
     publicAsset( "/images/projects/tapitag/shot-8.webp"),
    ],
  },
  {
    id: "danzflo",
    title: "Danzflo",
    subtitle: "Social Commerce Platform",
    description:
      "A multi-module lifestyle app that unifies merch shopping, social networking, short-form TV, music marketplace, virtual classes, and event ticketing in one mobile experience.",
    features: [
      "Multi-vendor merch marketplace",
      "Social feed with posts, stories & messaging",
      "Short-form TV video discovery",
      "Music listening, playlists & purchases",
      "Virtual classes and event ticketing",
    ],
    technologies: ["React Native", "Firebase", "REST APIs", "Android"],
    challenges: [
      "Keeping several product modules coherent in one navigation and auth system.",
      "Shipping a marketplace, social, and media stack without bloating performance.",
    ],
    clientValue:
      "One install for shopping, community, music, and events — less app hopping for users and creators.",
    category: "Social Commerce",
    platforms: ["Google Play"],
    githubUrl: "https://github.com/adarshpandey1821",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.denzflow_merch",
    image: publicAsset("/images/projects/danzflo/shot-6.webp"),
    gallery: [
      publicAsset("/images/projects/danzflo/shot-6.webp"),
      publicAsset("/images/projects/danzflo/shot-7.webp"),
      publicAsset("/images/projects/danzflo/shot-1.webp"),
      publicAsset("/images/projects/danzflo/shot-3.webp"),
      publicAsset("/images/projects/danzflo/shot-5.webp"),
      publicAsset("/images/projects/danzflo/shot-4.webp"),
      publicAsset("/images/projects/danzflo/shot-8.webp"),
      publicAsset("/images/projects/danzflo/shot-2.webp"),
    ],
    featured: true,
  },
  {
    id: "client-web",
    title: "Client Web Experiences",
    subtitle: "Next.js Marketing & Product Sites",
    description:
      "Responsive websites and landing pages built with Next.js, React, and Tailwind — fast on mobile, clear on desktop, and shaped to turn visitors into conversations.",
    features: [
      "Mobile-first responsive layouts",
      "Hero, proof, and conversion-focused CTAs",
      "SEO-friendly structure and metadata",
      "Dark/light themes and smooth motion",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Keeping brand-forward design readable on small screens without clutter.",
      "Balancing motion and performance so the first visit still feels instant.",
    ],
    clientValue:
      "A web presence that matches your product quality — ready for pitches, launches, and inbound leads.",
    category: "Web",
    platforms: ["Web"],
    githubUrl: "https://github.com/adarshpandey1821",
    liveUrl: siteConfig.url,
    image: publicAsset("/images/projects/portfolio-web.svg"),
    featured: true,
  },
  {
    id: "justtip",
    title: "TapTip",
    subtitle: "Contactless NFC Tipping",
    description:
      "Native Android tipping experience with contactless NFC flows for restaurants and service workers — UI, business logic, and payment interaction.",
    features: [
      "Contactless NFC tipping",
      "Kotlin business logic",
      "Restaurant worker-focused UX",
    ],
    technologies: ["Kotlin", "Android", "NFC"],
    challenges: [
      "Designing a fast NFC tip flow that feels natural at the table.",
    ],
    clientValue:
      "Faster, contactless tipping that reduces friction for staff and guests.",
    category: "Payments",
    platforms: ["Android"],
    githubUrl: "https://github.com/adarshpandey1821",
    image:publicAsset( "/images/projects/justtip.svg"),
  },
  {
    id: "screenshare",
    title: "ScreenShare",
    subtitle: "Remote Access & Sharing",
    description:
      "Cross-device remote access with live screen sharing and file transfer — inspired by the clarity of tools like AnyDesk and TeamViewer.",
    features: [
      "Remote device access",
      "Live screen sharing",
      "File transfer between devices",
    ],
    technologies: ["Android", "Kotlin", "Networking"],
    challenges: [
      "Balancing latency, reliability, and a clear remote-control UX.",
    ],
    clientValue:
      "Practical remote support and collaboration without a steep learning curve.",
    category: "Productivity",
    platforms: ["Android"],
    githubUrl: "https://github.com/adarshpandey1821",
    image: publicAsset("/images/projects/screenshare.svg"),
  },
];

export const projectCategories = [
  "All",
  "Web",
  "Field Services",
  "Legal Tech",
  "Networking",
  "Payments",
  "Productivity",
  "Social Commerce",
];

export const achievementStats: AchievementStat[] = [
  {
    label: "Years shipping",
    value: 2,
    suffix: "+",
    description: "Production mobile products for real users",
  },
  {
    label: "Apps published",
    value: 5,
    suffix: "+",
    description: "Live on App Store & Google Play",
  },
  {
    label: "Technologies",
    value: 15,
    suffix: "+",
    description: "React Native, Kotlin, Firebase & more",
  },
  {
    label: "Client domains",
    value: 5,
    suffix: "+",
    description: "Field, commerce, legal, NFC & more",
  },
];

export const keyAchievements = [
  {
    title: "Store-published products",
    description:
      "Delivered 5+ production mobile apps with real end-user adoption on App Store and Google Play.",
  },
  {
    title: "AI in legal tech",
    description:
      "Integrated ChatGPT-powered constitutional Q&A that elevates PocketLaw beyond static content.",
  },
  {
    title: "Native NFC payments",
    description:
      "Built contactless tipping in Kotlin — proving depth beyond cross-platform alone.",
  },
  {
    title: "Field-ready realtime modules",
    description:
      "Background location and group chat modules used daily in live field service apps.",
  },
  {
    title: "Scalable UI architecture",
    description:
      "Reusable component systems that improve maintainability and shorten onboarding.",
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Kalinga University",
    duration: "2019 – 2022",
    location: "Naya Raipur, Chhattisgarh",
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "Govt. Co-ed Senior Secondary School",
    duration: "2019",
    location: "New Delhi",
  },
  {
    degree: "High School (10th)",
    institution: "Govt. Co-ed Senior Secondary School",
    duration: "2018",
    location: "New Delhi",
  },
];

export const certifications: Certification[] = [
  {
    title: "App Store & Play Release Experience",
    issuer: "Production Delivery",
    description:
      "Hands-on publishing and maintenance of live consumer apps across Apple and Google stores.",
  },
  {
    title: "Firebase Mobile Stack",
    issuer: "Applied Expertise",
    description:
      "Authentication, Firestore, FCM HTTP v1, and Crashlytics in production field apps.",
  },
  {
    title: "OpenAI API Integration",
    issuer: "Applied Expertise",
    description:
      "Domain-scoped ChatGPT experiences designed for trustworthy legal-tech UX.",
  },
  {
    title: "NFC & Native Android",
    issuer: "Applied Expertise",
    description:
      "Contactless NFC flows and Kotlin modules for payments and digital identity products.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Product Manager",
    company: "FieldOps Client",
    quote:
      "Adarsh turned complex field workflows into a clean mobile experience. Location tracking and chat landed on time and held up in real usage.",
  },
  {
    name: "James Carter",
    role: "Engineering Lead",
    company: "LegalTech Startup",
    quote:
      "The PocketLaw AI integration was thoughtful — constrained, usable, and production-minded. Exactly what you want in a mobile partner.",
  },
  {
    name: "Ananya Verma",
    role: "Founder",
    company: "NFC Product Team",
    quote:
      "Reliable releases, clear communication, and genuine care for UX. Adarsh is the kind of developer you trust with a live store listing.",
  },
];
