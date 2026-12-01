"use client";

import {
  Smartphone,
  Globe,
  Store,
  LayoutTemplate,
  Zap,
  MessageSquare,
} from "lucide-react";
import { clientServices } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const icons = {
  Smartphone,
  Globe,
  Store,
  LayoutTemplate,
  Zap,
  MessageSquare,
} as const;

export function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Mobile apps and modern websites — built to convert."
            description="One partner for the product your clients open every day: store-ready mobile apps and fast, responsive web experiences."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clientServices.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.title} delay={Math.min(i * 0.05, 0.25)}>
                <article className="panel panel-lift flex h-full flex-col rounded-[1.5rem] p-6">
                  <span className="mb-4 inline-flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Icon className="size-5" />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {service.platform}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
