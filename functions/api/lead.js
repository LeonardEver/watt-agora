// Cloudflare Pages Function: POST /api/lead
// Recebe o lead do formulário e repassa para o Google Apps Script,
// que grava uma linha na planilha. A URL do Apps Script fica no
// servidor (variável LEADS_WEBHOOK_URL) e nunca aparece no navegador.

const ACOES = new Set([
  "newsletter",
  "simulacao",
  "pergunta",
  "cadastro",
  "relatorio",
  "alerta",
  "indicacao",
  "contato",
]);

const LIMITES = {
  site: 80,
  acao: 30,
  nome: 120,
  email: 160,
  telefone: 30,
  cep: 12,
  mensagem: 3000,
  detalhes: 3000,
  pagina: 300,
  utm_source: 100,
  utm_medium: 100,
  utm_campaign: 100,
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

const limpar = (valor, max) => {
  if (valor === undefined || valor === null) return "";
  const texto = typeof valor === "string" ? valor : JSON.stringify(valor);
  return texto.trim().slice(0, max);
};

export async function onRequestPost({ request, env }) {
  let dados;
  try {
    dados = await request.json();
  } catch {
    return json({ ok: false, erro: "Formato inválido." }, 400);
  }

  // Campo isca: robôs preenchem, pessoas não veem.
  if (dados.website) return json({ ok: true });

  const lead = {};
  for (const [campo, max] of Object.entries(LIMITES)) {
    lead[campo] = limpar(dados[campo], max);
  }

  if (!ACOES.has(lead.acao)) {
    return json({ ok: false, erro: "Ação desconhecida." }, 400);
  }
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email);
  const temTelefone = lead.telefone.replace(/\D/g, "").length >= 10;
  if (!emailValido && !temTelefone) {
    return json({ ok: false, erro: "Informe um e-mail ou WhatsApp válido." }, 400);
  }
  if (dados.consentimento !== true) {
    return json({ ok: false, erro: "É preciso aceitar a política de privacidade." }, 400);
  }

  if (!env.LEADS_WEBHOOK_URL) {
    console.warn("LEADS_WEBHOOK_URL não configurada; lead descartado:", lead.acao);
    return json({ ok: false, erro: "Recebimento de leads ainda não configurado." }, 503);
  }

  try {
    const resposta = await fetch(env.LEADS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, secret: env.LEADS_SECRET || "" }),
      redirect: "follow",
    });
    const texto = await resposta.text();
    let retorno = {};
    try {
      retorno = JSON.parse(texto);
    } catch {
      // O Apps Script às vezes devolve HTML; o lead já foi gravado se o status for 2xx.
    }
    if (!resposta.ok || retorno.ok === false) {
      console.error("Apps Script recusou o lead:", resposta.status, texto.slice(0, 300));
      return json({ ok: false, erro: "Não foi possível registrar agora. Tente de novo." }, 502);
    }
    return json({ ok: true });
  } catch (erro) {
    console.error("Falha ao enviar lead:", erro);
    return json({ ok: false, erro: "Não foi possível registrar agora. Tente de novo." }, 502);
  }
}

export async function onRequestGet() {
  return json({ ok: false, erro: "Use POST." }, 405);
}
