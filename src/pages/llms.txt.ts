import type { APIRoute } from "astro";
import { todosArtigos, categorias } from "../lib/artigos";
import config from "../site.config.mjs";

// llms.txt: um mapa em texto simples para assistentes de IA (GEO).
export const GET: APIRoute = async ({ site }) => {
  const artigos = await todosArtigos();
  const u = (p: string) => new URL(p, site).href;
  const linhas = [
    `# ${config.nome}`,
    "",
    `> ${config.descricao}`,
    "",
    "Conteúdo em português do Brasil, baseado em fontes oficiais (ANEEL, CCEE, MME e legislação). Cada artigo tem resumo de 30 segundos, data de atualização e perguntas frequentes.",
    "",
    "## Artigos",
    ...artigos.map((a) => `- [${a.data.title}](${u(`/artigos/${a.id}/`)}): ${a.data.resumo}`),
    "",
    "## Temas",
    ...categorias.map((c) => `- [${c.nome}](${u(`/categoria/${c.slug}/`)}): ${c.descricao}`),
    "",
    "## Sobre",
    `- [Sobre e transparência](${u("/sobre/")}): projeto mantido em parceria com a ${config.epopNome}; links para ela são marcados como patrocinados.`,
    "",
  ];
  return new Response(linhas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
