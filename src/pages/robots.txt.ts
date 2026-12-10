import type { APIRoute } from "astro";

// Libera buscadores tradicionais e de IA (importante para GEO).
const robos = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
];

export const GET: APIRoute = ({ site }) => {
  const linhas = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    "# Buscadores e assistentes de IA: acesso liberado",
    ...robos.flatMap((r) => [`User-agent: ${r}`, "Allow: /", ""]),
    `Sitemap: ${new URL("/sitemap-index.xml", site).href}`,
    "",
  ];
  return new Response(linhas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
