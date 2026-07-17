import { Suspense } from "react";
import { VerificationForm } from "@/components/auth/VerificationForm";
export const metadata = { title: "Verificar e-mail" };
export default function Page(){ return <Suspense><VerificationForm/></Suspense>; }
