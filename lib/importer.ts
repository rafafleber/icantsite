import * as cheerio from "cheerio";
import dns from "node:dns/promises";
import net from "node:net";
import { slugify } from "@/lib/utils";
import type { Product } from "@/lib/types";

function isPrivateIp(ip: string) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }
  return ip === "::1" || ip.startsWith("fc") || ip.startsWith("fd") || ip.startsWith("fe80");
}

export async function assertSafeUrl(rawUrl: string) {
  const url = new URL(rawUrl);
  if (url.protocol !== "https:") throw new Error("Somente links HTTPS são permitidos.");
  if (["localhost", "0.0.0.0"].includes(url.hostname)) throw new Error("Host local não permitido.");
  const allowed = (process.env.IMPORT_ALLOWED_HOSTS ?? "").split(",").map((v) => v.trim()).filter(Boolean);
  if (allowed.length && !allowed.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) throw new Error("Este domínio não está na lista permitida do importador.");
  const addresses = await dns.lookup(url.hostname, { all: true });
  if (!addresses.length || addresses.some((item) => isPrivateIp(item.address))) throw new Error("Destino de rede não permitido.");
  return url;
}

function numberFrom(value: unknown) {
  if (typeof value === "number") return value;
  const cleaned = String(value ?? "").replace(/[^0-9,.-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeImage(value: unknown, base: URL) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "";
  try { return new URL(String(raw), base).toString(); } catch { return ""; }
}

export async function importProductFromUrl(rawUrl: string): Promise<Partial<Product>> {
  const url = await assertSafeUrl(rawUrl);
  const response = await fetch(url, { redirect: "follow", headers: { "user-agent": "ICANT-Importer/1.0", accept: "text/html,application/json;q=0.9,*/*;q=0.8" }, signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`O fornecedor respondeu com status ${response.status}.`);
  const length = Number(response.headers.get("content-length") ?? 0);
  if (length > 4_000_000) throw new Error("Resposta grande demais para o importador.");
  const type = response.headers.get("content-type") ?? "";
  const text = (await response.text()).slice(0, 4_000_000);
  let json: any = null;
  if (type.includes("application/json")) { try { json = JSON.parse(text); } catch {} }

  const query = url.searchParams;
  const queryName = query.get("name") || query.get("title") || query.get("produto");
  const queryPrice = query.get("price") || query.get("preco") || query.get("valor");
  const queryImage = query.get("image") || query.get("imagem") || query.get("foto");

  let title = queryName ?? "";
  let description = query.get("description") || query.get("descricao") || "";
  let price = numberFrom(queryPrice);
  let compareAtPrice = numberFrom(query.get("compareAtPrice") || query.get("preco_antigo"));
  let brand = query.get("brand") || query.get("marca") || "";
  let category = query.get("category") || query.get("categoria") || "Não categorizado";
  const images: string[] = [];
  if (queryImage) images.push(normalizeImage(queryImage, url));

  const consumeObject = (obj: any) => {
    if (!obj || typeof obj !== "object") return;
    title ||= obj.name || obj.title || obj.productName || "";
    description ||= obj.description || obj.body || "";
    brand ||= typeof obj.brand === "string" ? obj.brand : obj.brand?.name || "";
    category ||= obj.category || "";
    const offer = Array.isArray(obj.offers) ? obj.offers[0] : obj.offers;
    price ||= numberFrom(obj.price || offer?.price || offer?.lowPrice);
    compareAtPrice ||= numberFrom(obj.compareAtPrice || obj.oldPrice || offer?.highPrice);
    const possible = [obj.image, obj.images, obj.thumbnailUrl, offer?.image].flat(Infinity).filter(Boolean);
    for (const item of possible) {
      const normalized = normalizeImage(item, url);
      if (normalized && !images.includes(normalized)) images.push(normalized);
    }
  };

  if (json) consumeObject(json.product ?? json.data ?? json);
  if (!json) {
    const $ = cheerio.load(text);
    $("script[type='application/ld+json']").each((_, node) => {
      try {
        const parsed = JSON.parse($(node).text());
        const entries = Array.isArray(parsed) ? parsed : parsed["@graph"] ?? [parsed];
        for (const item of entries) if (item?.["@type"] === "Product" || item?.name) consumeObject(item);
      } catch {}
    });
    title ||= $("meta[property='og:title']").attr("content") || $("title").text().trim();
    description ||= $("meta[property='og:description']").attr("content") || $("meta[name='description']").attr("content") || "";
    const ogImage = $("meta[property='og:image']").attr("content");
    if (ogImage) images.push(normalizeImage(ogImage, url));
    price ||= numberFrom($("meta[property='product:price:amount']").attr("content") || $("meta[itemprop='price']").attr("content"));
  }

  const cleanedImages = images.filter(Boolean).slice(0, 8);
  if (!title) throw new Error("Não encontrei o nome do produto. O formato desse link precisa de um adaptador específico.");
  return {
    slug: slugify(title), name: title, description, category, brand: brand || "Não informado", price, compareAtPrice: compareAtPrice || undefined,
    images: cleanedImages.length ? cleanedImages : ["/demo/product-tee.svg"], colors: [], sizes: [], variants: [], stock: 0, sold: 0, rating: 0,
    active: false, featured: false, isPreorder: true, sourceUrl: url.toString()
  };
}
