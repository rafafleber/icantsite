import { NextResponse } from "next/server";
import { importProductFromUrl } from "@/lib/importer";
import { verifyAdmin } from "@/lib/firebase/admin";
import { importSchema } from "@/lib/schemas";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await verifyAdmin(request);
    const { url } = importSchema.parse(await request.json());
    const product = await importProductFromUrl(url);
    return NextResponse.json({ product });
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : "Falha ao importar produto.";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : message === "FORBIDDEN" ? 403 : 400 });
  }
}
