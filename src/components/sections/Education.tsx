"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Foundations that support the craft."
            description="Formal computer applications education paired with continuous product delivery."
          />
        </Reveal>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-border">
          {education.map((item, i) => (
            <Reveal key={`${item.degree}-${item.duration}`} delay={i * 0.08}>
              <article className="relative grid gap-3 pl-12 sm:grid-cols-[160px_1fr] sm:gap-8">
                <div className="absolute left-0 top-1 flex size-8 items-center justify-center rounded-full border border-accent/40 bg-background text-accent">
                  <GraduationCap className="size-3.5" />
                </div>
                <p className="text-sm font-semibold text-accent">{item.duration}</p>
                <div className="panel panel-lift rounded-3xl p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold">{item.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.institution}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
