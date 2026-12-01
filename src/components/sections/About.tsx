"use client";

import { CheckCircle2 } from "lucide-react";
import { aboutContent, siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Your mobile product partner — from idea to store launch."
            description={aboutContent.intro}
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <div className="space-y-5 lg:col-span-3">
            {aboutContent.story.map((para, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {para}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.28}>
              <p className="border-l-2 border-accent/50 pl-4 text-base font-medium leading-relaxed sm:text-lg">
                {aboutContent.value}
              </p>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-2" delay={0.12}>
            <div className="panel h-full rounded-3xl p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                Why clients hire me
              </p>
              <ul className="mt-5 space-y-3.5">
                {aboutContent.strengths.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-border bg-surface/60 p-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Working with
                </p>
                <p className="mt-1.5 font-medium">{siteConfig.location}</p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Specialty
                </p>
                <p className="mt-1.5 font-medium">{siteConfig.title}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
