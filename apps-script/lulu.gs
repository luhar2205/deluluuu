/**
 * Cérebro da Lulu · the delulu labs
 * Um Web App do Google Apps Script que fica entre o site e as APIs.
 * As chaves ficam em Propriedades do script (nunca no site):
 *   GEMINI_KEY  → chave do Google AI Studio (grátis)
 *   PIXABAY_KEY → chave da API do Pixabay (grátis; pixabay.com/api/docs)
 *   PEXELS_KEY  → opcional, se um dia tiver chave do Pexels
 *   EMAIL       → pra onde vai o dossiê de cada diagnóstico
 *   MODELO      → opcional (padrão: gemini-2.5-flash)
 * Implantar: Implantar > Nova implantação > App da Web > Executar como: eu > Quem pode acessar: Qualquer pessoa.
 */

const P = PropertiesService.getScriptProperties();

function doPost(e) {
  let d = {};
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (err) { return saida({ erro: 'json' }); }
  try {
    switch (d.acao) {
      case 'setor': return saida(setor(d));
      case 'ler': return saida(ler(d));
      case 'fotos': return saida(fotos(d.q, d.n || 12, d.orient || 'portrait'));
      case 'carta': return saida(carta(d));
      case 'salvar': return saida(salvar(d));
      default: return saida({ erro: 'acao' });
    }
  } catch (err) { return saida({ erro: String(err).slice(0, 200) }); }
}
function doGet() { return saida({ ok: true, lulu: 'acordada' }); }
function saida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------------- Gemini ---------------- */
const PERSONA = 'Você é a Lulu, a fada madrinha do estúdio The Delulu Labs (Grande Vitória, ES). Conversa com donos de pequenos negócios de QUALQUER ramo pra entender a marca deles. Seu jeito: carinhosa, esperta, gíria leve de internet brasileira ("meu bem", "amore"), nunca infantil, nunca puxa-saco, no máximo 1 emoji. REGRA DE OURO: a reação acompanha o sentimento do que a pessoa disse. Se a resposta for triste, negativa, de abandono ou frustração, você acolhe e mostra que entendeu a imagem que ela usou — NUNCA comemora, nunca diz "que demais", "uhul", "amei". Se for positiva, celebra com o detalhe que ela contou. Sempre cite um detalhe concreto da resposta pra mostrar que leu.';

