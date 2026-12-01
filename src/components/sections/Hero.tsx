"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, Briefcase, MessageSquare } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !stage.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".orb", {
        y: "+=20",
        x: "+=10",
        duration: 4.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.65,
      });
      gsap.to(".device", {
        y: -10,
        duration: 3.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, stage);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      id="home"
      ref={stage}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
      style={{ background: "var(--hero)" }}
    >
      <div className="pointer-events-none absolute inset-0 grid-mask" aria-hidden />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="orb blob absolute left-[5%] top-[18%] size-56 bg-accent/30 sm:size-72" />
        <div className="orb blob absolute right-[6%] top-[24%] size-60 bg-accent-secondary/25 sm:size-80" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-24 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md"
          >
            <span className="dot-live" />
            Open for client projects · Mobile &amp; Web
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease }}
            className="mb-4 font-display text-4xl font-bold sm:text-5xl md:text-6xl"
          >
            {siteConfig.name}
            <span className="text-accent">.</span>
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease }}
            className="max-w-xl font-display text-2xl font-semibold leading-snug text-foreground/90 sm:text-3xl md:text-[2.1rem] md:leading-[1.2]"
          >
            Ship{" "}
            <span className="grad-text">polished apps &amp; websites</span>{" "}
            your users will actually keep.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {siteConfig.tagline} Clear milestones, weekly builds, and launch-ready
            delivery — so you can pitch, publish, and grow with confidence.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <a href="#contact">
                <Briefcase />
                Start a project
              </a>
            </Button>
            {/* Resume CTA hidden for client-pitch mode
            <Button asChild size="lg" variant="secondary">
              <a href={siteConfig.resumePath} download>
                <Download />
                Download Resume
              </a>
            </Button>
            */}
            <Button asChild size="lg" variant="secondary">
              <a href="#projects">See live apps</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">
                <MessageSquare />
                Book a call
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-3"
          >
            {[
              ["2+", "Years shipping"],
              ["5+", "Client apps"],
              ["Web+App", "Full stack UI"],
            ].map(([value, label]) => (
              <div key={label} className="panel rounded-2xl px-3 py-3.5 text-center">
                <p className="font-display text-lg font-bold sm:text-xl">{value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, x: 24, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.18, ease }}
          className="relative mx-auto hidden w-full max-w-[340px] lg:block"
        >
          <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" aria-hidden />
          <div className="device relative mx-auto w-[260px]">
            <div className="rounded-[2.4rem] border border-border bg-card-solid p-3 shadow-[0_40px_80px_-28px_rgba(0,0,0,0.55),0_0_80px_-20px_var(--glow)]">
              <div className="overflow-hidden rounded-[1.85rem] border border-border bg-[#070b12]">
                <div className="mx-auto mt-2.5 h-5 w-24 rounded-full bg-black/70" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/adarshPandey_portfolio/images/hero/portfolio-mobile-v2.webp"
                  alt="Adarsh Pandey portfolio mobile UI"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>

          <div className="panel absolute -left-6 bottom-16 rounded-2xl px-3.5 py-2.5 text-xs">
            <p className="font-semibold">Mobile-first UI</p>
            <p className="text-muted-foreground">Looks sharp on phones</p>
          </div>
          <div className="panel absolute -right-4 top-24 rounded-2xl px-3.5 py-2.5 text-xs">
            <p className="font-semibold text-accent">Apps + Web</p>
            <p className="text-muted-foreground">One partner</p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground sm:flex"
        aria-label="Scroll to about"
      >
        Explore
        <ArrowDown className="size-3.5 animate-bounce" />
      </a>
    </section>
  );
}
