/* o universo da tua marca · the delulu labs — v2
   A Lulu lê cada resposta (Gemini, pelo Apps Script), reage ao sentimento e decide se aprofunda.
   Os duelos usam fotos reais do ramo da pessoa (Pixabay). O scrapbook se monta com o que ela escolhe.
   No fim, a cliente recebe uma cartinha; o Harley recebe o dossiê completo (planilha + e-mail).
   Técnicas: incidente crítico, perguntas sobre comportamento real, escada de porquês,
   metáfora/projeção (ZMET), escolha forçada adaptativa com tempo de resposta. */

// URL do Web App do Apps Script (apps-script/lulu.gs). Vazio = modo sem IA (reações neutras + Openverse).
const CEREBRO = new URLSearchParams(location.search).get('cerebro') || 'https://script.google.com/macros/s/AKfycbzU1f9cA11GrN-7CeYTmW2i1mSCKmi6IzhpiU_RwVxLgzilH_oJVfjGtGBzd2hu_oPyRA/exec';
const WHATS = '5527988847354';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const sorteio = (a) => a[(Math.random() * a.length) | 0];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LULU = 'media/logo/fada-rosa.webp';

/* ---------- estado ---------- */
const D = { codigo: 'DM-' + Date.now().toString(36).slice(-5).toUpperCase(), inicio: new Date().toISOString(), nome: '', marca: '', setor: '', busca_en: '', respostas: [], duelos_foto: [], duelos_letra: [], cores: {}, palavras: [], fotos_escolhidas: [], rejeitadas: [], ia: !!CEREBRO };
const EIXOS = [{ id: 'S', a: 'suave', b: 'intensa' }, { id: 'C', a: 'clássica', b: 'moderna' }, { id: 'D', a: 'delicada', b: 'ousada' }, { id: 'F', a: 'sóbria', b: 'divertida' }, { id: 'A', a: 'artesanal', b: 'limpa' }];
const obs = Object.fromEntries(EIXOS.map((e) => [e.id, []]));
const nota = (id) => { const o = obs[id]; const sw = o.reduce((s, x) => s + x.w, 0); return sw ? clamp(o.reduce((s, x) => s + x.v * x.w, 0) / sw, -1, 1) : 0; };
const certeza = (id) => obs[id].reduce((s, x) => s + x.w, 0);
const vetor = () => Object.fromEntries(EIXOS.map((e) => [e.id, +nota(e.id).toFixed(2)]));
function puxa(m, w, fonte) { for (const [k, v] of Object.entries(m || {})) if (obs[k] && +v) obs[k].push({ v: clamp(+v, -1, 1), w, fonte }); }

/* ---------- cérebro (Apps Script) ---------- */
async function cerebro(acao, dados, ms = 35000) {
  if (!CEREBRO) return null;
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms); const t0 = performance.now();
  const falha = (erro) => { (D.erros ||= []).push({ acao, erro: String(erro).slice(0, 200), s: +((performance.now() - t0) / 1000).toFixed(1) }); return null; };
  try {
    const r = await fetch(CEREBRO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ acao, ...dados }), signal: ctl.signal });
    const j = await r.json(); return j && !j.erro ? j : falha(j?.erro || 'vazio');
  } catch (e) { return falha(e.name === 'AbortError' ? 'demorou demais' : e.message); } finally { clearTimeout(t); }
}

