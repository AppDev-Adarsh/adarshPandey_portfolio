"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";

export function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1300);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-4">
            <p className="font-display text-4xl font-bold tracking-tight">
              {siteConfig.name.split(" ")[0]}
              <span className="text-accent">.</span>
            </p>
            <div className="h-[2px] w-24 overflow-hidden rounded-full bg-border">
              <motion.div
                className="h-full w-1/2 grad-fill"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 0.95, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
