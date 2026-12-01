"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, siteConfig } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={cn(
          "relative z-50 mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-300 sm:px-4",
          scrolled && !open && "panel",
          open &&
            "border border-border bg-card-solid shadow-[0_28px_60px_-30px_rgba(0,0,0,0.7)]"
        )}
      >
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          {siteConfig.name.split(" ")[0]}
          <span className="text-accent">.</span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 rounded-full border border-border bg-surface/50 p-1 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent-soft hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {/* Resume CTA hidden for client-pitch mode
          <Button asChild size="sm" variant="secondary">
            <a href={siteConfig.resumePath} download>
              <Download />
              Resume
            </a>
          </Button>
          */}
          <Button asChild size="sm">
            <Link href="/#contact">Start a project</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              className="fixed inset-0 z-40 bg-[#03050a]/72 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="relative z-50 mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-border bg-card-solid shadow-[0_28px_60px_-30px_rgba(0,0,0,0.7)] lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="rounded-xl px-3 py-3 text-foreground hover:bg-accent-soft"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-2 flex gap-2">
                  {/* Resume CTA hidden for client-pitch mode
                  <Button asChild variant="secondary" className="flex-1">
                    <a href={siteConfig.resumePath} download>
                      Resume
                    </a>
                  </Button>
                  */}
                  <Button asChild className="flex-1">
                    <Link href="/#contact" onClick={() => setOpen(false)}>
                      Start a project
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
