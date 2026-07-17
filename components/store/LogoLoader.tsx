"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SiteConfig } from "@/lib/types";

export function LogoLoader({ config }: { config: SiteConfig["loader"] }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!config.enabled) return;
    const key = "icant-loader-seen";
    if (config.onlyFirstVisit && sessionStorage.getItem(key)) return;
    setVisible(true);
    sessionStorage.setItem(key, "1");
    const timer = window.setTimeout(() => setVisible(false), reduceMotion ? 150 : config.duration);
    return () => window.clearTimeout(timer);
  }, [config.duration, config.enabled, config.onlyFirstVisit, reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] grid place-items-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          aria-label="Carregando o site"
        >
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, filter: "blur(14px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={config.logoSrc} alt="ICANT" width={120} height={220} priority className="h-36 w-auto object-contain" />
          </motion.div>
          <motion.div className="absolute bottom-10 h-px bg-white" initial={{ width: 0 }} animate={{ width: "min(320px,70vw)" }} transition={{ duration: 1.1 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
