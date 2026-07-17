import { Suspense } from "react";
import { ShopClient } from "@/components/store/ShopClient";
export const metadata = { title: "Shop" };
export default function Page() { return <Suspense fallback={<div className="min-h-screen bg-black" />}><ShopClient /></Suspense>; }
