import { projects, siteConfig, socialLinks } from "@/data/portfolio";
import { serviceCities } from "@/data/locations";
import type { FaqItem, ServiceCity } from "@/types";

export const seo = {
  title: "Adarsh Pandey | React Native & Web Developer | iOS, Android, Next.js",
  description:
    "Hire Adarsh Pandey to build production React Native apps and modern Next.js websites — store-ready mobile and conversion-focused web for startups and businesses across India.",
  keywords: [
    "hire React Native developer India",
    "React Native developer",
    "Next.js developer India",
    "React web developer",
    "iOS Android app developer",
    "mobile app developer India",
    "freelance React Native developer",
    "App Store Google Play developer",
    "Firebase mobile developer",
    "NFC app developer India",
    "landing page developer",
    "portfolio website developer",
    "Adarsh Pandey developer",
    "React Native freelancer Mumbai",
    "mobile app developer Lucknow",
    "React Native developer Delhi NCR",
    "app developer Varanasi",
    "mobile app developer Bhopal",
  ],
};

export const coreServices = [
  {
    title: "React Native iOS & Android",
    description:
      "One codebase, two stores. Navigation, Redux Toolkit, and UI that feels native on iPhone and mid-range Android.",
  },
  {
    title: "Next.js & React websites",
    description:
      "Marketing sites, portfolios, and product pages that are fast, mobile-first, and ready to convert visitors.",
  },
  {
    title: "App Store & Play publishing",
    description:
      "Certificates, listings, review notes, crash-free first releases, and follow-up updates after you go live.",
  },
  {
    title: "Landing pages that convert",
    description:
      "Clear heroes, social proof, and CTAs for pitches and launches — tuned for phone and desktop.",
  },
  {
    title: "Firebase, chat & push",
    description:
      "Auth, Firestore, FCM HTTP v1, and in-app messaging that already run in production field apps.",
  },
  {
    title: "AI-assisted product features",
    description:
      "Domain-locked ChatGPT experiences instead of unbounded chatbots — on mobile or web.",
  },
];

const sameAs = socialLinks
  .filter((link) => link.name !== "Email")
  .map((link) => link.href);

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const personId = `${siteConfig.url}/#person`;
const serviceId = `${siteConfig.url}/#service`;
const websiteId = `${siteConfig.url}/#website`;
const portfolioId = `${siteConfig.url}/#portfolio`;

const postalAddress = {
  "@type": "PostalAddress",
  addressCountry: "IN",
};

export function siteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        jobTitle: "React Native & Web Developer",
        description: seo.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        address: postalAddress,
        homeLocation: {
          "@type": "Place",
          name: "India",
        },
        sameAs,
        knowsAbout: [
          "React Native",
          "React",
          "Next.js",
          "TypeScript",
          "iOS app development",
          "Android app development",
          "Firebase",
          "NFC",
          "Kotlin",
          "Tailwind CSS",
          "App Store",
          "Google Play",
          "Landing page development",
        ],
        worksFor: { "@id": serviceId },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: "Adarsh Pandey — React Native & Web Development",
        url: siteConfig.url,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        priceRange: "$$",
        address: postalAddress,
        areaServed: [
          { "@type": "Country", name: "India" },
          ...serviceCities.map((city) => ({
            "@type": "City",
            name: city.name,
            containedInPlace: {
              "@type": "State",
              name: city.state,
            },
          })),
        ],
        serviceType: [
          "React Native development",
          "iOS app development",
          "Android app development",
          "Next.js website development",
          "React web development",
          "Mobile app publishing",
          "Landing page design",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Mobile and web product services",
          itemListElement: coreServices.map((service, index) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
            position: index + 1,
          })),
        },
        founder: { "@id": personId },
        employee: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        description: seo.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": portfolioId,
        name: "Selected work by Adarsh Pandey",
        description:
          "Production mobile apps and web experiences shipped for clients.",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          description: project.description,
          url: project.playStoreUrl || project.appStoreUrl || project.liveUrl || `${siteConfig.url}/#projects`,
        })),
      },
    ],
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function cityServiceJsonLd(city: ServiceCity) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `React Native Developer in ${city.name}`,
    url: `${siteConfig.url}/react-native-developer/${city.slug}`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    description: city.metaDescription,
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: { "@type": "State", name: city.state },
      geo: {
        "@type": "GeoCoordinates",
        latitude: city.geo.lat,
        longitude: city.geo.lng,
      },
    },
    provider: { "@id": personId },
    brand: { "@id": personId },
  };
}

export function homePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}/#webpage`,
    url: siteConfig.url,
    name: seo.title,
    description: seo.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteConfig.url}${siteConfig.ogImage}`,
    },
    inLanguage: "en-IN",
  };
}
