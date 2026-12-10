import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const artigos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/artigos" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    categoria: z.enum(["mercado-livre", "geracao-distribuida", "tarifas", "solar", "guias"]),
    resumo: z.string(),
    autor: z.string().default("redacao"),
    publicado: z.coerce.date(),
    atualizado: z.coerce.date().optional(),
    destaque: z.boolean().default(false),
    ofertaEpop: z.boolean().default(false),
    faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
  }),
});

export const collections = { artigos };
