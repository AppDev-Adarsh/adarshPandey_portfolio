"use client";

import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Roles where delivery mattered."
            description="From field-service platforms to store-published consumer apps — architecture, UX, and outcomes."
          />
        </Reveal>

        <div className="relative space-y-8 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-border sm:before:left-[15px]">
          {experiences.map((job, index) => (
            <Reveal key={job.company} delay={index * 0.1}>
              <article className="relative grid gap-4 pl-10 sm:pl-12 md:grid-cols-[220px_1fr] md:gap-8">
                <div className="absolute left-0 top-2 flex size-6 items-center justify-center rounded-full border border-accent/40 bg-background sm:size-8">
                  <span className="size-2 rounded-full bg-accent" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-accent">{job.duration}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{job.position}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
                </div>

                <div className="panel panel-lift rounded-3xl p-5 sm:p-7">
                  <p className="text-sm font-medium">{job.impact}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.achievements.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:bg-accent/70"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