/* ---------- banco de referências (marcas, pessoas, fontes, paletas, ramos) ---------- */
let BANCO = null;
const bancoPronto = fetch('banco.json').then((r) => r.json()).then((b) => (BANCO = b)).catch(() => null);
const fontesCarregadas = new Set();
function carregaFonte(l) { // só baixa a fonte quando ela vai aparecer
  if (!l?.fam || fontesCarregadas.has(l.css)) return; fontesCarregadas.add(l.css);
  const nome = l.css.replace(/'/g, '').replace(/ /g, '+');
  const link = document.createElement('link'); link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${nome}:${l.it ? 'ital,wght@1,' : 'wght@'}${l.w}&display=swap`;
  link.onerror = () => { const l2 = document.createElement('link'); l2.rel = 'stylesheet'; l2.href = `https://fonts.googleapis.com/css2?family=${nome}&display=swap`; document.head.append(l2); };
  document.head.append(link);
}

/* sem IA: reação neutra que respeita o sentimento (nunca comemora coisa ruim) */
const TRISTE = /(vazi|parad|abandon|teia|poeira|triste|difícil|dificil|medo|perdi|ruim|caro|sozinh|cansad|frustr|sumi|esquec|escur|feio|bagunç|ninguém|ninguem|morto|fraco|nada)/i;
const FELIZ = /(amei|feliz|orgulh|lind|chorou|emoç|incr|sucesso|deu certo|perfeit|maravilh|amo |lotad|cheio)/i;
function reacaoLocal(txt) {
  if (!txt) return 'tudo bem, segue o baile.';
  if (TRISTE.test(txt) && !FELIZ.test(txt)) return sorteio(['entendi… essa imagem diz muita coisa. é exatamente isso que a gente vai mudar.', 'poxa. obrigada por ser sincera, isso ajuda demais.', 'anotei com carinho. isso pesa, né?']);
  if (FELIZ.test(txt)) return sorteio(['olha isso! dá pra sentir o orgulho daqui.', 'que história boa. guarda isso, vai virar marca.', 'ai, que gostoso de ler.']);
  return sorteio(['anotado ✦', 'entendi.', 'hmm, faz sentido.']);
}

/* ---------- fotos: Pixabay pelo cérebro, Openverse como reserva ---------- */
const cacheFotos = {};
async function buscarFotos(q, n = 12, tipo = 'foto') {
  const ck = tipo + ':' + q; if (cacheFotos[ck]) return cacheFotos[ck];
  let lista = [];
  const j = await cerebro('fotos', { q, n, tipo, orient: tipo === 'recorte' ? 'all' : 'portrait' }, 15000);
  if (j?.fotos?.length) lista = j.fotos.map((f) => ({ ...f, fonte: f.fonte || 'Pixabay' }));
  else if (tipo === 'foto') {
    try { const r = await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=${n}&mature=false`); const o = await r.json();
      lista = (o.results || []).filter((x) => x.thumbnail).map((x) => ({ id: x.id, src: x.thumbnail, mini: x.thumbnail, cor: null, autor: x.creator, link: x.foreign_landing_url, fonte: 'Openverse' })); } catch {}
  }
  if (lista.length) cacheFotos[ck] = lista; return lista;
}
const usadas = new Set();
async function umaFoto(q, tipo = 'foto') { const l = await buscarFotos(q, 12, tipo); const livres = l.filter((f) => !usadas.has(f.id)); const f = livres.length ? sorteio(livres.slice(0, 8)) : null; if (f) usadas.add(f.id); return f; }
async function colarObjeto(q, legenda) { if (!q) return; const f = await umaFoto(q, 'recorte'); if (f) colarRecorte(f, legenda); }

/* polos de cada eixo em palavras de busca (em inglês, porque os bancos indexam assim) */
const POLOS = { // uma palavra por polo: o banco exige todas as palavras, então quanto mais simples, mais foto
  S: ['pastel', 'colorful'],
  C: ['vintage', 'modern'],
  D: ['delicate', 'bold'],
  F: ['elegant', 'fun'],
  A: ['handmade', 'minimal'],
};

/* ---------- letras (duelos de tipografia) ---------- */
const LETRAS = [ // fam = família tipográfica; t = onde ela puxa nos eixos
  { n: 'Cormorant itálico', fam: 'clássica', css: "'Cormorant Garamond'", w: 500, it: 1, t: { C: -.8, D: -.6, F: -.4 } },
  { n: 'Bodoni itálico', fam: 'clássica', css: "'Bodoni Moda'", w: 500, it: 1, t: { C: -.7, D: -.2, F: -.5 } },
  { n: 'Italiana', fam: 'clássica', css: "'Italiana'", w: 400, t: { C: -.4, D: -.9, F: -.6 } },
  { n: 'Playfair', fam: 'clássica', css: "'Playfair Display'", w: 600, t: { C: -.6, D: .1, F: -.3 } },
  { n: 'Abril Fatface', fam: 'vitrine', css: "'Abril Fatface'", w: 400, t: { C: -.5, D: .8, F: .2 } },
  { n: 'DM Serif', fam: 'vitrine', css: "'DM Serif Display'", w: 400, t: { C: -.3, D: .4, F: 0 } },
  { n: 'Fraunces', fam: 'vitrine', css: "'Fraunces'", w: 600, t: { C: -.1, D: .3, F: .3 } },
  { n: 'Josefin Sans light', fam: 'limpa', css: "'Josefin Sans'", w: 300, t: { C: .2, D: -.7, F: -.3 } },
  { n: 'Montserrat', fam: 'limpa', css: "'Montserrat'", w: 700, t: { C: .4, D: .3, F: -.3 } },
  { n: 'Space Grotesk', fam: 'limpa', css: "'Space Grotesk'", w: 500, t: { C: .8, D: .1, F: -.2 } },
  { n: 'Syne', fam: 'pop', css: "'Syne'", w: 800, t: { C: .9, D: .8, F: .2 } },
  { n: 'Unbounded', fam: 'pop', css: "'Unbounded'", w: 700, t: { C: 1, D: .9, F: .6 } },
  { n: 'Archivo Black', fam: 'pop', css: "'Archivo Black'", w: 400, t: { C: .7, D: 1, F: .3 } },
  { n: 'Fredoka', fam: 'redonda', css: "'Fredoka'", w: 600, t: { C: .3, D: .1, F: .9 } },
  { n: 'Baloo', fam: 'redonda', css: "'Baloo 2'", w: 700, t: { C: .1, D: .5, F: .8 } },
  { n: 'Bagel Fat One', fam: 'redonda', css: "'Bagel Fat One'", w: 400, t: { C: .4, D: .8, F: 1 } },
  { n: 'Great Vibes', fam: 'escrita', css: "'Great Vibes'", w: 400, t: { C: -.9, D: -.8, F: 0 } },
  { n: 'Pacifico', fam: 'escrita', css: "'Pacifico'", w: 400, t: { C: -.3, D: .3, F: .9 } },
  { n: 'Caveat', fam: 'escrita', css: "'Caveat'", w: 700, t: { C: .1, D: -.2, F: .6 } },
];
const todasLetras = () => BANCO?.fontes?.length ? BANCO.fontes.map((f) => ({ n: f.n, fam: f.fam, css: `'${f.n}'`, w: f.w, it: f.it ? 1 : 0, t: f.t, v: f.v })) : LETRAS;
const placar = {};
const estiloLetra = (l) => `font-family:${l.css},serif;font-weight:${l.w};${l.it ? 'font-style:italic;' : ''}`;

/* ---------- SCRAPBOOK ---------- */
const grade = $('.scrap__grade'); let pecas = 0;
const giro = () => `${(Math.random() * 7 - 3.5).toFixed(1)}deg`;
function rasgado() { // borda de papel rasgado, nova a cada peça
  const p = []; const n = 22; const j = () => +(Math.random() * 3.2).toFixed(1);
  for (let i = 0; i <= n; i++) p.push(`${(i / n * 100).toFixed(1)}% ${j()}%`);
  for (let i = 0; i <= n; i++) p.push(`${(100 - j()).toFixed(1)}% ${(i / n * 100).toFixed(1)}%`);
  for (let i = n; i >= 0; i--) p.push(`${(i / n * 100).toFixed(1)}% ${(100 - j()).toFixed(1)}%`);
  for (let i = n; i >= 0; i--) p.push(`${j()}% ${(i / n * 100).toFixed(1)}%`);
  return `polygon(${p.join(',')})`;
}
function blob() { // recorte orgânico, como se fosse de tesoura
  const pts = []; const n = 14; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 42 + Math.random() * 8; pts.push(`${(50 + Math.cos(a) * r).toFixed(1)}% ${(50 + Math.sin(a) * r).toFixed(1)}%`); }
  return `polygon(${pts.join(',')})`;
}
function colar(html, cls = '', fita = Math.random() < .6) {
  $('.scrap__vazio').hidden = true;
  const el = document.createElement('div'); el.className = `peca ${cls} ${fita ? 'fita' : ''}`; el.style.setProperty('--r', giro()); el.style.setProperty('--fr', `${(Math.random() * 14 - 7).toFixed(0)}deg`);
  el.innerHTML = html; grade.prepend(el); pecas++;
  const b = $('[data-abre-board]'); b.hidden = false; $('b', b).textContent = pecas;
  return el;
}
const credito = (f) => f ? `<p class="credito">foto: ${esc(f.autor || '—')} · ${esc(f.fonte)}</p>` : '';
function colarFoto(f, legenda) {
  if (!f) return; const tipo = sorteio(['polar', 'polar', 'rasgo', 'forma']);
  if (tipo === 'polar') colar(`<figure class="polar"><img src="${esc(f.src)}" alt="" referrerpolicy="no-referrer">${legenda ? `<figcaption>${esc(legenda)}</figcaption>` : ''}</figure>${credito(f)}`);
  else colar(`<div class="${tipo}" style="--clip:${tipo === 'rasgo' ? rasgado() : blob()}"><img src="${esc(f.src)}" alt="" referrerpolicy="no-referrer"></div>${credito(f)}`, '', tipo === 'rasgo');
}
function colarBilhete(rotulo, txt) { colar(`<div class="bilhete"><small>${esc(rotulo)}</small><p>${esc(txt)}</p></div>`); }
function colarAdesivo(txt, cor) { colar(`<span class="adesivo" style="--c:${cor || sorteio(['#FFE45C', '#FF9ED8', '#C8B8FF', '#9EE6FF', '#00FF01'])}">${esc(txt)}</span>`, '', false); }
function colarTinta(cores, nome = 'paleta') {
  colar(`<div class="tinta"><div class="tinta__faixas">${cores.map((c) => `<i style="background:${c};color:${luz(c) > .6 ? '#0F0F10' : '#fff'}"><span>${c.toUpperCase()}</span></i>`).join('')}</div><b>${esc(nome)}</b></div>`);
}
function colarLetra(l, txt = D.marca) { colar(`<div class="letreiro"><p style="${estiloLetra(l)}">${esc(txt)}</p><small>${esc(l.n)}</small></div>`); }
function colarRecorte(f, legenda) { colar(`<figure class="recorte"><img src="${esc(f.src)}" alt="" referrerpolicy="no-referrer">${legenda ? `<figcaption>${esc(legenda)}</figcaption>` : ''}</figure>`, 'peca--solta', false); }
function nomeScrap() { $('.scrap__nome').textContent = D.marca || 'tua marca'; }

/* ---------- cores ---------- */
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luz = (h) => { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const dist = (a, b) => { const x = hexRgb(a), y = hexRgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
function paletaFinal() { // cores amadas + cor média das fotos escolhidas; 5 bem diferentes entre si
  const pool = [...(D.cores.amo || []), ...D.fotos_escolhidas.map((f) => f.cor).filter((c) => /^#[0-9a-f]{6}$/i.test(c || ''))];
  const out = []; for (const c of pool) if (out.every((o) => dist(o, c) > 60)) out.push(c);
  return out.slice(0, 5).sort((a, b) => luz(b) - luz(a));
}
const CORES = ['#F7C5D9', '#FF9ED8', '#E8265E', '#B0103A', '#FFD3B5', '#FF8A3D', '#D9481C', '#7A2E12',
  '#FFF1A8', '#FFE45C', '#E8B10E', '#A07A1F', '#D7F5C8', '#7ED957', '#00A86B', '#14503A',
  '#CDEFF5', '#6FD3E8', '#2558FF', '#0B2A6B', '#E2D8FF', '#C8B8FF', '#7B4FE0', '#3D1A78',
  '#F4EFE6', '#E7DCC8', '#C9A66B', '#8C7B6B', '#FFFFFF', '#BDBDBD', '#4A4A4F', '#0F0F10'];

/* ---------- conversa ---------- */
const fio = $('.papo__fio'), resp = $('.papo__resp');
async function lulu(...msgs) {
  msgs = msgs.filter(Boolean);
  for (const [i, m] of msgs.entries()) {
    const li = document.createElement('li'); li.className = 'msg msg--lulu';
    li.innerHTML = `<span class="av ${i < msgs.length - 1 ? 'some' : ''}"><img src="${LULU}" alt=""></span><p class="digitando"><i></i><i></i><i></i></p>`;
    fio.append(li); rolar();
    await espera(RM ? 40 : clamp(m.length * 16, 450, 1200));
    const p = $('p', li); p.className = ''; p.innerHTML = m; rolar();
    if (i < msgs.length - 1) await espera(RM ? 40 : 220);
  }
}
function pensando() { const li = document.createElement('li'); li.className = 'msg msg--lulu'; li.innerHTML = `<span class="av"><img src="${LULU}" alt=""></span><p class="digitando"><i></i><i></i><i></i></p>`; fio.append(li); rolar(); return () => li.remove(); }
function eu(txt, extra = '') { const li = document.createElement('li'); li.className = 'msg msg--eu'; li.innerHTML = `<p>${esc(txt)}</p>${extra}`; fio.append(li); rolar(); }
function rolar() { requestAnimationFrame(() => scrollTo({ top: document.body.scrollHeight, behavior: RM ? 'auto' : 'smooth' })); }

/* texto com métricas de digitação: tempo até começar, tempo total, quanto apagou */
function pedirTexto({ ph = 'escreve do teu jeito…', pular = false, curto = false, ideias = [] } = {}) {
  return new Promise((ok) => {
    resp.innerHTML = `${ideias.length ? `<div class="ideias"><small>pode tocar numa ideia ou escrever do teu jeito:</small>${ideias.map((x) => `<button type="button" data-ideia="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}<div class="campo">${curto ? `<input type="text" placeholder="${ph}" maxlength="60">` : `<textarea rows="1" placeholder="${ph}"></textarea>`}<button class="enviar" type="button" disabled aria-label="Enviar">↑</button></div>${pular ? '<button class="pular" type="button">pular essa</button>' : ''}`;
    const t = $('textarea, input', resp), b = $('.enviar', resp);
    const m = { t0: performance.now(), primeira: null, apagou: 0 };
    const marca = () => { if (m.primeira == null) m.primeira = performance.now() - m.t0; };
    t.addEventListener('keydown', (e) => { marca(); if (e.key === 'Backspace' || e.key === 'Delete') m.apagou++; });
    t.addEventListener('input', (e) => { marca(); if (e.inputType && e.inputType.startsWith('delete')) m.apagou++; if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } b.disabled = !t.value.trim(); });
    t.focus({ preventScroll: true });
    const fim = (v) => { resp.innerHTML = ''; eu(v || '(pulei)'); ok({ texto: v, ms_ate_comecar: Math.round(m.primeira ?? 0), ms_total: Math.round(performance.now() - m.t0), apagou: m.apagou }); };
    const vai = () => { const v = t.value.trim(); if (v) fim(v); };
    b.onclick = vai; t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); vai(); } });
    if (pular) $('.pular', resp).onclick = () => fim('');
    $$('[data-ideia]', resp).forEach((bt) => bt.onclick = () => { const x = bt.dataset.ideia; t.value = t.value.trim() ? `${t.value.trim()}, ${x}` : x; bt.setAttribute('aria-pressed', 'true'); b.disabled = false; t.dispatchEvent(new Event('input')); t.focus(); });
  });
}
function pedirChips(ops) {
  return new Promise((ok) => {
    const t0 = performance.now();
    resp.innerHTML = `<div class="chips">${ops.map((o, i) => `<button type="button" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`;
    resp.onclick = (e) => { const c = e.target.closest('[data-i]'); if (!c) return; resp.onclick = null; const o = ops[+c.dataset.i]; resp.innerHTML = ''; eu(o.t); ok({ ...o, ms: Math.round(performance.now() - t0) }); };
  });
}
function pedirCores() {
  return new Promise((ok) => {
    let fase = 'amo'; const amo = []; const t0 = performance.now();
    const desenha = () => { resp.innerHTML = `<p class="cores__leg">${fase === 'amo' ? `toca em 3 cores que você <b>ama</b> (${amo.length}/3)` : 'agora 1 cor que você <b>não suporta</b>'}</p><div class="cores">${CORES.map((c) => `<button type="button" data-c="${c}" style="background:${c}" ${amo.includes(c) ? `data-marca="${amo.indexOf(c) + 1}"` : ''} aria-label="${c}"></button>`).join('')}</div>`; };
    desenha();
    resp.onclick = (e) => {
      const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c;
      if (fase === 'amo') { amo.includes(c) ? amo.splice(amo.indexOf(c), 1) : amo.length < 3 && amo.push(c); desenha(); if (amo.length === 3) { fase = 'odeio'; setTimeout(desenha, 250); } return; }
      if (amo.includes(c)) return; resp.onclick = null; resp.innerHTML = '';
      eu('amo essas, e essa não', `<div class="mini">${amo.map((x) => `<i style="background:${x}"></i>`).join('')}<i style="background:${c};outline:2px solid #E8265E;outline-offset:2px"></i></div>`);
      ok({ amo, odeio: c, ms: Math.round(performance.now() - t0) });
    };
  });
}

/* pergunta aberta: grava, a Lulu lê, reage ao sentimento e (se precisar) aprofunda uma vez */
const resumo = () => Object.fromEntries(D.respostas.filter((r) => r.texto).map((r) => [r.id, r.texto.slice(0, 220)]));
async function aberta(id, pergunta, { pular = false, aprofundar = true, colarComo = null, ideias = [], ph } = {}) {
  const r = await pedirTexto({ pular, ideias, ph });
  const item = { id, pergunta, ...r };
  D.respostas.push(item);
  if (!r.texto) { await lulu('tudo bem, segue o baile.'); return item; }
  const parar = pensando();
  const ia = await cerebro('ler', { marca: D.marca, setor: D.setor, pergunta, resposta: r.texto, podeAprofundar: aprofundar, contexto: resumo() });
  parar();
  if (ia) { item.leitura = ia; puxa(ia.eixos, 1, id); (ia.palavras || []).forEach((p) => D.palavras.push(p)); }
  await lulu(esc(ia?.reacao || reacaoLocal(r.texto)));
  if (colarComo) colarComo(ia?.nota || r.texto, ia);
  if (ia?.objeto_en) colarObjeto(ia.objeto_en, (ia.palavras || [])[0]);
  else if (ia?.imagem_en) umaFoto(ia.imagem_en).then((f) => f && colarFoto(f, (ia.palavras || [])[0]));
  let pergunta2 = aprofundar ? (ia ? ia.aprofundar : (r.texto.split(/\s+/).length < 10 ? 'me conta um pouquinho mais? por que isso importa pra você?' : '')) : '';
  if (pergunta2) {
    await lulu(esc(pergunta2));
    const r2 = await pedirTexto({ pular: true });
    item.aprofundamento = { pergunta: pergunta2, ...r2 };
    if (r2.texto) {
      const parar2 = pensando();
      const ia2 = await cerebro('ler', { marca: D.marca, setor: D.setor, pergunta: pergunta2, resposta: r2.texto, podeAprofundar: false, contexto: resumo() });
      parar2();
      if (ia2) { item.aprofundamento.leitura = ia2; puxa(ia2.eixos, 1, id + '+'); (ia2.palavras || []).forEach((p) => D.palavras.push(p)); }
      await lulu(esc(ia2?.reacao || reacaoLocal(r2.texto)));
    }
  }
  return item;
}

/* ---------- duelos de fotos reais (adaptativos) ---------- */
const agenda = Object.fromEntries(EIXOS.map((e) => [e.id, 0]));
async function prepararDuelo(base) {
  const eixo = [...EIXOS].sort((a, b) => (agenda[a.id] * 10 + certeza(a.id)) - (agenda[b.id] * 10 + certeza(b.id)) || Math.random() - .5)[0].id;
  agenda[eixo]++; // reserva o eixo pra não repetir no pré-carregamento
  const qs = POLOS[eixo].map((p) => `${base} ${p}`);
  const [fa, fb] = await Promise.all(qs.map((q) => umaFoto(q)));
  if (!fa || !fb) return null;
  [fa, fb].forEach((f) => { const im = new Image(); im.referrerPolicy = 'no-referrer'; im.src = f.src; });
  const lados = [{ foto: fa, polo: -1, q: qs[0] }, { foto: fb, polo: 1, q: qs[1] }];
  if (Math.random() < .5) lados.reverse();
  return { eixo, lados };
}
let proximoDuelo = null;
async function duelosFoto(total = 6) {
  const base = D.busca_base || D.busca_en || 'shop';
  let proximo = proximoDuelo || prepararDuelo(base);
  for (let n = 0; n < total; n++) {
    if (n === 3) { resp.innerHTML = ''; await lulu('tô começando a ver a tua cara aqui… 👀'); }
    const duelo = await proximo; if (n < total - 1) proximo = prepararDuelo(base);
    if (!duelo) { await lulu('a internet tá lenta pra buscar fotos, vamos seguir sem elas.'); break; }
    const { eixo, lados } = duelo;
    resp.innerHTML = `<div class="duelo__cont"><span>qual tem mais a cara da ${esc(D.marca)}?</span><span>${n + 1}/${total}</span></div><div class="duelo__barra"><i style="width:${(n / total * 100).toFixed(0)}%"></i></div><div class="duelo">${lados.map((l, i) => `<button type="button" class="foto" data-l="${i}" aria-label="opção ${i ? 'B' : 'A'}"><img src="${esc(l.foto.src)}" alt="" referrerpolicy="no-referrer" onload="this.classList.add('ok')"></button>`).join('')}</div><button class="duelo__nenhum" type="button" data-l="-1">nenhuma das duas</button>`;
    const t0 = performance.now();
    const i = await new Promise((ok) => { resp.onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) { resp.onclick = null; ok(+b.dataset.l); } }; });
    const ms = Math.round(performance.now() - t0); const peso = clamp(1.6 - ms / 5000, .55, 1.6);
    if (i < 0) { lados.forEach((l) => D.rejeitadas.push({ eixo, polo: l.polo, src: l.foto.src })); D.duelos_foto.push({ eixo, escolha: null, ms }); continue; }
    const esc_ = lados[i], outra = lados[1 - i];
    obs[eixo].push({ v: esc_.polo * .85, w: peso, fonte: 'duelo' });
    D.fotos_escolhidas.push({ src: esc_.foto.src, cor: esc_.foto.cor, autor: esc_.foto.autor, link: esc_.foto.link, eixo, polo: esc_.polo });
    D.rejeitadas.push({ eixo, polo: outra.polo, src: outra.foto.src });
    D.duelos_foto.push({ eixo, escolha: esc_.polo, busca: esc_.q, ms });
    colarFoto(esc_.foto, n % 3 === 0 ? sorteio(['isso!', 'sim ✦', 'essa vibe', 'guardar']) : '');
  }
  resp.innerHTML = '';
}

/* ---------- duelos de letra: família → letra → jeito de escrever ---------- */
const dL = (l, v) => EIXOS.reduce((acc, e) => acc + ((l.t[e.id] || 0) - (v[e.id] || 0)) ** 2, 0);
function corRotulo() { // o nome aparece nas cores que ela escolheu, como se fosse uma etiqueta de verdade
  const base = D.paleta_escolhida?.cores || D.cores?.amo || []; const fundo = base.find((c) => luz(c) < .82 && luz(c) > .08) || base.find((c) => luz(c) < .82) || '#0F0F10';
  return { fundo, tinta: luz(fundo) > .6 ? '#0F0F10' : '#FFFFFF' };
}
const cartaoLetra = (l, i, txt = D.marca) => { carregaFonte(l); const k = corRotulo(); return `<button type="button" data-l="${i}"><span class="letra" style="background:${k.fundo};color:${k.tinta}"><span style="${estiloLetra(l)}">${esc(txt)}</span></span></button>`; };
async function duelo2(a, b, rotulo, n, total) {
  resp.innerHTML = `<div class="duelo__cont"><span>${rotulo}</span><span>${n}/${total}</span></div><div class="duelo">${cartaoLetra(a, 0)}${cartaoLetra(b, 1)}</div>`;
  const t0 = performance.now();
  const i = await new Promise((ok) => { resp.onclick = (e) => { const bt = e.target.closest('[data-l]'); if (bt) { resp.onclick = null; ok(+bt.dataset.l); } }; });
  return { i, ms: Math.round(performance.now() - t0) };
}
async function duelosLetra() {
  const L = todasLetras(); L.forEach((l) => (placar[l.n] ||= 0));
  const v = vetor(); const total = 6; let n = 0;
  const rep = (f) => L.filter((l) => l.fam === f).sort((a, b) => dL(a, v) - dL(b, v))[0];
  // 5 famílias: as 3 que mais combinam com o que ela já mostrou + 2 de surpresa (pra não ficar viciado)
  const fams = [...new Set(L.map((l) => l.fam))].map(rep).sort((a, b) => dL(a, v) - dL(b, v));
  let vivas = [...fams.slice(0, 3), ...fams.slice(3).sort(() => Math.random() - .5).slice(0, 2)].sort(() => Math.random() - .5);
  vivas.forEach(carregaFonte);
  while (vivas.length > 1 && n < 4) {
    const [a, b] = vivas; n++;
    const r = await duelo2(a, b, 'qual tem mais a cara da tua marca?', n, total);
    const ganhou = r.i ? b : a, perdeu = r.i ? a : b;
    placar[ganhou.n] += 1; placar[perdeu.n] -= .5; puxa(ganhou.t, .5, 'letra');
    D.duelos_letra.push({ etapa: 'família', ganhou: `${ganhou.fam} (${ganhou.n})`, perdeu: `${perdeu.fam} (${perdeu.n})`, ms: r.ms });
    vivas = [...vivas.slice(2), ganhou];
  }
  const fam = vivas[0].fam; D.familia_letra = fam;
  let campea = vivas[0];
  const rival = L.filter((l) => l.fam === fam && l !== campea).sort((a, b) => dL(a, v) - dL(b, v))[0];
  if (rival) {
    n++; await lulu(`gostou do estilo <b>${esc(fam)}</b> ✦ agora escolhe entre duas desse tipo:`);
    const r = await duelo2(campea, rival, 'e agora, qual das duas?', n, total);
    const ganhou = r.i ? rival : campea; placar[ganhou.n] += 1;
    D.duelos_letra.push({ etapa: 'dentro da família', ganhou: ganhou.n, perdeu: (r.i ? campea : rival).n, ms: r.ms });
    campea = ganhou;
  }
  n++;
  const formas = [['MAIÚSCULA', D.marca.toUpperCase()], ['minúscula', D.marca.toLowerCase()], ['Normal', D.marca]];
  const k = corRotulo();
  resp.innerHTML = `<div class="duelo__cont"><span>e de qual jeito escrever?</span><span>${n}/${total}</span></div><div class="escrita">${formas.map(([, t], i) => `<button type="button" data-l="${i}"><span class="letra" style="background:${k.fundo};color:${k.tinta}"><span style="${estiloLetra(campea)}">${esc(t)}</span></span></button>`).join('')}</div>`;
  const t0 = performance.now();
  const iw = await new Promise((ok) => { resp.onclick = (e) => { const bt = e.target.closest('[data-l]'); if (bt) { resp.onclick = null; ok(+bt.dataset.l); } }; });
  D.escrita = { forma: formas[iw][0], ms: Math.round(performance.now() - t0) };
  resp.innerHTML = '';
  const top = Object.entries(placar).sort((a, b) => b[1] - a[1]).map(([nm]) => L.find((l) => l.n === nm)).filter(Boolean);
  const segunda = top.find((l) => l !== campea);
  D.letras = [campea.n, segunda?.n].filter(Boolean);
  D.pares_sugeridos = (BANCO?.pares || []).filter((p) => p.titulo === campea.n).map((p) => `${p.titulo} + ${p.apoio} (${p.v})`);
  colarLetra(campea, formas[iw][1]); if (segunda) colarLetra(segunda);
}

/* ---------- paletas prontas: depois das cores, ela escolhe uma combinação ---------- */
const hue = (h) => { const [r, g, b] = hexRgb(h).map((x) => x / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); if (mx === mn) return -1; const d = mx - mn; let hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (hh * 60 + 360) % 360; };
function escolherPaletas() {
  const lista = BANCO?.paletas || []; if (!lista.length) return [];
  const amo = D.cores?.amo || [], odeio = D.cores?.odeio, v = vetor();
  const perto = (c, alvo) => Math.min(...alvo.map((a) => dist(c, a)));
  const nota_ = (p) => {
    let n = -dL({ t: p.m }, v) * 40;
    n -= amo.length ? p.cores.reduce((s, c) => s + perto(c, amo), 0) / p.cores.length / 4 : 0;
    if (odeio && p.cores.some((c) => dist(c, odeio) < 70)) n -= 60;
    if (D.ramo && p.ramos.some((r) => r === D.ramo.r)) n += 25;
    return n;
  };
  const ord = [...lista].sort((a, b) => nota_(b) - nota_(a));
  return [...ord.slice(0, 3), sorteio(ord.slice(8, 20))].filter(Boolean); // 3 que combinam + 1 provocação
}
function pedirPaleta(ops) {
  return new Promise((ok) => {
    const t0 = performance.now();
    resp.innerHTML = `<div class="paletas">${ops.map((p, i) => `<button type="button" data-i="${i}"><span class="paletas__faixa">${p.cores.map((c) => `<i style="background:${c}"></i>`).join('')}</span><small>${esc(p.n)}</small></button>`).join('')}</div><button class="duelo__nenhum" type="button" data-i="-1">nenhuma, fico com as minhas</button>`;
    resp.onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b) return; resp.onclick = null; const i = +b.dataset.i; resp.innerHTML = ''; eu(i < 0 ? 'fico com as minhas cores' : ops[i].n); ok({ i, ms: Math.round(performance.now() - t0) }); };
  });
}
async function paletas() {
  const ops = escolherPaletas(); if (!ops.length) return;
  await lulu('separei umas combinações prontas que conversam com o que você escolheu.', 'alguma dessas tem a tua cara?');
  const { i, ms } = await pedirPaleta(ops);
  D.paletas_mostradas = ops.map((p) => p.n);
  if (i < 0) { D.paleta_escolhida = null; D.paleta_rejeitou = true; return; }
  const p = ops[i]; D.paleta_escolhida = { nome: p.n, cores: p.cores, vibe: p.v, ms };
  puxa(p.m, .8, 'paleta'); colarTinta(p.cores, p.n);
}

/* ---------- referências: marcas e pessoas que têm a cara da marca ---------- */
const REFS = [
  { t: 'Wepink', c: 'beleza', d: 'perfumes e cosméticos, rosa e glam', m: { S: .6, C: .6, D: .6, F: .6, A: .1 } },
  { t: 'Natura', c: 'beleza', d: 'cosméticos com natureza brasileira', m: { S: -.3, D: -.3, A: -.5 } },
  { t: 'O Boticário', c: 'beleza', d: 'perfumaria de shopping', m: { C: -.1, F: .1, A: .3 } },
  { t: 'Granado', c: 'beleza', d: 'farmácia antiga, vintage carioca', m: { S: -.3, C: -.9, D: -.5, F: -.2, A: -.3 } },
  { t: 'Boca Rosa Beauty', c: 'beleza', d: 'maquiagem jovem e rosa', m: { S: .5, C: .6, D: .4, F: .6, A: .3 } },
  { t: 'Sallve', c: 'beleza', d: 'skincare limpinho e colorido', m: { S: .3, C: .8, D: .2, F: .4, A: .7 } },
  { t: 'Glossier', c: 'beleza', d: 'rosinha minimalista', m: { S: -.6, C: .7, D: -.4, F: .2, A: .8 } },
  { t: 'Aesop', c: 'beleza', d: 'botica sóbria e editorial', m: { S: -.5, C: -.3, D: -.2, F: -.8, A: .2 } },
  { t: 'Farm Rio', c: 'moda', d: 'estampa tropical alegre', m: { S: .8, C: .1, D: .3, F: .8, A: -.6 } },
  { t: 'Melissa', c: 'moda', d: 'plástico pop e colorido', m: { S: .6, C: .7, D: .5, F: .8, A: .4 } },
  { t: 'Osklen', c: 'moda', d: 'praia chique e minimalista', m: { S: -.4, C: .5, F: -.5, A: .5 } },
  { t: 'Havaianas', c: 'moda', d: 'solar, simples e brasileira', m: { S: .6, C: .2, D: .3, F: .7, A: .3 } },
  { t: 'Animale', c: 'moda', d: 'sofisticada e sensual', m: { C: .2, D: .4, F: -.5, A: .4 } },
  { t: 'Zara', c: 'moda', d: 'moda de vitrine editorial', m: { S: -.2, C: .6, D: .2, F: -.5, A: .8 } },
  { t: 'Nike', c: 'moda', d: 'esporte, atitude e contraste', m: { S: .7, C: .8, D: .9, F: .2, A: .7 } },
  { t: 'Cacau Show', c: 'comida', d: 'chocolate de presente popular', m: { S: .4, C: -.2, D: .1, F: .4 } },
  { t: 'Kopenhagen', c: 'comida', d: 'chocolate de presente premium', m: { S: .1, C: -.6, F: -.3, A: .2 } },
  { t: 'Starbucks', c: 'comida', d: 'café de rede aconchegante', m: { C: .2, A: .3 } },
  { t: 'Coca-Cola', c: 'comida', d: 'vermelho clássico de festa', m: { S: .9, C: -.4, D: .6, F: .8, A: .2 } },
  { t: 'Guaraná Antarctica', c: 'comida', d: 'refri brasileiro de festa', m: { S: .8, D: .5, F: .8, A: .1 } },
  { t: 'Magnum', c: 'comida', d: 'sorvete com cara de luxo', m: { S: .4, C: -.2, D: .5, F: -.1, A: .4 } },
  { t: "McDonald's", c: 'comida', d: 'fast food vermelho e amarelo', m: { S: .9, C: .1, D: .7, F: .7, A: .6 } },
  { t: 'Ladurée', c: 'comida', d: 'macarons pastel parisienses', m: { S: -.6, C: -.8, D: -.8, F: .2, A: .1 } },
  { t: 'Imaginarium', c: 'infantil', d: 'presentes criativos e lúdicos', m: { S: .5, C: .4, D: .2, F: .9 } },
  { t: 'Lego', c: 'infantil', d: 'blocos coloridos e criativos', m: { S: .9, C: .3, D: .6, F: .9, A: .6 } },
  { t: 'Barbie', c: 'infantil', d: 'rosa choque e glamour', m: { S: .9, C: .2, D: .7, F: .8, A: .3 } },
  { t: 'Disney', c: 'infantil', d: 'magia e conto de fadas', m: { S: .4, C: -.5, D: -.2, F: .6, A: .2 } },
  { t: 'Mundo Bita', c: 'infantil', d: 'desenho brasileiro suave', m: { S: .2, C: .3, D: -.4, F: .8, A: -.2 } },
  { t: 'Tok&Stok', c: 'casa', d: 'móveis jovens e funcionais', m: { C: .6, F: .2, A: .6 } },
  { t: 'IKEA', c: 'casa', d: 'design escandinavo acessível', m: { S: .1, C: .7, F: .2, A: .8 } },
  { t: 'Westwing', c: 'casa', d: 'decoração de revista', m: { S: -.3, F: -.3, A: .3 } },
  { t: 'Chanel', c: 'luxo', d: 'preto e branco atemporal', m: { S: -.4, C: -.8, D: .2, F: -.9, A: .7 } },
  { t: 'Tiffany & Co.', c: 'luxo', d: 'azul icônico de joalheria', m: { S: -.4, C: -.7, D: -.4, F: -.5, A: .6 } },
  { t: 'Louis Vuitton', c: 'luxo', d: 'monograma e tradição', m: { C: -.8, D: .3, F: -.6, A: .3 } },
  { t: 'Nubank', c: 'tech', d: 'roxo, simples e direto', m: { S: .4, C: .9, D: .4, F: .2, A: .9 } },
  { t: 'Apple', c: 'tech', d: 'minimalismo absoluto', m: { S: -.5, C: .8, F: -.6, A: 1 } },
  { t: 'iFood', c: 'tech', d: 'delivery vermelho e divertido', m: { S: .8, C: .6, D: .5, F: .8, A: .5 } },
  { t: 'Xuxa', c: 'gente', d: 'rainha dos baixinhos, nostalgia', m: { S: .5, C: -.2, D: -.4, F: .6, A: -.2 } },
  { t: 'Anitta', c: 'gente', d: 'pop ousado e internacional', m: { S: .8, C: .7, D: .8, F: .6, A: .2 } },
  { t: 'Ivete Sangalo', c: 'gente', d: 'alegria e carnaval', m: { S: .8, C: .2, D: .6, F: .9 } },
  { t: 'Virginia Fonseca', c: 'gente', d: 'influencer de família, rosa', m: { S: .4, C: .5, D: .2, F: .5, A: .4 } },
  { t: 'Bruna Marquezine', c: 'gente', d: 'moda e elegância jovem', m: { C: .5, D: .3, A: .5 } },
  { t: 'Sabrina Sato', c: 'gente', d: 'extravagante e divertida', m: { S: .9, C: .5, D: .8, F: .9 } },
  { t: 'Fernanda Montenegro', c: 'gente', d: 'sabedoria e clássico', m: { S: -.4, C: -.9, F: -.6 } },
  { t: 'Pabllo Vittar', c: 'gente', d: 'drag pop colorido', m: { S: 1, C: .8, D: .9, F: .9 } },
  { t: 'Taylor Swift', c: 'gente', d: 'pop romântico e nostálgico', m: { S: .2, C: -.1, D: .1, F: .4, A: .1 } },
  { t: 'Gisele Bündchen', c: 'gente', d: 'natural, elegante e global', m: { S: -.3, C: .1, D: .1, F: -.4, A: .5 } },
  { t: 'Rita Lee', c: 'gente', d: 'rock irreverente brasileiro', m: { S: .6, C: .2, D: .8, F: .8, A: -.4 } },
];
const refsBase = () => BANCO?.marcas ? [...BANCO.marcas, ...BANCO.pessoas] : REFS;
const cats = () => ['tudo', ...new Set(refsBase().map((r) => r.c))];
const semAcento = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pedirRefs(max = 3) {
  return new Promise((ok) => {
    const sel = []; let cat = 'tudo', busca = ''; const t0 = performance.now();
    const BASE = refsBase();
    resp.innerHTML = `<div class="refs"><div class="refs__sel"></div><input class="refs__busca" type="text" placeholder="procura ou escreve qualquer marca, loja ou pessoa"><div class="refs__cats">${cats().map((c) => `<button type="button" data-cat="${c}">${c}</button>`).join('')}</div><div class="refs__lista"></div><button type="button" class="enviar refs__ok" disabled>pronto</button></div>`;
    const lista = $('.refs__lista', resp), selEl = $('.refs__sel', resp), okB = $('.refs__ok', resp), inp = $('.refs__busca', resp);
    const desenha = () => {
      $$('[data-cat]', resp).forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      const q = semAcento(busca.trim());
      let itens = BASE.filter((r) => (cat === 'tudo' || r.c === cat) && (!q || semAcento(r.t).includes(q)));
      const exato = BASE.some((r) => semAcento(r.t) === q);
      lista.innerHTML = (q && !exato ? `<button type="button" class="ref ref--nova" data-nova="${esc(busca.trim())}"><b>+ “${esc(busca.trim())}”</b><small>adicionar essa</small></button>` : '')
        + itens.map((r) => `<button type="button" class="ref" data-t="${esc(r.t)}" aria-pressed="${sel.some((x) => x.t === r.t)}"><b>${esc(r.t)}</b><small>${esc(r.d)}</small>${r.cores?.length ? `<span class="ref__cores">${r.cores.slice(0, 4).map((c) => `<i style="background:${c}"></i>`).join('')}</span>` : ''}</button>`).join('');
      selEl.innerHTML = sel.length ? sel.map((r, i) => `<button type="button" class="ref__tag" data-tira="${i}">${esc(r.t)} ✕</button>`).join('') : `<small>escolhe até ${max}</small>`;
      okB.disabled = !sel.length;
    };
    const add = (r) => { if (sel.some((x) => x.t === r.t)) sel.splice(sel.findIndex((x) => x.t === r.t), 1); else if (sel.length < max) sel.push(r); desenha(); };
    inp.oninput = () => { busca = inp.value; desenha(); };
    inp.onkeydown = (e) => { if (e.key === 'Enter' && busca.trim()) { e.preventDefault(); const r = BASE.find((x) => semAcento(x.t) === semAcento(busca.trim())) || { t: busca.trim(), nova: true }; add(r); inp.value = busca = ''; desenha(); } };
    resp.onclick = (e) => {
      const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; desenha(); return; }
      const t = e.target.closest('[data-t]'); if (t) { add(BASE.find((r) => r.t === t.dataset.t)); return; }
      const nv = e.target.closest('[data-nova]'); if (nv) { add({ t: nv.dataset.nova, nova: true }); inp.value = busca = ''; desenha(); return; }
      const tr = e.target.closest('[data-tira]'); if (tr) { sel.splice(+tr.dataset.tira, 1); desenha(); return; }
      if (e.target.closest('.refs__ok') && sel.length) { resp.onclick = null; resp.innerHTML = ''; eu(sel.map((r) => r.t).join(' · ')); ok({ sel, ms: Math.round(performance.now() - t0) }); }
    };
    desenha();
  });
}
function colarRef(r) {
  const cs = r.cores?.length ? r.cores : ['#0F0F10'];
  colar(`<div class="revista"><span class="revista__faixa">${cs.map((c) => `<i style="background:${esc(c)}"></i>`).join('')}</span><small>a energia de</small><b>${esc(r.t)}</b>${r.d ? `<p>${esc(r.d)}</p>` : ''}</div>`, '', true);
}
async function referencias() {
  const { sel, ms } = await pedirRefs(3);
  D.refs = [];
  const parar = pensando();
  const lidas = await Promise.all(sel.map((r) => r.nova ? cerebro('referencia', { nome: r.t, marca: D.marca, setor: D.setor }) : null));
  parar();
  sel.forEach((r, i) => {
    const ia = lidas[i];
    const m = r.m || (ia?.conhecida ? ia.eixos : null);
    if (m) puxa(m, 1.2 / sel.length, 'ref');
    const item = { nome: r.t, do_banco: !r.nova, descricao: r.d || ia?.descricao || '', vibe: r.v || ia?.vibe || '', cores: (r.cores?.length ? r.cores : (ia?.cores || [])).filter((c) => /^#[0-9a-f]{6}$/i.test(c)), conhecida: r.nova ? !!ia?.conhecida : true,
      busca: { behance: `https://www.behance.net/search/projects?search=${encodeURIComponent(r.t + ' branding')}`, pinterest: `https://br.pinterest.com/search/pins/?q=${encodeURIComponent(r.t + ' identidade visual')}` } };
    D.refs.push(item);
    colarRef({ t: r.t, d: item.vibe || item.descricao, cores: item.cores });
  });
  D.refs_ms = ms;
  const vibes = D.refs.filter((x) => x.vibe).map((x) => `<b>${esc(x.nome)}</b>: ${esc(x.vibe)}`);
  await lulu(vibes.length ? `boa! olha a energia de cada uma:<br>${vibes.join('<br>')}` : 'anotei! vou usar isso de régua.');
}

