import { NextResponse } from "next/server";
import { verifyBearer } from "@/lib/firebase/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await verifyBearer(request);
    const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
    if (!token) return NextResponse.json({ error: "Mercado Pago ainda não foi configurado." }, { status: 503 });
    const payload = await request.json();
    const response = await fetch("https://api.mercadopago.com/checkout/preferences", { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify(payload) });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data.message ?? "Falha no provedor de pagamento." }, { status: 400 });
    return NextResponse.json({ id: data.id, initPoint: data.init_point });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Falha no pagamento.";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : 400 });
  }
}
