import Link from "next/link";
import { Mail } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/data/portfolio";
import { cityPath, featuredCitySlugs, getCity } from "@/data/locations";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";

const icons = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Email: Mail,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/" className="font-display text-xl font-bold">
            {siteConfig.name}
            <span className="text-accent">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            React Native and web partner for founders who need store-ready apps
            and conversion-focused websites — clear delivery, real results.
          </p>
          <div className="mt-5 flex gap-2">
            {socialLinks.map((s) => {
              const Icon = icons[s.name as keyof typeof icons] ?? Mail;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                >
                  <Icon className="size-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Navigate
          </p>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm hover:text-accent">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/hire-react-native-developer" className="text-sm hover:text-accent">
                Hire me
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Cities
          </p>
          <ul className="mt-4 space-y-2">
            {featuredCitySlugs
              .map((slug) => getCity(slug))
              .filter((city): city is NonNullable<typeof city> => Boolean(city))
              .slice(0, 8)
              .map((city) => (
                <li key={city.slug}>
                  <Link href={cityPath(city.slug)} className="text-sm hover:text-accent">
                    {city.name}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/locations" className="text-sm hover:text-accent">
                All cities
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Let’s work
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Available for client projects — MVP to store launch and beyond.
          </p>
          <Button asChild className="mt-4">
            <Link href="/#contact">Start a project</Link>
          </Button>
          {/* Resume CTA hidden for client-pitch mode
          <Button asChild className="mt-4" variant="secondary">
            <a href={siteConfig.resumePath} download>
              <Download />
              Download Resume
            </a>
          </Button>
          */}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-5 text-xs text-muted-foreground sm:px-6">
          <p className="text-center">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
