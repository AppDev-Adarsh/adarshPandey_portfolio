"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import type { SkillCategory } from "@/types";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { cn } from "@/lib/utils";

const categories: Array<SkillCategory | "All"> = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "DevOps",
  "Tools",
  "Languages",
];

export function Skills() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const list = useMemo(
    () => (active === "All" ? skills : skills.filter((s) => s.category === active)),
    [active]
  );

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="A stack for apps and the modern web."
            description="React Native for stores, Next.js / React for the web, plus Firebase, APIs, and release tooling when you need production — not prototypes."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm",
                  active === cat
                    ? "border-accent/40 bg-accent-soft text-accent"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((skill, i) => (
            <Reveal key={skill.name} delay={Math.min(i * 0.04, 0.28)}>
              <article className="panel panel-lift rounded-3xl p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-medium">{skill.name}</h3>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-border/80">
                  <motion.div
                    className="h-full rounded-full grad-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{skill.category}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
