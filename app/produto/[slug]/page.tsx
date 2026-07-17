"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ProductDetail } from "@/components/store/ProductDetail";
import { StorefrontShell } from "@/components/store/StorefrontShell";
import { useProducts } from "@/hooks/useProducts";

export default function Page() {
  const params = useParams<{ slug: string }>();
  const { products, loading } = useProducts();
  if (loading) return <StorefrontShell><div className="min-h-screen px-5 py-20"><div className="skeleton mx-auto h-[700px] max-w-6xl" /></div></StorefrontShell>;
  const product = products.find((item) => item.slug === params.slug);
  if (!product) return <StorefrontShell><div className="grid min-h-[70vh] place-items-center px-5 text-center"><div><h1 className="text-4xl font-black uppercase">Produto não encontrado</h1><Link href="/shop" className="mt-6 inline-block bg-white px-5 py-3 font-black text-black">VOLTAR AO SHOP</Link></div></div></StorefrontShell>;
  return <StorefrontShell><ProductDetail product={product} /></StorefrontShell>;
}
