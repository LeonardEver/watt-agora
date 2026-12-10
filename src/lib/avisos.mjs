// Mostra no final do build o que ainda precisa ser trocado antes de publicar:
// arquivos de dados marcados como exemplo e o link da ePOP de exemplo.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import config from "../site.config.mjs";

export default function avisosDePublicacao() {
  return {
    name: "avisos-de-publicacao",
    hooks: {
      "astro:build:done": ({ logger }) => {
        const pendencias = [];
        const pasta = join(process.cwd(), "src", "data");
        if (existsSync(pasta)) {
          for (const arquivo of readdirSync(pasta).filter((a) => a.endsWith(".json"))) {
            const texto = readFileSync(join(pasta, arquivo), "utf8");
            if (/"exemplo"\s*:\s*true/.test(texto)) pendencias.push(`src/data/${arquivo} ainda tem dados de exemplo ("exemplo": true)`);
          }
        }
        if (config.epopUrl.includes("SEU-SITE")) pendencias.push("src/site.config.mjs: troque epopUrl pelo endereço real da ePOP");
        if (pendencias.length) {
          logger.warn("Antes de publicar:");
          pendencias.forEach((p) => logger.warn(`  - ${p}`));
        } else {
          logger.info("Nenhuma pendência de conteúdo encontrada.");
        }
      },
    },
  };
}
