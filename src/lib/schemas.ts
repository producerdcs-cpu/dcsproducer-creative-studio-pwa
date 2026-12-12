/**
 * schemas.ts — Validação Zod do Dcs Producer® Creative Studio
 * Fase 2 · Studio OS
 *
 * Inclui validação de imagens (arquivo e URL) para Estúdio, Vitrine e evidências.
 */

import { z } from "zod";

// ---------------------------------------------------------------------------
// Imagem
// ---------------------------------------------------------------------------

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
] as const;

export const imageFileSchema = z
  .instanceof(File, { message: "Arquivo de imagem obrigatório" })
  .refine((file) => file.size <= MAX_IMAGE_BYTES, {
    message: "Imagem deve ter no máximo 5 MB",
  })
  .refine(
    (file) => (ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type),
    {
      message: "Formatos aceitos: JPEG, PNG, WebP, SVG",
    },
  );

export const imageUrlSchema = z
  .string()
  .url({ message: "URL inválida" })
  .refine(
    (url) =>
      /\.(jpe?g|png|webp|svg)(\?.*)?$/i.test(url) ||
      url.startsWith("blob:") ||
      url.startsWith("data:image/"),
    {
      message: "A URL deve apontar para uma imagem (JPEG, PNG, WebP ou SVG)",
    },
  );

// ---------------------------------------------------------------------------
// Estações e compose
// ---------------------------------------------------------------------------

export const stageSchema = z.enum(["pessoal", "vitrine", "governanca", "vendas"]);

export const composeInputSchema = z.object({
  prompt: z
    .string()
    .min(8, "Descreva a tela em pelo menos uma frase")
    .max(800, "Máximo 800 caracteres"),
  lineId: z.string().min(1).default("studio"),
  stage: stageSchema.default("pessoal"),
  skills: z.array(z.string()).max(6).default([]),
  agents: z.array(z.string()).max(8).default([]),
});

export type ComposeInputParsed = z.infer<typeof composeInputSchema>;

// ---------------------------------------------------------------------------
// Asset / evidência (Estúdio + Vitrine + Gate)
// ---------------------------------------------------------------------------

export const assetSchema = z
  .object({
    title: z.string().min(3, "Título muito curto").max(80),
    lineId: z.string().min(1),
    stage: stageSchema,
    image: imageFileSchema.optional(),
    imageUrl: imageUrlSchema.optional(),
    notes: z.string().max(400).optional(),
  })
  .refine((data) => data.image || data.imageUrl, {
    message: "Envie um arquivo ou informe uma URL de imagem",
    path: ["image"],
  });

export type AssetInput = z.infer<typeof assetSchema>;

// ---------------------------------------------------------------------------
// Lead da Vitrine
// ---------------------------------------------------------------------------

export const leadSchema = z.object({
  name: z.string().min(2, "Nome obrigatório").max(80),
  org: z.string().max(80).optional().default(""),
  lineId: z.string().min(1).default("studio"),
  message: z.string().min(5, "Mensagem muito curta").max(400),
});

export type LeadInput = z.infer<typeof leadSchema>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function safeParseCompose(input: unknown) {
  return composeInputSchema.safeParse(input);
}

export function safeParseLead(input: unknown) {
  return leadSchema.safeParse(input);
}

export function safeParseAsset(input: unknown) {
  return assetSchema.safeParse(input);
}
