import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { CityLanding } from "@/components/sections/CityLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import { cityPath, getCity, serviceCities } from "@/data/locations";
import { breadcrumbJsonLd, cityServiceJsonLd, faqJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return serviceCities.map((city) => ({ city: city.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};

  const path = cityPath(city.slug);
  return {
    title: { absolute: city.metaTitle },
    description: city.metaDescription,
    keywords: [
      `React Native developer ${city.name}`,
      `mobile app developer ${city.name}`,
      `iOS Android developer ${city.name}`,
      ...city.aliases.map((alias) => `app developer ${alias}`),
    ],
    alternates: { canonical: path },
    openGraph: {
      title: city.metaTitle,
      description: city.metaDescription,
      url: path,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: city.metaTitle,
      description: city.metaDescription,
    },
  };
}

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const path = cityPath(city.slug);

  return (
    <PageShell>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
          { name: city.name, path },
        ])}
      />
      <JsonLd data={faqJsonLd(city.faqs)} />
      <JsonLd data={cityServiceJsonLd(city)} />
      <CityLanding city={city} />
    </PageShell>
  );
}
