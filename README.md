# Watt Agora

Portal editorial com notícias, guias e análises sobre o mercado de energia. Faz parte dos canais independentes de aquisição de tráfego e leads para a ePOP.

Site 100% estático (Astro), sem banco de dados. A única parte de servidor é uma função do Cloudflare Pages que recebe os formulários e grava na planilha de leads.

## Rodar no computador

Precisa de Node.js 22.23 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera a pasta dist/ e lista o que falta trocar antes de publicar
npm run preview    # build + Cloudflare Pages local, testa também o formulário (/api/lead)
```

## Publicar no Cloudflare Pages

1. Suba este repositório para o GitHub (ou GitLab).
2. No Cloudflare: **Workers & Pages > Create > Pages > Connect to Git** e escolha o repositório.
3. Configuração do build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variável `NODE_VERSION` = `24` (o arquivo `.node-version` já indica isso)
4. Em **Settings > Variables and Secrets**, crie:
   - `LEADS_WEBHOOK_URL`: URL do Apps Script (veja abaixo)
   - `LEADS_SECRET`: o mesmo segredo definido no Apps Script
5. Em **Custom domains**, adicione `wattagora.com.br`.
6. Opcional: ative o **Web Analytics** do Cloudflare (sem cookies).

Cada `git push` na branch principal publica de novo. Outras branches geram uma URL de prévia.

## Leads na planilha (Google Sheets)

O arquivo `docs/google-apps-script.gs` tem o código e o passo a passo. Uma única planilha serve para os 5 sites. Cada lead vira uma linha com: data/hora, **site de origem**, **ação**, nome, e-mail, WhatsApp, CEP, mensagem, detalhes, página e UTMs.

Ações deste site: `newsletter` (Watt da Semana).

Sem `LEADS_WEBHOOK_URL` configurada, o formulário avisa que o recebimento ainda não está ativo, e nada é perdido em silêncio.

## Onde editar

| Arquivo | O que é |
|---|---|
| `src/site.config.mjs` | Nome, domínio, menu, e-mail de contato e **link da ePOP (`epopUrl`)** |
| `src/content/artigos/*.md` | Artigos. Cada arquivo é um artigo; o frontmatter tem título, resumo de 30 segundos, categoria, autor, datas e FAQ. |
| `src/data/autores.json` | Autores. **Troque pela equipe real** (nome, cargo, bio). |
| `src/data/categorias.json` | Temas do menu. |
| `src/styles/tema.css` | Cores e fontes da marca |

Para publicar um artigo novo, copie um `.md` de `src/content/artigos/`, mude o nome do arquivo (vira a URL) e edite o texto. `ofertaEpop: true` mostra o bloco "Onde contratar" com o link da ePOP.

## Antes de publicar (checklist)

O `npm run build` lista no final tudo o que ainda está como exemplo. Em resumo:

- [ ] Trocar `epopUrl` em `src/site.config.mjs` pelo endereço real da ePOP.
- [ ] Trocar os dados marcados com `"exemplo": true` por dados reais e mudar para `false`. Enquanto isso, o site mostra um aviso de "dados de exemplo".
- [ ] Conferir o e-mail de contato em `src/site.config.mjs` e na política de privacidade.
- [ ] Configurar `LEADS_WEBHOOK_URL` e `LEADS_SECRET` no Cloudflare e enviar um lead de teste.
- [ ] Depois do domínio no ar: cadastrar no Google Search Console e no Bing Webmaster Tools e enviar `/sitemap-index.xml`.

## O que já vem pronto para SEO, AEO e GEO

- HTML estático, rápido e sem JavaScript desnecessário.
- Title, description, canonical, Open Graph e imagem de compartilhamento em todas as páginas.
- Dados estruturados (JSON-LD): Organization, BreadcrumbList, FAQPage e o schema específico de cada página.
- `sitemap-index.xml` gerado no build e `robots.txt` liberando buscadores e assistentes de IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended etc.).
- `/llms.txt`: resumo do site em texto simples para assistentes de IA.
- Respostas diretas no topo das páginas e perguntas frequentes visíveis.
- Página "Sobre e transparência" declarando a parceria com a ePOP, e links para a ePOP com `rel="sponsored"` e UTM (`utm_source=watt-agora`), para medir o tráfego enviado sem risco de penalização por esquema de links.
