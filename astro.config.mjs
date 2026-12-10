import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import config from "./src/site.config.mjs";
import avisosDePublicacao from "./src/lib/avisos.mjs";

export default defineConfig({
  // Domínio oficial: usado em canonical, sitemap e schema.
  site: process.env.SITE_URL || config.url,
  trailingSlash: "always",
  build: { format: "directory" },
  integrations: [sitemap({ filter: (pagina) => !pagina.includes("/404") }), avisosDePublicacao()],
});
