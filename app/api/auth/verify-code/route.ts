import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb, verifyBearer } from "@/lib/firebase/admin";
import { emailCodeSchema } from "@/lib/schemas";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const token = await verifyBearer(request);
    const { code } = emailCodeSchema.parse(await request.json());
    const ref = adminDb().collection("emailCodes").doc(token.uid);
    const snapshot = await ref.get();
    if (!snapshot.exists) return NextResponse.json({ error: "Solicite um novo código." }, { status: 400 });
    const data = snapshot.data()!;
    if ((data.attempts ?? 0) >= 6) return NextResponse.json({ error: "Muitas tentativas. Solicite outro código." }, { status: 429 });
    if (data.expiresAt.toMillis() < Date.now()) return NextResponse.json({ error: "Código expirado." }, { status: 400 });
    const expected = Buffer.from(data.hash, "hex");
    const actual = crypto.scryptSync(code, data.salt, 64);
    if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
      await ref.update({ attempts: FieldValue.increment(1) });
      return NextResponse.json({ error: "Código incorreto." }, { status: 400 });
    }
    await adminAuth().updateUser(token.uid, { emailVerified: true });
    const current = await adminAuth().getUser(token.uid);
    await adminAuth().setCustomUserClaims(token.uid, { ...current.customClaims, emailCodeVerified: true });
    await adminDb().collection("users").doc(token.uid).set({ email: token.email, emailVerified: true, emailVerifiedAt: FieldValue.serverTimestamp() }, { merge: true });
    await ref.delete();
    return NextResponse.json({ ok: true });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Falha ao validar código.";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : 400 });
  }
}
