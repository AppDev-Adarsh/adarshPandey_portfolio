import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { cityPath, serviceCities } from "@/data/locations";
import { siteConfig } from "@/data/portfolio";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: {
    absolute: "React Native Developer across India | Cities we serve | Adarsh Pandey",
  },
  description:
    "Hire a React Native and web developer for Ghaziabad, Delhi NCR, Mumbai, Lucknow, Prayagraj, Varanasi, Bhadohi, Mirzapur, Jaunpur, Agra, Etawah, Mainpuri, Bhopal and more.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "React Native & web developer — service cities in India",
    description:
      "Production iOS & Android apps and modern websites for Delhi NCR, Uttar Pradesh, Mumbai, Bhopal and neighbouring markets.",
    url: "/locations",
    locale: "en_IN",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Adarsh Pandey — service cities across India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "React Native & web developer — service cities in India",
    description:
      "Production iOS & Android apps and modern websites across India.",
    images: [siteConfig.ogImage],
  },
};

const groups = [
  {
    title: "Delhi NCR",
    slugs: [
      "ghaziabad",
      "delhi-ncr",
      "new-delhi",
      "noida",
      "gurugram",
      "faridabad",
      "greater-noida",
      "meerut",
    ],
  },
  {
    title: "Uttar Pradesh",
    slugs: [
      "lucknow",
      "kanpur",
      "prayagraj",
      "varanasi",
      "bhadohi",
      "mirzapur",
      "jaunpur",
      "ayodhya",
      "agra",
      "mathura",
      "mainpuri",
      "etawah",
    ],
  },
  {
    title: "Mumbai, Pune & Bhopal",
    slugs: ["mumbai", "pune", "bhopal"],
  },
] as const;

export default function LocationsPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <section
        className="relative overflow-hidden pb-16 pt-8"
        style={{ background: "var(--hero)" }}
      >
        <div className="pointer-events-none absolute inset-0 grid-mask" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            Service areas
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold sm:text-5xl sm:leading-[1.1]">
            React Native developer for Ghaziabad, Delhi NCR and cities across India
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            One senior mobile engineer — available remotely for founders in
            Mumbai, Lucknow, Prayagraj, Varanasi, Bhadohi, Mirzapur, Jaunpur,
            Agra, Etawah, Mainpuri, Bhopal and neighbouring markets.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/hire-react-native-developer">Hire React Native developer</Link>
          </Button>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-20 sm:px-6">
        {groups.map((group) => {
          const cities = group.slugs
            .map((slug) => serviceCities.find((city) => city.slug === slug))
            .filter((city): city is NonNullable<typeof city> => Boolean(city));
          return (
            <section key={group.title}>
              <h2 className="font-display text-2xl font-bold">{group.title}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={cityPath(city.slug)}
                    className="panel panel-lift rounded-2xl p-5"
                  >
                    <p className="text-xs uppercase tracking-[0.16em] text-accent">
                      {city.state}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold">{city.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {city.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
