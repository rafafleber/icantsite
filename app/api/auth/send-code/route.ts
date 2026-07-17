import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, verifyBearer } from "@/lib/firebase/admin";
import { sendVerificationCode } from "@/lib/mail";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const token = await verifyBearer(request);
    if (!token.email) return NextResponse.json({ error: "Conta sem e-mail." }, { status: 400 });
    const ref = adminDb().collection("emailCodes").doc(token.uid);
    const previous = await ref.get();
    const now = Date.now();
    const resendAt = previous.data()?.resendAt?.toMillis?.() ?? 0;
    if (resendAt > now) return NextResponse.json({ error: "Aguarde antes de solicitar outro código." }, { status: 429 });
    const code = String(crypto.randomInt(100000, 1000000));
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(code, salt, 64).toString("hex");
    await ref.set({ hash, salt, email: token.email, expiresAt: new Date(now + 10 * 60_000), resendAt: new Date(now + 60_000), attempts: 0, createdAt: FieldValue.serverTimestamp() });
    await sendVerificationCode(token.email, code);
    return NextResponse.json({ ok: true });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Falha ao enviar código.";
    const status = message === "UNAUTHORIZED" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
