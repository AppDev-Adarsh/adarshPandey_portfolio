"use client";

import { Trophy } from "lucide-react";
import { achievementStats, keyAchievements } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";

export function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="blob absolute left-1/4 top-1/3 size-64 bg-accent/20" />
        <div className="blob absolute right-1/5 top-1/2 size-52 bg-accent-secondary/15" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Achievements"
            title="Results you can measure."
            description="Store launches, AI integrations, NFC payments, and architectures that keep velocity high."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievementStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="panel panel-lift rounded-3xl p-7 text-center">
                <p className="font-display text-4xl font-bold grad-text sm:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 font-semibold">{stat.label}</p>
                <p className="mt-1.5 text-xs text-muted-foreground">{stat.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {keyAchievements.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article className="panel panel-lift flex h-full gap-4 rounded-3xl p-6">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent-soft text-accent">
                  <Trophy className="size-4" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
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