/* ---------- submarcas: a marca-mãe já sai sabendo o que as filhas precisam ---------- */
function pedirRelativo(sub) {
  const linhas = [['S', 'mais calma', 'mais agitada'], ['D', 'mais delicada', 'mais ousada'], ['F', 'mais séria', 'mais divertida'], ['C', 'mais tradicional', 'mais moderna']];
  return new Promise((ok) => {
    const esc_ = {}; const t0 = performance.now();
    const desenha = () => { resp.innerHTML = `<div class="relativo">${linhas.map(([k, a, b]) => `<div class="relativo__linha"><button type="button" data-k="${k}" data-v="-1" aria-pressed="${esc_[k] === -1}">${a}</button><button type="button" data-k="${k}" data-v="0" aria-pressed="${esc_[k] === 0}">igual</button><button type="button" data-k="${k}" data-v="1" aria-pressed="${esc_[k] === 1}">${b}</button></div>`).join('')}<button type="button" class="ok" ${Object.keys(esc_).length < linhas.length ? 'disabled' : ''}>pronto</button></div>`; };
    desenha();
    resp.onclick = (e) => {
      const b = e.target.closest('[data-k]'); if (b) { esc_[b.dataset.k] = +b.dataset.v; desenha(); return; }
      if (e.target.closest('.ok') && Object.keys(esc_).length === linhas.length) {
        resp.onclick = null; resp.innerHTML = '';
        const txt = linhas.map(([k, a, b2]) => esc_[k] < 0 ? a : esc_[k] > 0 ? b2 : null).filter(Boolean);
        eu(txt.length ? `a ${sub} é ${txt.join(', ')}` : `a ${sub} tem a mesma cara`); ok({ ...esc_, ms: Math.round(performance.now() - t0) });
      }
    };
  });
}
async function submarcas() {
  for (const sm of D.submarcas) {
    await lulu(`agora vamos falar da <b>${esc(sm.nome)}</b> ✦`, `ela nasce da ${esc(D.marca)}, então eu só quero saber o que muda.`);
    await lulu(`o que a ${esc(sm.nome)} vende, e pra quem?`);
    const r = await pedirTexto({ ideias: ['festa infantil', 'pra mães', 'pra crianças', 'pra empresas', 'mais barato', 'mais exclusivo'] });
    sm.vende = r.texto; sm.metricas = { ms_total: r.ms_total, apagou: r.apagou };
    await lulu(`comparando com a ${esc(D.marca)}, a ${esc(sm.nome)} é…`);
    sm.relativo = await pedirRelativo(sm.nome);
    await lulu(`e as cores da ${esc(sm.nome)}? escolhe 3 que você ama pra ela (e 1 que não combina).`);
    sm.cores = await pedirCores();
    colarAdesivo(sm.nome, '#C8B8FF'); colarTinta(sm.cores.amo, `cores da ${sm.nome}`);
  }
}

