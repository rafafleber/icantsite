import { Suspense } from "react";
import { PreorderClient } from "@/components/store/PreorderClient";
export const metadata = { title: "Faça sua encomenda" };
export default function Page(){ return <Suspense fallback={<div className="min-h-screen bg-black"/>}><PreorderClient/></Suspense>; }
