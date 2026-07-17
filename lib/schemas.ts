import { z } from "zod";

export const preorderSchema = z.object({
  productId: z.string().min(1).max(160),
  productName: z.string().min(1).max(240),
  color: z.string().min(1).max(80),
  size: z.string().min(1).max(40),
  quantity: z.number().int().min(1).max(5),
  notes: z.string().max(800).optional()
});

export const importSchema = z.object({
  url: z.string().url().max(2000)
});

export const emailCodeSchema = z.object({
  code: z.string().regex(/^\d{6}$/)
});
