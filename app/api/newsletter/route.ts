import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { adminDb } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const schema = z.object({ email: z.string().email().max(200) });

export async function POST(request: Request) {
  try {
    const { email } = schema.parse(await request.json());
    const normalized = email.trim().toLowerCase();
    const id = crypto.createHash("sha256").update(normalized).digest("hex");
    await adminDb().collection("newsletter").doc(id).set({
      email: normalized,
      active: true,
      source: "site",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });
    return NextResponse.json({ ok: true });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Não foi possível concluir a inscrição.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
