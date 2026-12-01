import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center px-4 text-center">
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--hero)" }} />
      <div className="pointer-events-none absolute inset-0 grid-mask" />
      <p className="relative font-display text-8xl font-bold grad-text sm:text-9xl">404</p>
      <h1 className="relative mt-4 font-display text-2xl font-bold sm:text-3xl">
        Page not found
      </h1>
      <p className="relative mt-3 max-w-md text-muted-foreground">
        This route doesn’t exist. Head back to the portfolio.
      </p>
      <Button asChild className="relative mt-8" size="lg">
        <Link href="/">Back to portfolio</Link>
      </Button>
    </div>
  );
}