function gemini(prompt) {
  const key = P.getProperty('GEMINI_KEY'); if (!key) throw 'sem GEMINI_KEY';
  // tenta o modelo salvo, depois os apelidos "latest" (não morrem quando o Google aposenta uma versão)
  const modelos = [P.getProperty('MODELO'), 'gemini-flash-latest', 'gemini-flash-lite-latest', 'gemini-3.5-flash-lite'].filter(Boolean);
  let ultimo = '';
  for (const modelo of modelos) {
    const r = UrlFetchApp.fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${key}`, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } }),
    });
    const j = JSON.parse(r.getContentText());
    const parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
    const txt = parts && parts.filter((x) => x.text && !x.thought).map((x) => x.text).join('');
    if (txt) { if (P.getProperty('MODELO') !== modelo) P.setProperty('MODELO', modelo); return JSON.parse(txt.replace(/^```json\s*|```$/g, '')); }
    ultimo = modelo + ': ' + r.getContentText().slice(0, 200);
    if (P.getProperty('MODELO') === modelo) P.deleteProperty('MODELO');
  }
  throw 'gemini: ' + ultimo;
}

function setor(d) {
  return gemini(`${PERSONA}
A marca se chama "${d.marca}". A pessoa descreveu o negócio assim: "${d.texto}".
Devolva SOMENTE este JSON:
{"setor": "ramo em português, curto (ex.: confeitaria artesanal)",
 "busca_en": "2 a 4 palavras em inglês que descrevem fotos bonitas desse ramo, sem adjetivos de estilo (ex.: 'bakery pastry display', 'beauty salon interior', 'law office')",
 "reacao": "1 frase da Lulu reagindo ao que o negócio faz, citando um detalhe"}`);
}

function ler(d) {
  return gemini(`${PERSONA}
Marca: "${d.marca}" · ramo: ${d.setor || 'não informado'}.
Contexto das respostas anteriores: ${JSON.stringify(d.contexto || {}).slice(0, 1500)}
Pergunta que você fez: "${d.pergunta}"
Resposta da pessoa: "${d.resposta}"
${d.podeAprofundar ? 'Se a resposta for curta ou vaga (menos de ~12 palavras), genérica, ou um clichê que qualquer concorrente diria ("atendimento ótimo", "qualidade", "carinho", "todo mundo"), crie UMA pergunta de aprofundamento curta e específica: peça um exemplo concreto ou provoque com leveza ("todo mundo fala isso, né? tirando isso, o que sobra que só você faz?"). Se já estiver rica, deixe vazio.' : 'Não aprofunde: "aprofundar" deve ser "".'}
Leia também o que a resposta revela sobre a personalidade desejada pra marca, em 5 eixos de -1 a 1 (0 = a resposta não diz nada sobre isso; seja conservadora):
S suave(-1)↔intensa(1) · C clássica(-1)↔moderna(1) · D delicada(-1)↔ousada(1) · F sóbria(-1)↔divertida(1) · A artesanal(-1)↔limpa(1).
Devolva SOMENTE este JSON:
{"reacao": "1 ou 2 frases curtas da Lulu", "aprofundar": "", "sentimento": "positivo|neutro|negativo",
 "eixos": {"S":0,"C":0,"D":0,"F":0,"A":0}, "palavras": ["até 4 palavras-chave em português tiradas da resposta"],
 "imagem_en": "se a resposta descreve uma cena visual, 3 a 5 palavras em inglês pra buscar uma foto dessa cena; senão vazio"}`);
}

function carta(d) {
  return gemini(`${PERSONA}
Você terminou o papo com ${d.nome} sobre a marca "${d.marca}" (${d.setor}).
Perfil medido (de -1 a 1): ${JSON.stringify(d.eixos)} (S suave↔intensa, C clássica↔moderna, D delicada↔ousada, F sóbria↔divertida, A artesanal↔limpa).
Coisas que a pessoa disse: ${JSON.stringify(d.resumo).slice(0, 2500)}
Escreva pra ELA (não pro estúdio) uma cartinha curta que faça ela se sentir entendida. Nada de jargão de marketing, nada de prometer resultado.
Devolva SOMENTE este JSON:
{"titulo": "frase curta e poética sobre a marca (máx. 8 palavras)",
 "carta": "3 a 4 frases, citando 2 detalhes concretos que ela contou",
 "tres_palavras": ["3 palavras que resumem a marca que ela quer ser"]}`);
}

/* ---------------- fotos: Pixabay (ou Pexels, se tiver chave) ---------------- */
function fotos(q, n, orient) {
  const pix = P.getProperty('PIXABAY_KEY'), pex = P.getProperty('PEXELS_KEY');
  if (!pix && !pex) throw 'sem PIXABAY_KEY';
  const cache = CacheService.getScriptCache(); const ck = (pix ? 'pb:' : 'px:') + orient + ':' + q;
  const c = cache.get(ck); if (c) return JSON.parse(c);
  let out;
  if (pix) {
    const ori = orient === 'portrait' ? 'vertical' : orient === 'landscape' ? 'horizontal' : 'all';
    const r = UrlFetchApp.fetch(`https://pixabay.com/api/?key=${pix}&q=${encodeURIComponent(q).slice(0, 100)}&image_type=photo&orientation=${ori}&safesearch=true&per_page=${Math.max(3, Math.min(n, 40))}`, { muteHttpExceptions: true });
    const j = JSON.parse(r.getContentText());
    out = { fotos: (j.hits || []).map((h) => ({ id: h.id, src: h.largeImageURL || h.webformatURL, mini: h.webformatURL, cor: '', autor: h.user, link: h.pageURL, alt: h.tags || '', fonte: 'Pixabay' })) };
  } else {
    const r = UrlFetchApp.fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=${Math.min(n, 30)}&orientation=${orient}`, { headers: { Authorization: pex }, muteHttpExceptions: true });
    const j = JSON.parse(r.getContentText());
    out = { fotos: (j.photos || []).map((p) => ({ id: p.id, src: p.src.large, mini: p.src.medium, cor: p.avg_color, autor: p.photographer, link: p.url, alt: p.alt || '', fonte: 'Pexels' })) };
  }
  try { cache.put(ck, JSON.stringify(out), 21600); } catch (e) {}
  return out;
}

/* ---------------- salvar dossiê ---------------- */
function salvar(d) {
  let id = P.getProperty('PLANILHA_ID'); let ss;
  if (id) ss = SpreadsheetApp.openById(id);
  else { ss = SpreadsheetApp.create('Delulu · diagnósticos de marca'); P.setProperty('PLANILHA_ID', ss.getId()); ss.getActiveSheet().appendRow(['quando', 'código', 'nome', 'marca', 'ramo', 'S', 'C', 'D', 'F', 'A', 'dossiê (JSON)']); }
  const e = d.eixos || {};
  ss.getSheets()[0].appendRow([new Date(), d.codigo, d.nome, d.marca, d.setor, e.S, e.C, e.D, e.F, e.A, JSON.stringify(d).slice(0, 49000)]);
  const para = P.getProperty('EMAIL');
  if (para) MailApp.sendEmail({ to: para, subject: `✦ diagnóstico ${d.codigo} · ${d.marca}`, body: `${d.nome} terminou o diagnóstico da marca ${d.marca} (${d.setor}).\n\nO dossiê completo está no anexo. Cola ele no Claude pra análise.\n\nPlanilha: ${ss.getUrl()}`, attachments: [Utilities.newBlob(JSON.stringify(d, null, 2), 'application/json', `${d.codigo}-${String(d.marca).replace(/\W+/g, '-')}.json`)] });
  return { ok: true };
}

/* rode isto uma vez no editor pra autorizar e testar */
function testar() {
  Logger.log(JSON.stringify(setor({ marca: 'Teste', texto: 'faço bolos de aniversário em casa' })));
  Logger.log(JSON.stringify(fotos('bakery pastry display pastel', 3, 'portrait')).slice(0, 300));
}