/* ---------- imagens que ela já viu e amou (vão pra pasta do Harley no Drive) ---------- */
function reduzir(arq, max = 1400) {
  return new Promise((ok, erro) => {
    const img = new Image(); const url = URL.createObjectURL(arq);
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); ok({ url, b64: c.toDataURL('image/jpeg', .86).split(',')[1] }); };
    img.onerror = erro; img.src = url;
  });
}
function pedirImagens(max = 6) {
  return new Promise((ok) => {
    const lista = [];
    const desenha = () => {
      resp.innerHTML = `<div class="envio"><div class="envio__grade">${lista.map((x, i) => `<figure><img src="${x.url}" alt=""><input type="text" data-leg="${i}" placeholder="o que você gostou nela?" value="${esc(x.legenda)}"><button type="button" data-tira="${i}" aria-label="tirar">✕</button></figure>`).join('')}${lista.length < max ? `<label class="envio__add"><input type="file" accept="image/*" multiple hidden><span>+ adicionar imagem</span><small>print, foto, logo que você viu…</small></label>` : ''}</div><input class="envio__link" type="url" placeholder="ou cola um link (Pinterest, Instagram…)"><div class="envio__botoes"><button type="button" class="ok">${lista.length ? 'mandar essas' : 'não tenho nenhuma'}</button></div></div>`;
      $('input[type=file]', resp)?.addEventListener('change', async (e) => { for (const f of [...e.target.files].slice(0, max - lista.length)) { try { const r = await reduzir(f); lista.push({ ...r, nome: f.name, legenda: '' }); } catch {} } desenha(); });
      $$('[data-leg]', resp).forEach((inp) => inp.oninput = () => { lista[+inp.dataset.leg].legenda = inp.value; $('.ok', resp).textContent = 'mandar essas'; });
      $$('[data-tira]', resp).forEach((b) => b.onclick = () => { lista.splice(+b.dataset.tira, 1); desenha(); });
      $('.envio__link', resp).oninput = (e) => { if (e.target.value.trim()) $('.ok', resp).textContent = 'mandar'; };
      $('.ok', resp).onclick = () => { const link = $('.envio__link', resp).value.trim(); resp.innerHTML = ''; eu(lista.length ? `mandei ${lista.length} imagem${lista.length > 1 ? 'ns' : ''}${link ? ' e um link' : ''}` : link ? 'mandei um link' : 'não tenho nenhuma', lista.length ? `<div class="mini mini--fotos">${lista.map((x) => `<img src="${x.url}" alt="">`).join('')}</div>` : ''); ok({ lista, link }); };
    };
    desenha();
  });
}
async function imagensRef() {
  await lulu('tem alguma imagem que você viu por aí e pensou “queria assim”?', 'pode ser uma logo, uma embalagem, uma festa, um print do Instagram… manda aqui.');
  const { lista, link } = await pedirImagens();
  D.refs_imagens = []; if (link) D.refs_link = link;
  if (!lista.length) return;
  lista.forEach((x) => colar(`<figure class="polar"><img src="${x.url}" alt="">${x.legenda ? `<figcaption>${esc(x.legenda)}</figcaption>` : '<figcaption>ela amou</figcaption>'}</figure>`));
  const parar = pensando();
  const subidas = await Promise.all(lista.map((x) => cerebro('imagem', { codigo: D.codigo, marca: D.marca, nome: x.nome, base64: x.b64, mime: 'image/jpeg', legenda: x.legenda }, 45000)));
  parar();
  lista.forEach((x, i) => D.refs_imagens.push({ arquivo: x.nome, legenda: x.legenda, drive: subidas[i]?.url || null }));
  const falhou = subidas.filter((u) => !u).length;
  await lulu(falhou ? 'algumas não consegui guardar, mas tudo bem: no final você manda elas pro Harley pelo WhatsApp junto.' : 'guardei tudo ✦ o Harley vai ver cada uma.');
}

