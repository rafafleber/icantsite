import { nanoid } from "nanoid";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, verifyBearer } from "@/lib/firebase/admin";
import { preorderSchema } from "@/lib/schemas";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const token = await verifyBearer(request);
    if (!token.email_verified && token.emailCodeVerified !== true) return NextResponse.json({ error: "Confirme o código enviado por e-mail antes de fazer a encomenda." }, { status: 403 });
    const body = preorderSchema.parse(await request.json());
    const product = await adminDb().collection("products").doc(body.productId).get();
    if (product.exists && product.data()?.isPreorder !== true) return NextResponse.json({ error: "Este item não está disponível para encomenda." }, { status: 400 });
    const orderRef = adminDb().collection("orders").doc();
    const couponCode = `ICANT-${nanoid(7).toUpperCase()}`;
    const couponRef = adminDb().collection("coupons").doc(couponCode);
    const batch = adminDb().batch();
    batch.set(orderRef, { ...body, userId: token.uid, userEmail: token.email, type: "preorder", status: "requested", couponCode, createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
    batch.set(couponRef, { code: couponCode, userId: token.uid, sourceOrderId: orderRef.id, type: "percentage", value: 5, active: true, usesRemaining: 1, expiresAt: new Date(Date.now() + 45 * 24 * 60 * 60_000), createdAt: FieldValue.serverTimestamp() });
    await batch.commit();
    return NextResponse.json({ orderId: orderRef.id, couponCode });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Falha ao criar encomenda.";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : 400 });
  }
}
