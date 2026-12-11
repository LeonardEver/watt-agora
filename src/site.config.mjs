// Configuração central do site. Edite aqui nome, domínio, menu e links.
export default {
  nome: "Watt Agora",
  slug: "watt-agora",
  url: "https://wattagora.com.br",
  slogan: "o mercado de energia, sem complicação",
  descricao:
    "Notícias, guias e análises sobre o mercado de energia no Brasil: tarifas, mercado livre, geração distribuída e solar, explicados sem jargão.",
  icone: "zap",
  cores: { principal: "#FFCB05", escura: "#15203B", clara: "#FFF4BF" },
  corIconeLogo: "#15203B",
  marcaTexto: "Watt Agora",
  nav: [
    { label: "Mercado Livre", href: "/categoria/mercado-livre/" },
    { label: "Geração Distribuída", href: "/categoria/geracao-distribuida/" },
    { label: "Tarifas", href: "/categoria/tarifas/" },
    { label: "Solar", href: "/categoria/solar/" },
    { label: "Guias", href: "/categoria/guias/" },
  ],
  cta: { label: "Assine a newsletter", href: "/newsletter/" },
  rodapeLinks: [
    { label: "Todos os artigos", href: "/artigos/" },
    { label: "Newsletter", href: "/newsletter/" },
    { label: "RSS", href: "/rss.xml" },
  ],
  epopUrl: "https://www.epop.net.br/",
  epopNome: "ePOP",
  contatoEmail: "contato@wattagora.com.br",
  rss: true,
  sobre: {
    oQueE:
      "O Watt Agora é um portal independente sobre o mercado de energia no Brasil. Explicamos tarifas, mercado livre, geração distribuída e energia solar para quem paga a conta: famílias, pequenas empresas e gestores.",
    regraEditorial:
      "Nenhuma empresa paga para aparecer nas matérias. Comparativos listam mais de uma opção e explicam os critérios usados.",
    metodo:
      "Cada artigo parte de fontes primárias (ANEEL, CCEE, Ministério de Minas e Energia e legislação) e traz um resumo de 30 segundos no topo, a data da última atualização e o nome de quem escreveu.",
    outrosProjetos: [
      { nome: "Quanto Custa Minha Energia", url: "https://quantocustaminhaenergia.com.br", descricao: "simulador de economia na conta de luz" },
      { nome: "Fórum da Energia", url: "https://forumdaenergia.com.br", descricao: "perguntas e respostas sobre energia" },
      { nome: "Painel Tarifário Brasil", url: "https://paineltarifario.com.br", descricao: "dados de tarifas, bandeiras e PLD" },
      { nome: "Energia em Nota", url: "https://energiaemnota.com.br", descricao: "ranking de fornecedoras com metodologia aberta" },
    ],
  },
};
