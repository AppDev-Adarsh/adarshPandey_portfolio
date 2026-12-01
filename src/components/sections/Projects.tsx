"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ExternalLink, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { projectCategories, projects } from "@/data/portfolio";
import type { Project } from "@/types";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { GitHubIcon } from "@/components/shared/SocialIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function platformHref(project: Project, platform: string) {
  if (platform.includes("App Store") && project.appStoreUrl) {
    return project.appStoreUrl;
  }
  if (platform.includes("Google Play") && project.playStoreUrl) {
    return project.playStoreUrl;
  }
  return undefined;
}

function ProjectPreview({ project }: { project: Project }) {
  const shots = project.gallery?.length ? project.gallery : [project.image];
  const isPhone = Boolean(project.gallery?.length);
  const [index, setIndex] = useState(0);
  const current = shots[index] ?? project.image;

  // Keep a 4-wide window that always includes the active screenshot
  const thumbStart =
    shots.length <= 4
      ? 0
      : Math.min(Math.max(index - 1, 0), shots.length - 4);
  const thumbs = shots
    .slice(thumbStart, thumbStart + 4)
    .map((src, offset) => ({ src, i: thumbStart + offset }));

  function prev() {
    setIndex((i) => (i - 1 + shots.length) % shots.length);
  }
  function next() {
    setIndex((i) => (i + 1) % shots.length);
  }

  if (!isPhone) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-card-solid">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#03050a]/90 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
          {project.platforms.map((p) => {
            const href = platformHref(project, p);
            return href ? (
              <a
                key={p}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
              >
                <Badge>{p}</Badge>
              </a>
            ) : (
              <Badge key={p}>{p}</Badge>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_center,rgba(62,240,176,0.08),transparent_60%),#070b12]">
      <div className="absolute left-3 top-3 z-20 flex flex-wrap gap-2">
        {project.platforms.map((p) => {
          const href = platformHref(project, p);
          return href ? (
            <a
              key={p}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              <Badge>{p}</Badge>
            </a>
          ) : (
            <Badge key={p}>{p}</Badge>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-4 px-4 pb-5 pt-12 sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:pb-6 sm:pt-14">
        {/* Hero phone — centered & larger on mobile; side layout from sm up */}
        <div className="relative w-[48%] max-w-[200px] shrink-0 rounded-[1.55rem] bg-gradient-to-b from-white/15 to-white/5 p-[3px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] sm:w-[38%] sm:max-w-[168px]">
          <div className="overflow-hidden rounded-[1.4rem] bg-black ring-1 ring-black/40">
            {/*
              Use a plain img for the hero phone. next/image srcset can fail to
              pick a candidate inside the Reveal opacity animation, leaving a
              black frame while thumbnails (smaller sizes) still load.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current}
              src={current}
              alt={`${project.title} screenshot ${index + 1}`}
              width={720}
              height={1560}
              className="h-auto w-full"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>

        {/* Thumbnail strip + controls — stacked under phone on mobile */}
        <div className="flex w-full min-w-0 flex-1 flex-col justify-center gap-3">
          <div className="flex items-stretch justify-center gap-2 sm:justify-start">
            {thumbs.map(({ src, i }) => (
              <button
                key={src}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "relative w-[22%] max-w-[88px] overflow-hidden rounded-2xl border bg-black/40 transition-all sm:max-w-none sm:w-[23%]",
                  i === index
                    ? "border-accent/55 opacity-100 ring-1 ring-accent/35"
                    : "border-white/10 opacity-65 hover:opacity-100"
                )}
                aria-label={`Show screenshot ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              >
                <Image
                  src={src}
                  alt=""
                  width={720}
                  height={1560}
                  className="h-auto w-full"
                  sizes="96px"
                />
              </button>
            ))}
          </div>

          {shots.length > 1 ? (
            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="size-4" />
              </button>
              <div className="flex gap-1.5">
                {shots.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === index ? "w-5 bg-accent" : "w-1.5 bg-white/35"
                    )}
                    aria-label={`Go to screenshot ${i + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={next}
                className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
                aria-label="Next screenshot"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function liveLabel(url?: string) {
  if (!url || url === "#") return null;
  if (url.includes("play.google.com")) return "Google Play";
  if (url.includes("apps.apple.com")) return "App Store";
  return "Live site";
}

function storeLinks(project: Project) {
  const links: { label: string; href: string }[] = [];
  if (project.appStoreUrl) {
    links.push({ label: "App Store", href: project.appStoreUrl });
  }
  if (project.playStoreUrl) {
    links.push({ label: "Google Play", href: project.playStoreUrl });
  }
  if (links.length === 0 && project.liveUrl && project.liveUrl !== "#") {
    const label = liveLabel(project.liveUrl);
    if (label) links.push({ label, href: project.liveUrl });
  }
  return links;
}

export function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [category, query]);

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Apps and web experiences already in the wild."
            description="Store-published mobile products plus modern web builds — field ops, social commerce, NFC, legal tech, and client-facing sites."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tech…"
                className="pl-10"
                aria-label="Search projects"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all",
                    category === cat
                      ? "border-accent/40 bg-accent-soft text-accent"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {filtered.map((project, i) => {
            const stores = storeLinks(project);
            return (
              <Reveal key={project.id} delay={Math.min(i * 0.06, 0.28)}>
                <article className="panel panel-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem]">
                  <ProjectPreview project={project} />

                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.features.slice(0, 3).map((f) => (
                        <li
                          key={f}
                          className="pl-3 text-sm text-muted-foreground before:mr-2 before:text-accent before:content-['·']"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 text-sm text-muted-foreground">
                      {project.challenges[0]}
                    </p>

                    <p className="mt-5 rounded-2xl border border-accent/15 bg-accent-soft/50 px-4 py-3 text-sm">
                      <span className="font-semibold text-accent">Client value: </span>
                      {project.clientValue}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((t) => (
                        <Badge key={t} variant="secondary">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {project.githubUrl ? (
                        <Button asChild variant="secondary" size="sm">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <GitHubIcon />
                            GitHub
                          </a>
                        </Button>
                      ) : null}
                      {stores.length > 0 ? (
                        stores.map((store) => (
                          <Button key={store.href} asChild size="sm">
                            <a
                              href={store.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink />
                              {store.label}
                            </a>
                          </Button>
                        ))
                      ) : (
                        <Button asChild size="sm" variant="outline">
                          <a href="#contact">Request demo</a>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="mt-10 text-center text-muted-foreground">
            No projects match your filters.
          </p>
        ) : null}
      </div>
    </section>
  );
}
