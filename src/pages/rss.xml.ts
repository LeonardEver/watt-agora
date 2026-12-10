import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { todosArtigos } from "../lib/artigos";
import config from "../site.config.mjs";

export async function GET(context: APIContext) {
  const artigos = await todosArtigos();
  return rss({
    title: config.nome,
    description: config.descricao,
    site: context.site!,
    items: artigos.map((a) => ({
      title: a.data.title,
      description: a.data.resumo,
      pubDate: a.data.atualizado ?? a.data.publicado,
      link: `/artigos/${a.id}/`,
    })),
    customData: "<language>pt-br</language>",
  });
}
