"use client";

import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { defaultSiteConfig } from "@/lib/defaults";
import { db } from "@/lib/firebase/client";
import type { SiteConfig } from "@/lib/types";

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(defaultSiteConfig);
  const [loading, setLoading] = useState(Boolean(db));

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    return onSnapshot(
      doc(db, "site", "main"),
      (snapshot) => {
        if (snapshot.exists()) {
          setConfig({ ...defaultSiteConfig, ...(snapshot.data() as SiteConfig) });
        }
        setLoading(false);
      },
      () => setLoading(false)
    );
  }, []);

  return { config, loading };
}