/* ---------- roteiro ----------
   Linguagem simples, com exemplos clicáveis. Quem ainda não vende recebe perguntas diferentes de quem já vende. */
const bilhete = (rotulo) => (t) => colarBilhete(rotulo, t);
async function conversa() {
  await lulu('oiii ✦ eu sou a Lulu, a fada madrinha do <b>the delulu labs</b>.', 'vou te fazer umas perguntas rapidinhas pra entender a tua marca. não tem resposta certa nem errada: responde como se tivesse conversando com uma amiga.', 'enquanto a gente conversa, eu vou montando um mural com a cara da tua marca ✂️');
  await lulu('primeiro: qual o teu nome?');
  D.nome = (await pedirTexto({ ph: 'teu nome', curto: true })).texto;
  await lulu(`prazer, ${esc(D.nome.split(' ')[0])}! e qual o nome da tua marca? (se ainda não tiver, escreve o nome que você pensou)`);
  D.marca = (await pedirTexto({ ph: 'nome da marca', curto: true })).texto; nomeScrap();
  colar(`<span class="rotulo">${esc(D.marca)}</span>`, '', false);

  await lulu(`o que a ${esc(D.marca)} vende ou faz?`);
  const neg = await pedirTexto({ ph: 'ex.: brigadeiro gourmet, bolo de festa, unha em gel…' });
  D.respostas.push({ id: 'negocio', pergunta: 'o que a marca vende ou faz', ...neg });
  await bancoPronto;
  const ramos = (BANCO?.ramos || []).map((r) => r.r);
  const parar = pensando(); const s = await cerebro('setor', { marca: D.marca, texto: neg.texto, ramos }); parar();
  if (s) { D.setor = s.setor; D.busca_en = s.busca_en; D.ramo = BANCO?.ramos?.find((r) => r.r === s.ramo) || null; await lulu(esc(s.reacao)); }
  else { D.setor = neg.texto; D.busca_en = 'shop'; D.ramo = null; await lulu('entendi! já tô imaginando.'); }
  D.objetos = [...(D.ramo?.objetos || []), ...(s?.objetos_en || [])];
  colarAdesivo(D.setor.slice(0, 32));
  D.objetos.slice(0, 2).forEach((o) => colarObjeto(o));
  const base = D.ramo?.buscas?.[0] || D.busca_en || 'shop';
  proximoDuelo = prepararDuelo(base); // já vai buscando as fotos enquanto ela responde
  D.busca_base = base;

  await lulu(`a ${esc(D.marca)} tem alguma linha ou marca filha que nasce dela?`, 'tipo uma linha infantil, uma linha de festas, uma versão mais em conta…');
  const temSub = await pedirChips([{ t: 'não, é só essa', n: 0 }, { t: 'sim, tem uma', n: 1 }, { t: 'sim, tem duas', n: 2 }]);
  D.submarcas = [];
  for (let i = 0; i < temSub.n; i++) {
    await lulu(i ? 'e o nome da outra?' : 'qual o nome dela?');
    const nm = (await pedirTexto({ ph: i ? 'nome da outra linha' : `ex.: ${D.marca} Kids`, curto: true })).texto;
    D.submarcas.push({ nome: nm }); colarAdesivo(nm, '#C8B8FF');
  }
  if (D.submarcas.length) await lulu(`então a gente começa pela marca-mãe, a <b>${esc(D.marca)}</b>. responde pensando nela, que é a base de tudo.`, `depois eu pergunto o que muda na ${D.submarcas.map((x) => esc(x.nome)).join(' e na ')}.`);

  await lulu('e hoje, você já vende?');
  const mom = await pedirChips([{ t: 'ainda não comecei', k: 'nao' }, { t: 'já vendo, mas pouquinho', k: 'pouco' }, { t: 'já vendo bastante', k: 'muito' }]);
  D.momento = mom.t; const vende = mom.k !== 'nao';

  await lulu(`hoje, como as pessoas conhecem a ${esc(D.marca)}?`, 'pode tocar nas ideias aí embaixo ou escrever do teu jeito.');
  await aberta('porta_hoje', 'como as pessoas conhecem a marca hoje', { aprofundar: true, colarComo: bilhete('como tá hoje'),
    ideias: ['só no boca a boca', 'pelo WhatsApp', 'tenho Instagram mas posto pouco', 'pelo iFood', 'ainda ninguém conhece'] });

  await lulu('agora a parte divertida ✦', 'vou te mostrar duas fotos por vez. toca na que tem mais a ver com a tua marca, sem pensar muito.', 'se nenhuma servir, tem o “nenhuma das duas”.');
  await duelosFoto(6);

  await lulu(`imagina a ${esc(D.marca)} daqui a <b>1 ano</b>, do jeitinho que você sonha.`, 'o que mudou?');
  await aberta('porta_sonho', 'como a marca está daqui a 1 ano, do jeito que sonha', { colarComo: bilhete('daqui a 1 ano'),
    ideias: ['tenho muito mais clientes', 'consigo cobrar mais caro', 'tenho uma lojinha', 'todo mundo da cidade conhece', 'vivo só disso'] });

  await lulu('agora as cores. sem pensar muito.');
  D.cores = await pedirCores(); colarTinta(D.cores.amo, 'cores que eu amo');
  await paletas();

  await lulu(`qual marca ou pessoa famosa tem o <b>estilo</b> que você queria pra ${esc(D.marca)}?`, 'pode ser de qualquer área. se não achar na lista, escreve o nome que eu procuro.');
  await referencias();

  await lulu(`agora a letra. vou te mostrar o nome <b>${esc(D.marca)}</b> escrito de jeitos diferentes, já nas tuas cores.`);
  await duelosLetra();

  await imagensRef();
  if (D.submarcas?.length) await submarcas();

  await lulu('por que você quer uma marca nova <b>agora</b>? o que você espera que mude?');
  await aberta('funcao_real', 'por que quer uma marca nova agora / o que espera que mude',
    { ideias: ['quero cobrar mais caro', 'quero parecer mais profissional', 'quero mais clientes', 'quero começar no Instagram', 'quero atender outro tipo de cliente'] });

  await lulu('quem você mais quer que compre de você?', 'me conta como é essa pessoa: idade, onde mora, o que ela gosta.');
  await aberta('publico', 'quem mais quer que compre (idade, onde mora, o que gosta)',
    { ideias: ['mulheres de 25 a 40 anos', 'mães', 'jovens', 'noivas', 'empresas', 'gente que mora perto de mim'] });

  if (vende) {
    await lulu('me conta de uma venda ou trabalho que você <b>amou</b> fazer. o que aconteceu?');
    await aberta('orgulho', 'venda ou trabalho que amou fazer', { pular: true });
    await lulu('teve algum trabalho que não saiu do jeito que você queria? (se não quiser falar, pode pular)');
    await aberta('esquecer', 'trabalho que não saiu como queria', { pular: true, aprofundar: false });
  } else {
    await lulu('o que fez você pensar “quero vender isso”?');
    await aberta('motivo', 'o que fez querer começar', { pular: true });
    await lulu('e por que uma cliente vai escolher você e não outra pessoa que vende a mesma coisa?');
    await aberta('diferencial', 'por que vão escolher ela', { pular: true, ideias: ['minha receita', 'capricho na embalagem', 'preço justo', 'atendimento carinhoso', 'entrega rápida'] });
  }

  await lulu('daqui a uns anos, você quer vender outras coisas também? (pode pular)');
  await aberta('futuro_5anos', 'daqui a uns anos quer vender outras coisas?', { pular: true, aprofundar: false });

  await lulu('você conhece alguém que vende a mesma coisa que você? pode ser nome ou @ do Instagram.');
  await aberta('concorrentes', 'quem vende a mesma coisa (nomes ou @)', { pular: true, aprofundar: false, ideias: ['não conheço ninguém'] });

  await lulu('quem vai ajudar a escolher a marca nova?');
  const dec = await pedirChips([{ t: 'só eu' }, { t: 'eu e alguém da família' }, { t: 'eu e minha sócia/sócio' }, { t: 'outra pessoa decide' }]);
  D.respostas.push({ id: 'decisor', pergunta: 'quem decide', texto: dec.t, ms_total: dec.ms });

  await lulu('última: tem alguma coisa que você <b>não quer</b> de jeito nenhum na tua marca? uma cor, um desenho, um estilo…');
  await aberta('nunca', 'o que não quer de jeito nenhum', { pular: true, aprofundar: false, colarComo: bilhete('nem pensar!') });

  const pal = D.paleta_escolhida?.cores || paletaFinal(); D.paleta = pal; if (!D.paleta_escolhida && pal.length >= 3) colarTinta(pal, 'a paleta que saiu de você');
  colar(`<span class="adesivo adesivo--lulu"><img src="${LULU}" alt=""></span>`, '', false);
  await lulu('prontinho ✦ deixa eu escrever uma coisinha pra você…');
  await fim();
}

