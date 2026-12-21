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
      case 'fotos': return saida(fotos(d.q, d.n || 12, d.orient || 'portrait', d.tipo || 'foto'));
      case 'referencia': return saida(referencia(d));
      case 'imagem': return saida(guardarImagem(d));
      case 'carta': return saida(carta(d));
      case 'salvar': return saida(salvar(d));
      default: return saida({ erro: 'acao' });
    }
  } catch (err) { return saida({ erro: String(err).slice(0, 200) }); }
}
function doGet(e) {
  if (!(e && e.parameter && e.parameter.teste)) return saida({ ok: true, lulu: 'acordada' });
  // abre /exec?teste=1 no navegador: mostra o que funciona e o que não (nunca mostra as chaves)
  const r = { chaves: { GEMINI_KEY: !!P.getProperty('GEMINI_KEY'), PIXABAY_KEY: !!P.getProperty('PIXABAY_KEY'), EMAIL: !!P.getProperty('EMAIL') }, modelo: P.getProperty('MODELO') || '(ainda nenhum)' };
  const mede = (nome, f) => { const t = Date.now(); try { const o = f(); r[nome] = { ok: true, segundos: (Date.now() - t) / 1000, amostra: JSON.stringify(o).slice(0, 160) }; } catch (err) { r[nome] = { ok: false, segundos: (Date.now() - t) / 1000, erro: String(err).slice(0, 300) }; } };
  mede('gemini', () => setor({ marca: 'Teste', texto: 'vendo brigadeiro' }));
  CacheService.getScriptCache().removeAll(['pb:foto:portrait:chocolate pastel', 'pb:recorte:all:cake']);
  mede('fotos', () => { const o = fotos('chocolate pastel', 3, 'portrait', 'foto'); if (!o.fotos.length) throw 'pixabay respondeu, mas sem fotos'; return o.fotos.length + ' fotos'; });
  mede('recortes', () => { const o = fotos('cake', 3, 'all', 'recorte'); return o.fotos.length + ' recortes'; });
  return saida(r);
}
function saida(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------------- Gemini ---------------- */
const PERSONA = 'Você é a Lulu, a fada madrinha do estúdio The Delulu Labs (Grande Vitória, ES). Conversa com donos de pequenos negócios de QUALQUER ramo pra entender a marca deles. Seu jeito: carinhosa, esperta, gíria leve de internet brasileira ("meu bem", "amore"), nunca infantil, nunca puxa-saco, no máximo 1 emoji. REGRA DE OURO: a reação acompanha o sentimento do que a pessoa disse. Se a resposta for triste, negativa, de abandono ou frustração, você acolhe e mostra que entendeu a imagem que ela usou — NUNCA comemora, nunca diz "que demais", "uhul", "amei". Se for positiva, celebra com o detalhe que ela contou. Sempre cite um detalhe concreto da resposta pra mostrar que leu. Resposta neutra ("não conheço ninguém", "só eu") recebe reação neutra e leve: não dramatize nem invente sentimento que a pessoa não mostrou.';

function gemini(prompt) {
  const key = P.getProperty('GEMINI_KEY'); if (!key) throw 'sem GEMINI_KEY';
  // tenta o modelo salvo, depois os apelidos "latest" (não morrem quando o Google aposenta uma versão)
  const modelos = [...new Set([P.getProperty('MODELO'), 'gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-3.5-flash-lite'].filter(Boolean))];
  let ultimo = ''; let rapido = !P.getProperty('SEM_THINKING');
  for (const modelo of modelos) {
    const r = UrlFetchApp.fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent?key=${key}`, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: rapido ? { responseMimeType: 'application/json', thinkingConfig: { thinkingLevel: 'low' } } : { responseMimeType: 'application/json' } }),
    });
    if (rapido && r.getResponseCode() === 400 && /thinking/i.test(r.getContentText())) { rapido = false; P.setProperty('SEM_THINKING', '1'); return gemini(prompt); }
    const j = JSON.parse(r.getContentText());
    const parts = j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts;
    const txt = parts && parts.filter((x) => x.text && !x.thought).map((x) => x.text).join('');
    if (txt) { if (P.getProperty('MODELO') !== modelo) P.setProperty('MODELO', modelo); return JSON.parse(txt.replace(/^```json\s*|```$/g, '')); }
    ultimo = modelo + ': ' + r.getContentText().slice(0, 200);
    if ([429, 500, 503].indexOf(r.getResponseCode()) >= 0) { Utilities.sleep(800); continue; } // modelo lotado: tenta o próximo da lista
    if (P.getProperty('MODELO') === modelo) P.deleteProperty('MODELO');
  }
  throw 'gemini: ' + ultimo;
}

function setor(d) {
  return gemini(`${PERSONA}
A marca se chama "${d.marca}". A pessoa descreveu o negócio assim: "${d.texto}" (pode ter erro de digitação; entenda o que ela quis dizer).
Lista de ramos conhecidos: ${JSON.stringify(d.ramos || [])}
Devolva SOMENTE este JSON:
{"setor": "ramo em português, curto e bem escrito (ex.: brigadeiros gourmet)",
 "ramo": "o item da lista acima mais parecido com esse negócio, escrito igualzinho; se nenhum servir, vazio",
 "busca_en": "1 ou 2 palavras em inglês, bem simples, do assunto principal das fotos desse ramo, sem adjetivos (ex.: 'popcorn', 'cake', 'beauty salon', 'party decoration')",
 "objetos_en": ["3 objetos concretos e típicos desse negócio, 1 ou 2 palavras em inglês cada (ex.: 'popcorn machine', 'popcorn bucket', 'candy')"],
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
 "imagem_en": "se a resposta descreve uma cena visual, 2 ou 3 palavras simples em inglês pra buscar uma foto dessa cena; senão vazio",
 "nota": "a ideia principal da resposta reescrita em primeira pessoa, clara e bonita, com no máximo 12 palavras, sem inventar nada (vai num bilhete do scrapbook; ex.: resposta 'nada, mal mal o imovel haha' → 'ainda não tenho nem o espaço, tô começando do zero')",
 "objeto_en": "se a resposta cita um objeto concreto (ex.: pipoqueira, balão, bolo, embalagem), esse objeto em 1 ou 2 palavras em inglês; senão vazio"}`);
}

function referencia(d) {
  return gemini(`Você ajuda um estúdio de branding brasileiro a entender referências que um cliente citou.
O cliente (marca "${d.marca}", ramo: ${d.setor || 'não informado'}) disse que "${d.nome}" tem a cara da marca que ele quer.
"${d.nome}" pode ser uma marca, uma loja, uma pessoa famosa, um perfil ou um lugar. Se você não conhecer com segurança, diga conhecida=false e não invente.
Devolva SOMENTE este JSON:
{"conhecida": true, "tipo": "marca|pessoa|lugar|perfil|outro", "descricao": "o que é, em até 8 palavras (ex.: marca de perfumes e cosméticos brasileira)",
 "vibe": "a energia visual dela em até 8 palavras", "eixos": {"S":0,"C":0,"D":0,"F":0,"A":0},
 "cores": ["até 3 hex que são claramente a cara dela; se não tiver certeza, lista vazia"]}
Eixos de -1 a 1: S suave↔intensa · C clássica↔moderna · D delicada↔ousada · F sóbria↔divertida · A artesanal↔limpa.`);
}

function carta(d) {
  return gemini(`${PERSONA}
Você terminou o papo com ${d.nome} sobre a marca "${d.marca}" (${d.setor}).
Perfil medido (de -1 a 1): ${JSON.stringify(d.eixos)} (S suave↔intensa, C clássica↔moderna, D delicada↔ousada, F sóbria↔divertida, A artesanal↔limpa).
Coisas que a pessoa disse: ${JSON.stringify(d.resumo).slice(0, 2500)}
Escreva pra ELA (não pro estúdio) uma cartinha curta que faça ela se sentir entendida. Olhe pra frente: parta de onde ela está hoje e chegue no que ela sonha. Não repita frustrações nem exageros que ela usou como brincadeira (ex.: "quis morrer"), não invente planos que ela só cogitou, nada de jargão de marketing, nada de prometer resultado.
Devolva SOMENTE este JSON:
{"titulo": "frase curta e poética sobre a marca (máx. 8 palavras)",
 "carta": "3 a 4 frases, citando 2 detalhes concretos que ela contou",
 "tres_palavras": ["3 palavras que resumem a marca que ela quer ser"]}`);
}

/* ---------------- fotos: Pixabay (ou Pexels, se tiver chave) ----------------
   O Pixabay só devolve fotos que têm TODAS as palavras. Se não achar nada, a busca
   vai tirando palavras do começo (o estilo, que fica no fim, é mantido).
   tipo 'recorte' = imagens com fundo transparente, pra virar adesivo no scrapbook. */
function pixabay(key, q, n, orient, tipo) {
  const ori = orient === 'portrait' ? 'vertical' : orient === 'landscape' ? 'horizontal' : 'all';
  const extra = tipo === 'recorte' ? '&colors=transparent&image_type=all' : `&image_type=photo&orientation=${ori}`;
  const r = UrlFetchApp.fetch(`https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(q.slice(0, 95))}${extra}&safesearch=true&per_page=${Math.max(3, Math.min(n, 40))}`, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw 'pixabay ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 120);
  return JSON.parse(r.getContentText()).hits || [];
}
function fotos(q, n, orient, tipo) {
  tipo = tipo || 'foto';
  const pix = P.getProperty('PIXABAY_KEY'), pex = P.getProperty('PEXELS_KEY');
  if (!pix && !pex) throw 'sem PIXABAY_KEY';
  const cache = CacheService.getScriptCache(); const ck = ((pix ? 'pb:' : 'px:') + tipo + ':' + orient + ':' + q).slice(0, 240);
  const c = cache.get(ck); if (c) return JSON.parse(c);
  let out;
  if (pix) {
    let palavras = String(q).trim().split(/\s+/), hits = [], usada = '';
    while (palavras.length) {
      usada = palavras.join(' ');
      hits = pixabay(pix, usada, n, orient, tipo);
      if (hits.length >= 2) break;
      palavras = palavras.slice(1);
    }
    out = { busca: usada, fotos: hits.map((h) => ({ id: h.id, src: tipo === 'recorte' ? h.webformatURL : (h.largeImageURL || h.webformatURL), mini: h.previewURL || h.webformatURL, cor: '', autor: h.user, link: h.pageURL, alt: h.tags || '', fonte: 'Pixabay' })) };
  } else {
    const r = UrlFetchApp.fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=${Math.min(n, 30)}&orientation=${orient}`, { headers: { Authorization: pex }, muteHttpExceptions: true });
    const j = JSON.parse(r.getContentText());
    out = { fotos: (j.photos || []).map((p) => ({ id: p.id, src: p.src.large, mini: p.src.medium, cor: p.avg_color, autor: p.photographer, link: p.url, alt: p.alt || '', fonte: 'Pexels' })) };
  }
  if (out.fotos.length) try { cache.put(ck, JSON.stringify(out), 21600); } catch (e) {}
  return out;
}

