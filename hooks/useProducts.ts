"use client";

import { collection, onSnapshot, query, where } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { demoProducts } from "@/lib/defaults";
import { db } from "@/lib/firebase/client";
import type { Product } from "@/lib/types";

export function useProducts(options?: { preorderOnly?: boolean; includeInactive?: boolean }) {
  const [products, setProducts] = useState<Product[]>(demoProducts);
  const [loading, setLoading] = useState(Boolean(db));

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    const constraints = options?.includeInactive ? [] : [where("active", "==", true)];
    const q = query(collection(db, "products"), ...constraints);
    return onSnapshot(
      q,
      (snapshot) => {
        const rows = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }) as Product);
        setProducts(rows.length ? rows : demoProducts);
        setLoading(false);
      },
      () => setLoading(false)
    );
  }, [options?.includeInactive]);

  const filtered = useMemo(
    () => (options?.preorderOnly ? products.filter((product) => product.isPreorder) : products),
    [products, options?.preorderOnly]
  );

  return { products: filtered, loading };
}
