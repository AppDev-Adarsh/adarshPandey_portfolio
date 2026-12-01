import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cityPath, getNearbyCities } from "@/data/locations";
import { siteConfig } from "@/data/portfolio";
import { coreServices } from "@/lib/seo";
import { FaqSection } from "@/components/sections/FaqSection";
import { Button } from "@/components/ui/button";
import type { ServiceCity } from "@/types";

export function CityLanding({ city }: { city: ServiceCity }) {
  const nearby = getNearbyCities(city);

  return (
    <>
      <section
        className="relative overflow-hidden pb-16 pt-8 sm:pb-20"
        style={{ background: "var(--hero)" }}
      >
        <div className="pointer-events-none absolute inset-0 grid-mask" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <nav className="text-xs text-muted-foreground" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/locations" className="hover:text-accent">
                  Locations
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-foreground">{city.name}</li>
            </ol>
          </nav>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <MapPin className="size-3.5 text-accent" />
            {city.region} · {city.state}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold sm:text-5xl sm:leading-[1.1]">
            React Native developer in {city.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {city.tagline}
          </p>
          {city.aliases.length ? (
            <p className="mt-3 text-sm text-muted-foreground">
              Also searched as {city.aliases.join(", ")}.
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/#contact">
                Hire for {city.name}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={siteConfig.phoneHref}>Call {siteConfig.phone}</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-3">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Mobile apps for {city.name} businesses
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {city.intro}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {city.market}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {city.approach}
            </p>
          </div>
          <aside className="panel h-fit rounded-3xl p-6 lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Local industries
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {city.industries.map((item) => (
                <li key={item} className="border-b border-border/70 pb-2.5 last:border-0">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Serving {city.name} with IST overlap, GitHub delivery, and App Store /
              Play publishing.
            </p>
          </aside>
        </div>
      </section>

      <section className="relative py-20 sm:py-24">
        <div className="hairline absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            What you can hire in {city.name}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        faqs={city.faqs}
        title={`Hiring a React Native developer in ${city.name}`}
        description={`Practical answers for ${city.name} founders, agencies, and operations teams.`}
      />

      {nearby.length ? (
        <section className="relative pb-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold">Nearby cities</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              The same production React Native practice covers neighbouring markets.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {nearby.map((item) => (
                <Link
                  key={item.slug}
                  href={cityPath(item.slug)}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm hover:border-accent/40 hover:text-accent"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