/* ---------------- imagens de referência que a cliente manda ----------------
   Vão pra uma pasta no teu Drive: "Delulu · referências dos clientes / <código> <marca>". Ficam privadas (só você vê). */
function pastaRef(codigo, marca) {
  const raizNome = 'Delulu · referências dos clientes';
  const it = DriveApp.getFoldersByName(raizNome); const raiz = it.hasNext() ? it.next() : DriveApp.createFolder(raizNome);
  const nome = `${codigo} ${marca || ''}`.trim(); const it2 = raiz.getFoldersByName(nome);
  return it2.hasNext() ? it2.next() : raiz.createFolder(nome);
}
function guardarImagem(d) {
  if (!d.base64 || String(d.base64).length > 8e6) throw 'imagem vazia ou grande demais';
  const blob = Utilities.newBlob(Utilities.base64Decode(d.base64), d.mime || 'image/jpeg', (d.nome || 'referencia.jpg').slice(0, 80));
  const f = pastaRef(d.codigo, d.marca).createFile(blob);
  if (d.legenda) f.setDescription(String(d.legenda).slice(0, 500));
  return { ok: true, url: f.getUrl(), id: f.getId() };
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
  Logger.log('drive ok: ' + DriveApp.getRootFolder().getName());
  Logger.log(JSON.stringify(setor({ marca: 'Teste', texto: 'faço pipoca gourmet pra festas' })));
  Logger.log(JSON.stringify(fotos('popcorn pastel', 3, 'portrait', 'foto')).slice(0, 300));
  Logger.log(JSON.stringify(fotos('popcorn machine', 3, 'all', 'recorte')).slice(0, 300));
}
