"use client";

import { useState } from "react";
import { Mail, Phone, Globe2, Send, CheckCircle2 } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Tell me about the app you want to ship."
            description="Share your product idea, timeline, and platforms — I’ll reply with a clear next step."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="space-y-4 lg:col-span-2" delay={0.08}>
            <a
              href={`mailto:${siteConfig.email}`}
              className="panel panel-lift flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail className="size-4" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Email</span>
                <span className="font-medium">{siteConfig.email}</span>
              </span>
            </a>
            <a
              href={siteConfig.phoneHref}
              className="panel panel-lift flex items-center gap-4 rounded-2xl p-4"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Phone className="size-4" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Phone / WhatsApp</span>
                <span className="font-medium">{siteConfig.phone}</span>
              </span>
            </a>
            <div className="panel flex items-center gap-4 rounded-2xl p-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Globe2 className="size-4" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Availability</span>
                <span className="font-medium">{siteConfig.location}</span>
              </span>
            </div>
            <div className="flex gap-2 pt-1">
              {socialLinks
                .filter((s) => s.name !== "Email")
                .map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {s.name === "GitHub" ? <GitHubIcon /> : <LinkedInIcon />}
                  </a>
                ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.12}>
            <form onSubmit={onSubmit} className="panel space-y-5 rounded-[1.75rem] p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required autoComplete="name" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you building? iOS, Android, timeline, budget range…"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="lg">
                  <Send />
                  Request a quote
                </Button>
                {sent ? (
                  <p className="flex items-center gap-1.5 text-sm text-accent">
                    <CheckCircle2 className="size-4" />
                    Opening your email client…
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
