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
async function cerebro(acao, dados, ms = 15000) {
  if (!CEREBRO) return null;
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(CEREBRO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ acao, ...dados }), signal: ctl.signal });
    const j = await r.json(); return j && !j.erro ? j : null;
  } catch { return null; } finally { clearTimeout(t); }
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
async function buscarFotos(q, n = 12) {
  if (cacheFotos[q]) return cacheFotos[q];
  let lista = [];
  const j = await cerebro('fotos', { q, n }, 12000);
  if (j?.fotos?.length) lista = j.fotos.map((f) => ({ ...f, fonte: f.fonte || 'Pixabay' }));
  else {
    try { const r = await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=${n}&mature=false`); const o = await r.json();
      lista = (o.results || []).filter((x) => x.thumbnail).map((x) => ({ id: x.id, src: x.thumbnail, mini: x.thumbnail, cor: null, autor: x.creator, link: x.foreign_landing_url, fonte: 'Openverse' })); } catch {}
  }
  cacheFotos[q] = lista; return lista;
}
const usadas = new Set();
async function umaFoto(q) { const l = await buscarFotos(q); const livres = l.filter((f) => !usadas.has(f.id)); const f = livres.length ? sorteio(livres.slice(0, 8)) : null; if (f) usadas.add(f.id); return f; }

/* polos de cada eixo em palavras de busca (em inglês, porque os bancos indexam assim) */
const POLOS = {
  S: ['soft pastel light', 'vibrant colorful saturated'],
  C: ['classic vintage elegant', 'modern contemporary'],
  D: ['delicate floral', 'bold graphic'],
  F: ['calm serene neutral', 'playful fun'],
  A: ['handmade rustic texture', 'clean minimal'],
};

/* ---------- letras (duelos de tipografia) ---------- */
const LETRAS = [
  { n: 'Great Vibes', css: "'Great Vibes'", w: 400, t: { C: -.9, D: -.8, F: 0 } },
  { n: 'Cormorant itálico', css: "'Cormorant Garamond'", w: 500, it: 1, t: { C: -.8, D: -.6, F: -.4 } },
  { n: 'Bodoni itálico', css: "'Bodoni Moda'", w: 500, it: 1, t: { C: -.7, D: -.2, F: -.5 } },
  { n: 'Italiana', css: "'Italiana'", w: 400, t: { C: -.4, D: -.9, F: -.6 } },
  { n: 'Playfair', css: "'Playfair Display'", w: 600, t: { C: -.6, D: .1, F: -.3 } },
  { n: 'Abril Fatface', css: "'Abril Fatface'", w: 400, t: { C: -.5, D: .8, F: .2 } },
  { n: 'Fraunces', css: "'Fraunces'", w: 600, t: { C: -.1, D: .3, F: .3 } },
  { n: 'Josefin Sans light', css: "'Josefin Sans'", w: 300, t: { C: .2, D: -.7, F: -.3 } },
  { n: 'Montserrat', css: "'Montserrat'", w: 700, t: { C: .4, D: .3, F: -.3 } },
  { n: 'Space Grotesk', css: "'Space Grotesk'", w: 500, t: { C: .8, D: .1, F: -.2 } },
  { n: 'Syne', css: "'Syne'", w: 800, t: { C: .9, D: .8, F: .2 } },
  { n: 'Unbounded', css: "'Unbounded'", w: 700, t: { C: 1, D: .9, F: .6 } },
  { n: 'Fredoka', css: "'Fredoka'", w: 600, t: { C: .3, D: .1, F: .9 } },
  { n: 'Baloo', css: "'Baloo 2'", w: 700, t: { C: .1, D: .5, F: .8 } },
  { n: 'Pacifico', css: "'Pacifico'", w: 400, t: { C: -.3, D: .3, F: .9 } },
];
const placar = Object.fromEntries(LETRAS.map((l) => [l.n, 0]));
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
function colarLetra(l) { colar(`<div class="letreiro"><p style="${estiloLetra(l)}">${esc(D.marca)}</p><small>${esc(l.n)}</small></div>`); }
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
function pedirTexto({ ph = 'escreve do teu jeito…', pular = false, curto = false } = {}) {
  return new Promise((ok) => {
    resp.innerHTML = `<div class="campo">${curto ? `<input type="text" placeholder="${ph}" maxlength="60">` : `<textarea rows="1" placeholder="${ph}"></textarea>`}<button class="enviar" type="button" disabled aria-label="Enviar">↑</button></div>${pular ? '<button class="pular" type="button">pular essa</button>' : ''}`;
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
async function aberta(id, pergunta, { pular = false, aprofundar = true, colarComo = null } = {}) {
  const r = await pedirTexto({ pular });
  const item = { id, pergunta, ...r };
  D.respostas.push(item);
  if (!r.texto) { await lulu('tudo bem, segue o baile.'); return item; }
  const parar = pensando();
  const ia = await cerebro('ler', { marca: D.marca, setor: D.setor, pergunta, resposta: r.texto, podeAprofundar: aprofundar, contexto: resumo() });
  parar();
  if (ia) { item.leitura = ia; puxa(ia.eixos, 1, id); (ia.palavras || []).forEach((p) => D.palavras.push(p)); }
  await lulu(esc(ia?.reacao || reacaoLocal(r.texto)));
  if (colarComo) colarComo(r.texto, ia);
  if (ia?.imagem_en) umaFoto(ia.imagem_en).then((f) => f && colarFoto(f, (ia.palavras || [])[0]));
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
async function duelosFoto(total = 8) {
  const base = D.busca_en || 'small business';
  let proximo = prepararDuelo(base);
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

/* ---------- duelos de letra ---------- */
const dL = (l, v) => (l.t.C - (v.C || 0)) ** 2 + (l.t.D - (v.D || 0)) ** 2 + (l.t.F - (v.F || 0)) ** 2;
async function duelosLetra(total = 4) {
  const v = vetor(); let vivas = [...LETRAS].sort((a, b) => dL(a, v) - dL(b, v)).slice(0, 8);
  for (let n = 0; n < total && vivas.length >= 2; n++) {
    const a = vivas[0], b = vivas[vivas.length - 1];
    resp.innerHTML = `<div class="duelo__cont"><span>qual letra combina mais?</span><span>${n + 1}/${total}</span></div><div class="duelo">${[a, b].map((l, i) => `<button type="button" data-l="${i}"><span class="letra"><span style="${estiloLetra(l)}">${esc(D.marca)}</span></span></button>`).join('')}</div>`;
    const t0 = performance.now();
    const i = await new Promise((ok) => { resp.onclick = (e) => { const bt = e.target.closest('[data-l]'); if (bt) { resp.onclick = null; ok(+bt.dataset.l); } }; });
    const ganhou = i ? b : a, perdeu = i ? a : b; placar[ganhou.n] += 1; placar[perdeu.n] -= .5;
    D.duelos_letra.push({ ganhou: ganhou.n, perdeu: perdeu.n, ms: Math.round(performance.now() - t0) });
    puxa(ganhou.t, .5, 'letra');
    vivas = vivas.filter((l) => l !== perdeu).sort((x, y) => dL(x, ganhou.t) - dL(y, ganhou.t));
  }
  resp.innerHTML = '';
  const top = Object.entries(placar).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([n]) => LETRAS.find((l) => l.n === n));
  D.letras = top.map((l) => l.n); top.forEach(colarLetra);
}

/* ---------- roteiro ---------- */
const CONVIDADAS = [
  { t: 'Xuxa', arq: 'Inocente', m: { D: -.6, F: .5, S: -.4, C: -.2 } },
  { t: 'Anitta', arq: 'Rebelde / Amante', m: { D: .8, C: .7, S: .7, F: .5 } },
  { t: 'Fátima Bernardes', arq: 'Cuidadora', m: { D: -.3, F: .1, S: -.2 } },
  { t: 'Gisele Bündchen', arq: 'Governante', m: { C: -.2, A: .7, F: -.6, D: .2 } },
  { t: 'Ivete Sangalo', arq: 'Bobo da corte', m: { F: .9, S: .7, D: .6 } },
  { t: 'Fernanda Montenegro', arq: 'Sábia', m: { C: -.9, F: -.7 } },
  { t: 'Pabllo Vittar', arq: 'Criador', m: { D: .9, S: .9, C: .8, F: .8 } },
];

async function conversa() {
  await lulu('oiii ✦ eu sou a Lulu, a fada madrinha do <b>the delulu labs</b>.', 'isso aqui não é formulário. é um papo, e enquanto você conversa comigo eu vou colando o universo da tua marca naquele scrapbook.', 'não existe resposta certa. responde do jeito que você falaria com uma amiga.');
  await lulu('como você chama?');
  D.nome = (await pedirTexto({ ph: 'teu nome', curto: true })).texto;
  await lulu(`prazer, ${esc(D.nome.split(' ')[0])}! e qual o nome da marca que a gente vai sonhar hoje?`);
  D.marca = (await pedirTexto({ ph: 'nome da marca', curto: true })).texto; nomeScrap();
  colar(`<span class="rotulo">${esc(D.marca)}</span>`, '', false);

  await lulu(`me conta numa frase: o que a ${esc(D.marca)} faz?`);
  const neg = await pedirTexto({ ph: 'ex.: faço bolos de aniversário em casa' });
  D.respostas.push({ id: 'negocio', pergunta: 'o que a marca faz', ...neg });
  const parar = pensando(); const s = await cerebro('setor', { marca: D.marca, texto: neg.texto }); parar();
  if (s) { D.setor = s.setor; D.busca_en = s.busca_en; await lulu(esc(s.reacao)); }
  else { D.setor = neg.texto; D.busca_en = 'small business'; await lulu('entendi! já tô imaginando.'); }
  colarAdesivo(D.setor.slice(0, 32));

  await lulu('agora usa a imaginação comigo:', `eu tô chegando na porta da ${esc(D.marca)} <b>hoje</b>. você abre a porta. o que eu vejo lá dentro?`);
  await aberta('porta_hoje', 'eu chego na porta da marca hoje e você abre: o que eu vejo lá dentro?', { colarComo: (t) => colarBilhete('hoje, lá dentro', t) });

  await lulu('agora pula um ano. eu volto e você abre a porta de novo.', 'o que você <b>quer</b> que eu veja?');
  await aberta('porta_sonho', 'daqui a um ano, o que você quer que eu veja ao abrir a porta?', { colarComo: (t) => colarBilhete('daqui a 1 ano', t) });

  await lulu('e se eu voltar daqui a <b>5 anos</b>? a marca vende o quê?', 'tem alguma coisa que você ainda não faz e quer começar a fazer?');
  await aberta('futuro_5anos', 'daqui a 5 anos a marca vende o quê? tem algo novo que quer começar?');

  await lulu(`agora sincerona: se a ${esc(D.marca)} ficasse perfeita amanhã, o que <b>mudaria</b> no teu trabalho?`, 'tipo cobrar mais, atender outro tipo de gente, parar de explicar o que você faz… o que for verdade.');
  await aberta('funcao_real', 'se a marca ficasse perfeita, o que mudaria no trabalho (a função real do projeto)');

  await lulu('me conta do último trabalho que te deixou <b>orgulhosa</b> de verdade. o que aconteceu?');
  await aberta('orgulho', 'último trabalho que te deixou orgulhosa');

  await lulu('e o contrário: um trabalho que você queria esquecer. o que deu errado?');
  await aberta('esquecer', 'trabalho que você queria esquecer', { pular: true, aprofundar: false });

  await lulu('pensa na última pessoa que fechou com você.', 'ela chegou falando o quê? como ela te achou?');
  await aberta('ultimo_cliente', 'como o último cliente chegou e o que falou', { aprofundar: false });

  await lulu('e quem você <b>mais quer</b> atender? me descreve essa pessoa como se fosse uma amiga: idade, onde mora, o que ela valoriza na hora de fechar.', '“todo mundo” não vale 😅');
  await aberta('publico', 'quem você mais quer atender (idade, onde mora, o que valoriza)');

  await lulu('me fala até 3 marcas (ou @) que fazem o mesmo que você aqui por perto.', 'pode ser quem você admira ou quem você acha que faz feio, tanto faz.');
  await aberta('concorrentes', 'até 3 concorrentes (nomes ou @)', { aprofundar: false });

  await lulu('e fora do teu ramo: alguma marca, loja ou perfil que você olha e pensa “queria que a minha tivesse essa energia”?');
  await aberta('admira', 'marcas fora do ramo que admira', { pular: true, aprofundar: false });

  await lulu('pergunta chata mas importante: na hora de aprovar a marca nova, quem dá a palavra final?', 'só você? tem sócia, marido, filha, mãe dando pitaco?');
  await aberta('decisor', 'quem aprova / quem dá pitaco na decisão', { aprofundar: false });

  await lulu(`se a ${esc(D.marca)} desse uma festa, quem você chamaria pra ser a <b>anfitriã</b>?`);
  const conv = await pedirChips(CONVIDADAS); D.anfitria = { nome: conv.t, arquetipo: conv.arq, ms: conv.ms }; puxa(conv.m, 1.3, 'anfitria');
  colarAdesivo(`anfitriã: ${conv.t}`, '#FF9ED8');

  await lulu('agora as cores. sem pensar muito.');
  D.cores = await pedirCores(); colarTinta(D.cores.amo, 'cores que eu amo');

  await lulu('agora a parte divertida ✦', `vou te mostrar fotos de verdade do mundo da ${esc(D.marca)}. toca na que tem mais a tua cara, no instinto.`, 'se nenhuma servir, tem o “nenhuma das duas”.');
  await duelosFoto(6);

  await lulu(`e agora: qual letra tem mais a cara da ${esc(D.marca)}?`);
  await duelosLetra(4);

  await lulu('última: tem alguma coisa que você <b>nunca</b> quer ver na tua marca?');
  await aberta('nunca', 'o que você nunca quer ver na tua marca', { pular: true, aprofundar: false, colarComo: (t) => colarBilhete('nunca!', t) });

  const pal = paletaFinal(); D.paleta = pal; if (pal.length >= 3) colarTinta(pal, 'a paleta que saiu de você');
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
  const v = D.eixos, g = (x, a, b) => Math.abs(x) < .2 ? `entre ${a} e ${b}` : (x < 0 ? a : b);
  const hoje = D.respostas.find((r) => r.id === 'porta_hoje')?.texto, sonho = D.respostas.find((r) => r.id === 'porta_sonho')?.texto;
  const carta = c || { titulo: `a ${D.marca} que você quer abrir`, carta: `${hoje ? 'Você me mostrou como a porta está hoje' : 'Você me contou como as coisas estão hoje'}${sonho ? ' e o que quer ver quando ela abrir de novo' : ''}. Pelas tuas escolhas, a ${D.marca} quer ser ${g(v.D, 'delicada', 'ousada')}, ${g(v.C, 'clássica', 'moderna')} e ${g(v.F, 'tranquila', 'divertida')}. Agora é com o Harley.`, tres_palavras: [g(v.D, 'delicada', 'ousada'), g(v.S, 'suave', 'intensa'), g(v.A, 'artesanal', 'limpa')] };
  D.carta = carta;
  $('.carta__tit').textContent = carta.titulo; $('.carta__txt').textContent = carta.carta;
  $('.carta__palavras').innerHTML = (carta.tres_palavras || []).map((p) => `<li>${esc(p)}</li>`).join('');
  $('.final').hidden = false; resp.innerHTML = '';
  setTimeout(() => $('.final').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }), 300);
}
function dossieTexto() {
  const L = [`DOSSIÊ LULU · ${D.codigo}`, `nome: ${D.nome} · marca: ${D.marca} · ramo: ${D.setor}`, ''];
  D.respostas.forEach((r) => { if (r.texto) L.push(`[${r.id}] ${r.texto}${r.aprofundamento?.texto ? `\n  ↳ ${r.aprofundamento.pergunta}: ${r.aprofundamento.texto}` : ''}`); });
  L.push('', `anfitriã: ${D.anfitria?.nome || '-'}`, `cores amo: ${(D.cores?.amo || []).join(' ')} · odeia: ${D.cores?.odeio || '-'}`);
  L.push(`fotos: ${D.duelos_foto.map((d) => `${d.eixo}${d.escolha == null ? '∅' : d.escolha > 0 ? '+' : '-'}${(d.ms / 1000).toFixed(1)}s`).join(' ')}`);
  L.push(`letras: ${(D.letras || []).join(', ')}`, `eixos: ${Object.entries(D.eixos || {}).map(([k, v]) => `${k}${v.toFixed(2)}`).join(' ')}`);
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
