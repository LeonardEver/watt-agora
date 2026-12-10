/**
 * Recebe os leads dos sites e grava uma linha por lead na planilha.
 *
 * Como instalar (uma vez só, serve para os 5 sites):
 * 1. Crie uma planilha no Google Sheets.
 * 2. Menu Extensões > Apps Script. Apague o conteúdo e cole este arquivo.
 * 3. Troque o valor de SECRET abaixo por um texto aleatório.
 * 4. Implantar > Nova implantação > tipo "App da Web".
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 * 5. Copie a URL que termina em /exec.
 * 6. No Cloudflare Pages de cada site, crie as variáveis:
 *    LEADS_WEBHOOK_URL = a URL /exec
 *    LEADS_SECRET      = o mesmo texto de SECRET
 *
 * Ao mudar este código, use Implantar > Gerenciar implantações > Editar >
 * Nova versão, para manter a mesma URL.
 */

const SECRET = 'troque-este-segredo';
const NOME_ABA = 'Leads';
const COLUNAS = [
  'Data/hora',
  'Site de origem',
  'Ação',
  'Nome',
  'E-mail',
  'WhatsApp',
  'CEP',
  'Mensagem',
  'Detalhes',
  'Página',
  'utm_source',
  'utm_medium',
  'utm_campaign',
];

function doPost(e) {
  const trava = LockService.getScriptLock();
  try {
    trava.waitLock(10000);
    const dados = JSON.parse(e.postData.contents);
    if (SECRET && dados.secret !== SECRET) {
      return resposta({ ok: false, erro: 'nao autorizado' });
    }
    const aba = obterAba();
    aba.appendRow([
      new Date(),
      seguro(dados.site),
      seguro(dados.acao),
      seguro(dados.nome),
      seguro(dados.email),
      seguro(dados.telefone),
      seguro(dados.cep),
      seguro(dados.mensagem),
      seguro(dados.detalhes),
      seguro(dados.pagina),
      seguro(dados.utm_source),
      seguro(dados.utm_medium),
      seguro(dados.utm_campaign),
    ]);
    return resposta({ ok: true });
  } catch (erro) {
    return resposta({ ok: false, erro: String(erro) });
  } finally {
    trava.releaseLock();
  }
}

function doGet() {
  return resposta({ ok: true, info: 'Use POST.' });
}

function obterAba() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  let aba = planilha.getSheetByName(NOME_ABA);
  if (!aba) {
    aba = planilha.insertSheet(NOME_ABA);
  }
  if (aba.getLastRow() === 0) {
    aba.appendRow(COLUNAS);
    aba.setFrozenRows(1);
    aba.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
  }
  return aba;
}

// Evita que um valor começando com = + - @ vire fórmula na planilha.
function seguro(valor) {
  if (valor === undefined || valor === null) return '';
  const texto = String(valor);
  return /^[=+\-@]/.test(texto) ? "'" + texto : texto;
}

function resposta(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(
    ContentService.MimeType.JSON
  );
}