/* ---------- fim ---------- */
async function fim() {
  D.fim = new Date().toISOString(); D.eixos = vetor(); D.certeza = Object.fromEntries(EIXOS.map((e) => [e.id, +certeza(e.id).toFixed(2)]));
  D.palavras = [...new Set(D.palavras.map((p) => String(p).toLowerCase()))];
  const parar = pensando();
  const c = await cerebro('carta', { nome: D.nome, marca: D.marca, setor: D.setor, eixos: D.eixos, resumo: resumo() }, 20000);
  parar();
  const v = D.eixos, g = (x, a, b) => (x < 0 ? a : b);
  const sonho = D.respostas.find((r) => r.id === 'porta_sonho');
  const carta = c || { titulo: `o começo da ${D.marca}`, carta: `${D.nome.split(' ')[0]}, obrigada por me contar tudo isso.${sonho?.leitura?.nota || sonho?.texto ? ` Guardei o teu sonho: “${sonho.leitura?.nota || sonho.texto}”.` : ''} Pelas tuas escolhas, a ${D.marca} quer ser ${g(v.D, 'delicada', 'ousada')}, ${g(v.F, 'tranquila', 'divertida')} e ${g(v.A, 'feita à mão', 'caprichada nos detalhes')}. Agora o Harley pega esse mural e transforma em marca.`,
    tres_palavras: [g(v.D, 'delicada', 'ousada'), g(v.S, 'suave', 'intensa'), g(v.A, 'artesanal', 'limpa')] };
  D.carta = carta;
  $('.carta__tit').textContent = carta.titulo; $('.carta__txt').textContent = carta.carta;
  $('.carta__palavras').innerHTML = (carta.tres_palavras || []).map((p) => `<li>${esc(p)}</li>`).join('');
  $('.final').hidden = false; resp.innerHTML = '';
  setTimeout(() => $('.final').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }), 300);
}
function dossieTexto() {
  const L = [`DOSSIÊ LULU · ${D.codigo}`, `nome: ${D.nome} · marca: ${D.marca} · ramo: ${D.setor}`, ''];
  D.respostas.forEach((r) => { if (r.texto) L.push(`[${r.id}] ${r.texto}${r.aprofundamento?.texto ? `\n  ↳ ${r.aprofundamento.pergunta}: ${r.aprofundamento.texto}` : ''}`); });
  L.push(`momento: ${D.momento || '-'} · ramo: ${D.ramo?.r || '-'}`, `paleta escolhida: ${D.paleta_escolhida ? `${D.paleta_escolhida.nome} ${D.paleta_escolhida.cores.join(' ')}` : 'nenhuma'}`);
  L.push('', `referências: ${(D.refs || []).map((r) => `${r.nome}${r.vibe ? ` (${r.vibe})` : ''}`).join(' · ') || '-'}`, `cores amo: ${(D.cores?.amo || []).join(' ')} · odeia: ${D.cores?.odeio || '-'}`);
  L.push(`fotos: ${D.duelos_foto.map((d) => `${d.eixo}${d.escolha == null ? '∅' : d.escolha > 0 ? '+' : '-'}${(d.ms / 1000).toFixed(1)}s`).join(' ')}`);
  L.push(`letras: ${(D.letras || []).join(', ')} · família ${D.familia_letra || '-'} · escrita ${D.escrita?.forma || '-'}`, `eixos: ${Object.entries(D.eixos || {}).map(([k, v]) => `${k}${v.toFixed(2)}`).join(' ')}`);
  (D.submarcas || []).forEach((sm) => L.push(`submarca ${sm.nome}: vende ${sm.vende || '-'} · relativo à mãe ${JSON.stringify(sm.relativo || {})} · cores ${(sm.cores?.amo || []).join(' ')} odeia ${sm.cores?.odeio || '-'}`));
  if (D.refs_imagens?.length || D.refs_link) L.push(`imagens que ela mandou: ${(D.refs_imagens || []).map((x) => `${x.legenda || x.arquivo} ${x.drive || '(não subiu, pedir no WhatsApp)'}`).join(' | ')}${D.refs_link ? ` · link: ${D.refs_link}` : ''}`);
  if (D.erros?.length) L.push(`erros do cérebro: ${D.erros.map((e) => `${e.acao}: ${e.erro} (${e.s}s)`).join(' | ')}`);
  L.push(`tempos (s): ${D.respostas.filter((r) => r.ms_total).map((r) => `${r.id}=${Math.round(r.ms_total / 1000)}${r.apagou ? `(apagou ${r.apagou})` : ''}`).join(' ')}`);
  return L.join('\n');
}
$('[data-enviar]').onclick = async (e) => {
  const b = e.currentTarget; b.disabled = true; b.textContent = 'enviando…';
  const ok = await cerebro('salvar', D, 20000);
  if (ok) {
    open(`https://wa.me/${WHATS}?text=${encodeURIComponent(`oi Harley! terminei o papo com a Lulu ✦\n\n*${D.marca}* (${D.setor})\ncódigo: ${D.codigo}\no dossiê já foi pro teu e-mail.`)}`, '_blank', 'noopener');
    b.textContent = 'enviado ✦'; b.disabled = false; return;
  }
  $('[data-baixar]').hidden = false;
  const arq = new File([JSON.stringify(D, null, 2)], `${D.codigo}-${(D.marca || 'marca').replace(/\W+/g, '-')}.json`, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [arq] })) { await navigator.share({ files: [arq], text: `dossiê da ${D.marca} pro Harley ✦` }); b.textContent = 'enviado ✦'; b.disabled = false; return; }
  } catch (_) { /* cancelou ou não deu: cai no texto */ }
  open(`https://wa.me/${WHATS}?text=${encodeURIComponent(dossieTexto())}`, '_blank', 'noopener');
  b.textContent = 'mandar de novo'; b.disabled = false;
};
$('[data-baixar]').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 2)], { type: 'application/json' })); a.download = `${D.codigo}-${D.marca.replace(/\W+/g, '-')}.json`; a.click(); };
$('[data-refazer]').onclick = () => location.reload();
$('[data-abre-board]').onclick = () => $('.board').classList.add('aberto');
$('[data-fecha-board]').onclick = () => $('.board').classList.remove('aberto');

conversa();
