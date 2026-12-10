import { getCollection, type CollectionEntry } from "astro:content";
import categorias from "../data/categorias.json";
import autoresDados from "../data/autores.json";

export type Artigo = CollectionEntry<"artigos">;

export async function todosArtigos(): Promise<Artigo[]> {
  const lista = await getCollection("artigos");
  return lista.sort((a, b) => dataRef(b).getTime() - dataRef(a).getTime());
}

export const dataRef = (a: Artigo) => a.data.atualizado ?? a.data.publicado;
export const categoria = (slug: string) => categorias.find((c) => c.slug === slug)!;
export const autor = (slug: string) => autoresDados.autores.find((a) => a.slug === slug) ?? autoresDados.autores[0];
export const autoresExemplo = autoresDados.exemplo;
export { categorias };

export const minutosLeitura = (texto: string) => Math.max(2, Math.round(texto.split(/\s+/).length / 200));
