import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  cityPath,
  featuredCitySlugs,
  getCity,
  serviceCities,
} from "@/data/locations";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

export function ServiceAreas() {
  const featured = featuredCitySlugs
    .map((slug) => getCity(slug))
    .filter((city): city is NonNullable<typeof city> => Boolean(city));

  return (
    <section id="locations" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Service areas"
          title="Visible where Indian founders actually search."
          description="Remote-friendly React Native delivery for teams across Delhi NCR, Mumbai, Lucknow, Prayagraj, Varanasi, Bhadohi, Bhopal, Agra, and neighbouring cities."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((city) => (
            <Link
              key={city.slug}
              href={cityPath(city.slug)}
              className="panel panel-lift rounded-2xl p-5"
            >
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent">
                <MapPin className="size-3.5" />
                {city.region}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold">{city.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {city.tagline}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {serviceCities.map((city) => (
            <Link
              key={city.slug}
              href={cityPath(city.slug)}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
            >
              {city.name}
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Button asChild variant="secondary">
            <Link href="/locations">All cities & service areas</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
