"use client";

import { Award, Cloud, Cpu, Smartphone } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const icons = [Smartphone, Cloud, Cpu, Award];

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Expertise credentials"
            title="Production-proven capabilities."
            description="Applied expertise demonstrated in live apps and client deliveries."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={cert.title} delay={i * 0.08}>
                <article className="panel panel-lift group flex h-full gap-4 rounded-3xl p-6">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent-soft text-accent transition-transform group-hover:scale-105">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{cert.title}</h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {cert.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
