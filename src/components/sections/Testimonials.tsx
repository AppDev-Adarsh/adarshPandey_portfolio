"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Client feedback"
            title="Trusted by teams who needed apps that ship."
            description="What collaborators say about delivery, communication, and production quality."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <blockquote className="panel panel-lift flex h-full flex-col rounded-[1.75rem] p-7">
                <div className="mb-5 flex size-10 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Quote className="size-4" />
                </div>
                <p className="flex-1 text-[15px] leading-relaxed text-foreground/90">
                  “{t.quote}”
                </p>
                <footer className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent-secondary/30 font-display text-sm font-bold">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
