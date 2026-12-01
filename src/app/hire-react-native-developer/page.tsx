import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/sections/FaqSection";
import { homeFaqs } from "@/data/locations";
import { siteConfig } from "@/data/portfolio";
import { breadcrumbJsonLd, coreServices, faqJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute:
      "Hire React Native & Web Developer in India | iOS, Android, Next.js | Adarsh Pandey",
  },
  description:
    "Hire Adarsh Pandey for production React Native apps and Next.js websites. Freelance or contract iOS, Android, and web delivery across India.",
  keywords: [
    "hire React Native developer India",
    "hire Next.js developer India",
    "freelance React Native developer",
    "hire iOS Android developer",
    "hire mobile app developer India",
  ],
  alternates: { canonical: "/hire-react-native-developer" },
  openGraph: {
    title: "Hire React Native & Web Developer in India | Adarsh Pandey",
    description:
      "Production iOS & Android apps, Next.js websites, Firebase, NFC, AI features, and store publishing.",
    url: "/hire-react-native-developer",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Hire Adarsh Pandey — React Native & Web Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire React Native & Web Developer in India | Adarsh Pandey",
    description:
      "Production iOS & Android apps, Next.js websites, Firebase, NFC, and store publishing.",
    images: [siteConfig.ogImage],
  },
};

const reasons = [
  "Live App Store and Google Play apps, not only prototypes",
  "Field GPS, Firebase chat, NFC, and scoped AI already in production",
  "IST hours — same-day overlap with Indian teams",
  "One owner from architecture to store listing",
];

export default function HirePage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Hire", path: "/hire-react-native-developer" },
        ])}
      />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <section
        className="relative overflow-hidden pb-16 pt-8"
        style={{ background: "var(--hero)" }}
      >
        <div className="pointer-events-none absolute inset-0 grid-mask" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Hire
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold sm:text-5xl sm:leading-[1.1]">
            Hire a React Native developer who ships to the stores
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Freelance or contract. Remote-friendly delivery for product teams and
            businesses in Delhi NCR, Mumbai, Lucknow, Prayagraj, Varanasi, Bhopal,
            Agra, and cities across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/#contact">Start a project</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Why teams hire Adarsh
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason} className="panel flex gap-3 rounded-2xl p-4 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                {reason}
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreServices.map((service) => (
              <article key={service.title} className="panel rounded-2xl p-5">
                <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={homeFaqs}
        title="Hiring FAQs"
        description="Scope, remote delivery, and which Indian cities this practice covers."
      />
    </PageShell>
  );
}
