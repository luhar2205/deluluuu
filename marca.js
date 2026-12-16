/* diagnóstico de marca · the delulu labs
   Um papo com a Lulu. Cada resposta mexe em 5 eixos de personalidade e o moodboard se monta sozinho.
   Técnicas: incidente crítico (Flanagan), perguntas sobre comportamento real (The Mom Test),
   escada de porquês (laddering, Reynolds & Gutman), projeção/metáfora (ZMET, Zaltman),
   escolha forçada adaptativa entre pares com tempo de resposta, e diferencial semântico (Osgood) no resultado. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WHATS = '5527988847354';
const HOOK = 'https://script.google.com/macros/s/AKfycbzH0N_tvcoMRwYztuGSxMqX5pz9BU-7Vm1NR4aXWT81wj5vnUIynvgV9lQnXgmo0LWYrA/exec';
const GUARDA = 'delulu-marca-v1';

/* ---------- os 5 eixos (diferencial semântico) ---------- */
const EIXOS = [
  { id: 'S', a: 'suave', b: 'intensa', sobre: 'cor' },
  { id: 'C', a: 'clássica', b: 'moderna', sobre: 'época' },
  { id: 'D', a: 'delicada', b: 'ousada', sobre: 'forma' },
  { id: 'F', a: 'sóbria', b: 'divertida', sobre: 'humor' },
  { id: 'A', a: 'artesanal', b: 'limpa', sobre: 'acabamento' },
];
const obs = Object.fromEntries(EIXOS.map((e) => [e.id, []])); // [{v, w, fonte}]
function nota(id) { const o = obs[id]; if (!o.length) return 0; const sw = o.reduce((s, x) => s + x.w, 0); return clamp(o.reduce((s, x) => s + x.v * x.w, 0) / sw, -1, 1); }
function certeza(id) { return obs[id].reduce((s, x) => s + x.w, 0); }
function puxa(mapa, w, fonte) { for (const [k, v] of Object.entries(mapa)) if (obs[k]) obs[k].push({ v, w, fonte }); }
const vetor = () => Object.fromEntries(EIXOS.map((e) => [e.id, nota(e.id)]));

/* ---------- estado ---------- */
const R = { respostas: {}, duelos: [], amadas: [], odiada: null, fotosTuas: [], refs: [], inicio: Date.now(), codigo: 'DM-' + Date.now().toString(36).slice(-5).toUpperCase() };
let marcaNome = 'tua marca';

/* ---------- paleta de escolha (32 cores) ---------- */
const CORES = ['#F7C5D9', '#FF9ED8', '#E8265E', '#B0103A', '#FFD3B5', '#FF8A3D', '#D9481C', '#7A2E12',
  '#FFF1A8', '#FFE45C', '#E8B10E', '#A07A1F', '#D7F5C8', '#7ED957', '#00A86B', '#14503A',
  '#CDEFF5', '#6FD3E8', '#2558FF', '#0B2A6B', '#E2D8FF', '#C8B8FF', '#7B4FE0', '#3D1A78',
  '#F4EFE6', '#E7DCC8', '#C9A66B', '#8C7B6B', '#FFFFFF', '#BDBDBD', '#4A4A4F', '#0F0F10'];
const hex2hsl = (h) => { let r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0; const L = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; S = L > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; } return [H, S * 100, L * 100]; };
const hsl2hex = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };

/* ---------- motor visual: vetor → paleta, letra, padrão ---------- */
const FONTES = [
  { n: 'Great Vibes', css: "'Great Vibes', cursive", w: 400, C: -.9, D: -.8, F: 0 },
  { n: 'Cormorant Garamond itálico', css: "'Cormorant Garamond', serif", w: 500, it: 1, C: -.8, D: -.5, F: -.5 },
  { n: 'Italiana', css: "'Italiana', serif", w: 400, C: -.4, D: -.9, F: -.6 },
  { n: 'Playfair Display', css: "'Playfair Display', serif", w: 600, C: -.6, D: .1, F: -.3 },
  { n: 'DM Serif Display', css: "'DM Serif Display', serif", w: 400, C: -.2, D: .5, F: .1 },
  { n: 'Montserrat light', css: "'Montserrat', sans-serif", w: 300, C: .5, D: -.5, F: -.5 },
  { n: 'Montserrat', css: "'Montserrat', sans-serif", w: 600, C: .4, D: .2, F: -.3 },
  { n: 'Syne', css: "'Syne', sans-serif", w: 700, C: .9, D: .6, F: .1 },
  { n: 'Unbounded', css: "'Unbounded', sans-serif", w: 700, C: 1, D: .9, F: .6 },
  { n: 'Bricolage Grotesque', css: "'Bricolage Grotesque', sans-serif", w: 800, C: .7, D: .8, F: .4 },
  { n: 'Fredoka', css: "'Fredoka', sans-serif", w: 600, C: .3, D: .1, F: .9 },
  { n: 'Baloo 2', css: "'Baloo 2', sans-serif", w: 700, C: .1, D: .5, F: .8 },
  { n: 'Pacifico', css: "'Pacifico', cursive", w: 400, C: -.3, D: .3, F: .9 },
];
function fonteDe(v) { let m = null, md = 9; for (const f of FONTES) { const d = (f.C - v.C) ** 2 + (f.D - v.D) ** 2 + (f.F - v.F) ** 2 * .8; if (d < md) { md = d; m = f; } } return m; }

function matizes() { // ancora nas cores que a pessoa ama (ignora neutros)
  const hs = R.amadas.map(hex2hsl).filter((x) => x[1] > 18 && x[2] > 8 && x[2] < 95).map((x) => x[0]);
  return hs.length ? hs : [330, 45, 200];
}
function paletaDe(v) {
  const hs = matizes(); const t = (v.S + 1) / 2; // 0 suave … 1 intensa
  const sat = 46 + t * 44, luzClara = 87 - t * 28, luzMeio = 66 - t * 18;
  const fundo = v.C < 0 ? hsl2hex(38, 35 - t * 10, 95 - t * 3) : hsl2hex(hs[0], 8, 97);
  const escuro = v.C < 0 ? hsl2hex(hs[0], 30, 18) : hsl2hex(hs[0], 12, 9);
  const c1 = hsl2hex(hs[0], sat, luzMeio), c2 = hsl2hex(hs[1 % hs.length] + (hs.length < 2 ? 28 : 0), sat * .9, luzClara), c3 = hsl2hex(hs[2 % hs.length] + (hs.length < 3 ? -40 : 0), sat, (luzMeio + luzClara) / 2);
  return { fundo, c1, c2, c3, escuro, lista: [fundo, c2, c3, c1, escuro] };
}

let uid = 0;
function padrao(v, p) { // SVG de fundo: forma (D), humor (F), acabamento (A), época (C)
  const id = 'g' + (++uid); const grao = v.A < -.15 ? `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${(.08 + -v.A * .14).toFixed(2)} 0"/></filter><rect width="400" height="300" filter="url(#${id})"/>` : '';
  const tremor = v.A < -.3 ? 2.5 : 0; const r = (n) => (Math.random() - .5) * n;
  let f = '';
  if (v.D < 0 && v.F < 0) { // delicado e sóbrio: arcos finos e linhas
    for (let i = 0; i < 5; i++) f += `<path d="M${-20 + i * 22} 300 Q ${200 + r(tremor * 6)} ${40 + i * 18} ${420 - i * 22} 300" fill="none" stroke="${p.c1}" stroke-width="${1.2 + i * .2}" opacity=".55"/>`;
    f += `<circle cx="${v.C < 0 ? 200 : 330}" cy="70" r="34" fill="${p.c2}" opacity=".8"/>`;
  } else if (v.D < 0) { // delicado e divertido: pontinhos e festonê
    for (let i = 0; i < 46; i++) f += `<circle cx="${Math.random() * 400}" cy="${Math.random() * 300}" r="${2 + Math.random() * 5}" fill="${[p.c1, p.c2, p.c3][i % 3]}" opacity=".85"/>`;
    let s = 'M0 0'; for (let x = 0; x <= 400; x += 40) s += ` Q ${x + 20} 34 ${x + 40} 0`; f += `<path d="${s} Z" fill="${p.c2}"/>`;
  } else if (v.F < 0) { // ousado e sóbrio: blocos geométricos grandes
    f += `<rect x="${v.C > 0 ? 250 : 0}" y="0" width="150" height="300" fill="${p.c1}"/><rect x="${v.C > 0 ? 0 : 260}" y="${210 + r(tremor * 4)}" width="140" height="90" fill="${p.escuro}" opacity=".9"/><circle cx="${v.C > 0 ? 70 : 340}" cy="60" r="44" fill="none" stroke="${p.escuro}" stroke-width="9"/>`;
  } else { // ousado e divertido: ondas e bolhas grandes
    for (let i = 0; i < 4; i++) { let s = `M0 ${60 + i * 70}`; for (let x = 0; x <= 400; x += 50) s += ` Q ${x + 25} ${30 + i * 70 + r(tremor * 6)} ${x + 50} ${60 + i * 70}`; f += `<path d="${s}" fill="none" stroke="${[p.c1, p.c3, p.c2, p.c1][i]}" stroke-width="16" stroke-linecap="round"/>`; }
    f += `<circle cx="330" cy="70" r="46" fill="${p.c3}"/><circle cx="60" cy="250" r="30" fill="${p.c1}"/>`;
  }
  return `<svg class="pad" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${p.fundo}"/>${f}${grao}</svg>`;
}
function tile(v, nome = marcaNome) {
  const p = paletaDe(v), f = fonteDe(v); const corTxt = v.D > .2 && v.F < 0 ? p.escuro : (v.S > .3 ? p.escuro : p.escuro);
  return `<div class="tile">${padrao(v, p)}<span class="tile__nome" style="font-family:${f.css};font-weight:${f.w};${f.it ? 'font-style:italic;' : ''}color:${corTxt}">${esc(nome)}</span><span class="tile__cores">${p.lista.slice(1, 4).map((c) => `<i style="background:${c}"></i>`).join('')}</span></div>`;
}

/* ---------- board ao vivo ---------- */
let contBoard = 0;
function atualizarBoard({ fotos = false } = {}) {
  const v = vetor(), p = paletaDe(v), f = fonteDe(v);
  $('.board__nome').textContent = marcaNome;
  $('.bd--heroi').innerHTML = tile(v);
  $('.paleta').innerHTML = p.lista.map((c) => `<li><i style="background:${c}"></i>${c.toUpperCase()}</li>`).join('');
  const aa = $('.tipo__aa'); aa.style.fontFamily = f.css; aa.style.fontWeight = f.w; aa.style.fontStyle = f.it ? 'italic' : 'normal'; $('.tipo__nome').textContent = f.n;
  $('.eixos').innerHTML = EIXOS.map((e) => `<li><span>${e.a}</span><span class="trilho"><b class="${certeza(e.id) < 1.2 ? 'incerto' : ''}" style="left:${((nota(e.id) + 1) / 2 * 100).toFixed(1)}%"></b></span><span>${e.b}</span></li>`).join('');
  const pal = palavras(); if (pal.length) { $('.bd--palavras').hidden = false; $('.palavras').innerHTML = pal.map((w) => `<span>${esc(w)}</span>`).join(''); }
  if (R.fotosTuas.length) { $('.bd--tuas').hidden = false; $('.tuas').innerHTML = R.fotosTuas.map((u) => `<img src="${u}" alt="">`).join(''); }
  if (fotos) buscarFotos();
  contBoard++; const b = $('[data-abre-board]'); b.hidden = false; $('b', b).textContent = contBoard;
  guardar();
}

/* fotos de referência: Openverse (imagens com licença aberta, sem chave) */
let ultimaBusca = '';
function consulta() {
  const v = vetor(); const seg = R.segmento || 'party';
  const adj = [v.S < -.2 ? 'pastel' : v.S > .25 ? 'colorful' : '', v.C < -.2 ? 'vintage' : v.C > .25 ? 'modern' : '', v.D < -.2 ? 'delicate' : v.D > .25 ? 'bold' : '', v.A < -.2 ? 'handmade' : v.A > .3 ? 'minimal' : ''].filter(Boolean);
  return [R.lugarEn, ...adj.slice(0, 2), seg].filter(Boolean).join(' ');
}
async function buscarFotos() {
  const q = consulta(); if (q === ultimaBusca) return; ultimaBusca = q;
  try {
    const r = await fetch(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=16&mature=false`); if (!r.ok) throw 0;
    const j = await r.json(); const res = (j.results || []).filter((x) => x.thumbnail).slice(0, 8);
    if (!res.length) return;
    R.refs = res.map((x) => ({ src: x.thumbnail, titulo: x.title, autor: x.creator, licenca: `${(x.license || '').toUpperCase()} ${x.license_version || ''}`.trim(), link: x.foreign_landing_url, busca: q }));
    $('.fotos').innerHTML = R.refs.map((x, i) => `<figure style="animation-delay:${i * 60}ms"><img src="${esc(x.src)}" alt="${esc(x.titulo || '')}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></figure>`).join('');
  } catch { /* sem internet ou limite da API: o board segue sem fotos */ }
}

/* palavras fortes das respostas */
const PARA = new Set('aquela aquele aquilo assim antes depois porque porquê quando quanto qualquer muito muita muitos muitas pouco coisa coisas sempre nunca tinha tinham estava estavam fazer feito feita minha minhas meus nossa nosso eles elas ela ele você vocês dela dele sobre ainda então também mesmo mesma outra outro outras outros todas todos tudo nada cada para pelo pela pelos pelas como mais menos bem isso esse essa esses essas este esta estes estas aqui ali onde quem qual quais seria sido sendo foram tava tava gente cliente clientes festa festas post posts achei acho queria quero gosto gostei'.split(' '));
function palavras() {
  const txt = ['q1', 'q1p', 'q2', 'q3', 'q4a', 'q4b', 'q5txt', 'nunca'].map((k) => R.respostas[k] || '').join(' ').toLowerCase();
  const cont = {}; for (const w of txt.match(/[a-zà-ú]{5,}/g) || []) if (!PARA.has(w)) cont[w] = (cont[w] || 0) + 1;
  return Object.entries(cont).sort((a, b) => b[1] - a[1]).slice(0, 10).map((x) => x[0]);
}

/* ---------- conversa ---------- */
const fio = $('.papo__fio'), resp = $('.papo__resp');
const LULU = 'media/logo/fada-rosa.webp';
async function lulu(...msgs) {
  for (const [i, m] of msgs.entries()) {
    const li = document.createElement('li'); li.className = 'msg msg--lulu';
    li.innerHTML = `<span class="av ${i < msgs.length - 1 ? 'some' : ''}"><img src="${LULU}" alt=""></span><p class="digitando"><i></i><i></i><i></i></p>`;
    fio.append(li); rolar();
    await espera(RM ? 50 : clamp(m.length * 18, 450, 1300));
    const p = $('p', li); p.className = ''; p.innerHTML = m; rolar();
    if (i < msgs.length - 1) await espera(RM ? 50 : 250);
  }
}
function eu(txt, extra = '') { const li = document.createElement('li'); li.className = 'msg msg--eu'; li.innerHTML = `<p>${esc(txt)}</p>${extra}`; fio.append(li); rolar(); }
function rolar() { requestAnimationFrame(() => scrollTo({ top: document.body.scrollHeight, behavior: RM ? 'auto' : 'smooth' })); }

function pedirTexto({ ph = 'escreve do teu jeito…', pular = false, curto = false } = {}) {
  return new Promise((ok) => {
    resp.innerHTML = `<div class="campo">${curto ? `<input type="text" placeholder="${ph}" maxlength="60">` : `<textarea rows="1" placeholder="${ph}"></textarea>`}<button class="enviar" type="button" disabled aria-label="Enviar">↑</button></div>${pular ? '<button class="pular" type="button">pular essa</button>' : ''}`;
    const t = $('textarea, input', resp), b = $('.enviar', resp);
    const ajusta = () => { if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } b.disabled = !t.value.trim(); };
    t.addEventListener('input', ajusta); t.focus({ preventScroll: true });
    const vai = () => { const v = t.value.trim(); if (!v) return; resp.innerHTML = ''; eu(v); ok(v); };
    b.onclick = vai; t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); vai(); } });
    if (pular) $('.pular', resp).onclick = () => { resp.innerHTML = ''; eu('(pulei)'); ok(''); };
  });
}
function pedirChips(ops, { multi = false, max = 99 } = {}) {
  return new Promise((ok) => {
    resp.innerHTML = `<div class="chips">${ops.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(o.t)}</button>`).join('')}</div>${multi ? '<button class="ok" type="button" disabled>pronto</button>' : ''}`;
    const sel = new Set();
    resp.addEventListener('click', function h(e) {
      const c = e.target.closest('[data-i]');
      if (c) { const i = +c.dataset.i; if (!multi) { resp.removeEventListener('click', h); resp.innerHTML = ''; eu(ops[i].t); ok(ops[i]); return; }
        if (sel.has(i)) sel.delete(i); else if (sel.size < max) sel.add(i); c.setAttribute('aria-pressed', sel.has(i)); $('.ok', resp).disabled = !sel.size; }
      if (e.target.closest('.ok')) { resp.removeEventListener('click', h); const out = [...sel].map((i) => ops[i]); resp.innerHTML = ''; eu(out.map((o) => o.t).join(' · ')); ok(out); }
    });
  });
}
function pedirCores() {
  return new Promise((ok) => {
    let fase = 'amo'; const amo = [];
    const desenha = () => {
      resp.innerHTML = `<p class="cores__leg">${fase === 'amo' ? `toca em 3 cores que você <b>ama</b> (${amo.length}/3)` : 'agora 1 cor que você <b>não suporta</b>'}</p><div class="cores">${CORES.map((c) => `<button type="button" data-c="${c}" style="background:${c}" ${amo.includes(c) ? `data-marca="${amo.indexOf(c) + 1}"` : ''} aria-label="${c}"></button>`).join('')}</div>`;
    };
    desenha();
    resp.onclick = (e) => {
      const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c;
      if (fase === 'amo') { if (amo.includes(c)) amo.splice(amo.indexOf(c), 1); else if (amo.length < 3) amo.push(c); desenha(); if (amo.length === 3) { fase = 'odeio'; setTimeout(desenha, 250); } return; }
      if (amo.includes(c)) return; resp.onclick = null; resp.innerHTML = '';
      eu('amo essas três, e essa não', `<div class="mini">${amo.map((x) => `<i style="background:${x}"></i>`).join('')}<i style="background:${c};outline:2px solid #E8265E;outline-offset:2px"></i></div>`);
      ok({ amo, odeio: c });
    };
  });
}
function pedirFotos() {
  return new Promise((ok) => {
    resp.innerHTML = `<label class="up"><input type="file" accept="image/*" multiple><b>escolher até 3 fotos</b><small>elas ficam só no teu celular até você enviar</small></label><button class="pular" type="button">agora não</button>`;
    $('.pular', resp).onclick = () => { resp.innerHTML = ''; eu('(depois eu mando)'); ok([]); };
    $('input', resp).onchange = async (e) => {
      const fs = [...e.target.files].slice(0, 3); const urls = [];
      for (const f of fs) urls.push(await reduzir(f));
      resp.innerHTML = ''; eu(`${urls.length} foto${urls.length > 1 ? 's' : ''}`, `<div class="mini">${urls.map((u) => `<img src="${u}" alt="">`).join('')}</div>`); ok(urls);
    };
  });
}
function reduzir(f) { // reduz pra 600px e devolve dataURL (cabe no PDF e no navegador)
  return new Promise((ok) => { const img = new Image(); img.onload = () => { const s = Math.min(1, 600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); ok(c.toDataURL('image/jpeg', .82)); }; img.src = URL.createObjectURL(f); });
}
function coresDaFoto(url) { // média por blocos: pega as 3 cores dominantes de uma foto enviada
  return new Promise((ok) => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 24; c.height = 24; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 24, 24); const d = x.getImageData(0, 0, 24, 24).data; const bal = {};
    for (let i = 0; i < d.length; i += 4) { const k = [d[i], d[i + 1], d[i + 2]].map((v) => Math.round(v / 51) * 51); const key = k.join(','); bal[key] = (bal[key] || 0) + 1; }
    ok(Object.entries(bal).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => '#' + k.split(',').map((v) => (+v).toString(16).padStart(2, '0')).join(''))); }; img.src = url; });
}

/* ---------- duelos A/B adaptativos ---------- */
async function duelos(total = 10) {
  for (let n = 0; n < total; n++) {
    if (n === 4) { resp.innerHTML = ''; await lulu('tô vendo um padrão aqui… 👀'); }
    if (n === 8) { resp.innerHTML = ''; await lulu('quase lá. só mais um pouquinho.'); }
    // escolhe o eixo de que a gente menos tem certeza
    const alvo = [...EIXOS].sort((a, b) => certeza(a.id) - certeza(b.id) || Math.random() - .5)[0].id;
    const base = vetor(); const ruido = () => (Math.random() - .5) * .3;
    const mk = (s) => Object.fromEntries(EIXOS.map((e) => [e.id, e.id === alvo ? s * (.65 + Math.random() * .25) : clamp(base[e.id] + ruido(), -1, 1)]));
    const lados = Math.random() < .5 ? [mk(-1), mk(1)] : [mk(1), mk(-1)];
    resp.innerHTML = `<div class="duelo__cont"><span>qual tem mais a tua cara?</span><span>${n + 1}/${total}</span></div><div class="duelo__barra"><i style="width:${(n / total * 100).toFixed(0)}%"></i></div><div class="duelo">${lados.map((v, i) => `<button type="button" data-l="${i}" aria-label="opção ${i ? 'B' : 'A'}">${tile(v)}</button>`).join('')}</div>`;
    const t0 = performance.now();
    const i = await new Promise((ok) => { resp.onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) { resp.onclick = null; ok(+b.dataset.l); } }; });
    const rt = performance.now() - t0; const peso = clamp(1.5 - rt / 5000, .55, 1.5); // escolha rápida = preferência mais forte
    const esc_ = lados[i], outra = lados[1 - i];
    for (const e of EIXOS) { const dif = esc_[e.id] - outra[e.id]; if (Math.abs(dif) > .3) obs[e.id].push({ v: clamp(esc_[e.id], -1, 1), w: peso, fonte: 'duelo' }); }
    R.duelos.push({ eixo: alvo, escolha: +esc_[alvo].toFixed(2), tempo_ms: Math.round(rt) });
    atualizarBoard({ fotos: n === total - 1 });
  }
  resp.innerHTML = '';
}

/* ---------- roteiro da conversa ---------- */
const SEGMENTOS = [
  { t: 'festa infantil', en: 'kids party decoration' }, { t: 'casamento', en: 'wedding decoration' },
  { t: '15 anos', en: 'sweet fifteen party decoration' }, { t: 'cerimonial', en: 'wedding ceremony' },
  { t: 'restaurante ou café', en: 'cafe interior' }, { t: 'loja ou produto', en: 'boutique store' },
  { t: 'beleza e estética', en: 'beauty salon interior' }, { t: 'serviço / consultoria', en: 'studio workspace' },
];
const LUGARES = [
  { t: 'casa de vó', en: 'grandmother house cozy', m: { C: -.7, A: -.6, F: -.1, S: -.3 } },
  { t: 'ateliê de costura', en: 'craft atelier', m: { A: -.8, C: -.3, D: -.4 } },
  { t: 'festa na piscina', en: 'pool party', m: { F: .8, S: .6, C: .4, D: .3 } },
  { t: 'salão de baile', en: 'ballroom chandelier', m: { C: -.8, D: -.2, F: -.5, A: .3 } },
  { t: 'jardim florido', en: 'flower garden', m: { D: -.7, S: -.1, A: -.3 } },
  { t: 'galeria de arte', en: 'art gallery minimal', m: { C: .7, A: .8, F: -.5, D: .3 } },
  { t: 'parque de diversões', en: 'amusement park colorful', m: { F: .9, S: .8, D: .6 } },
  { t: 'café charmoso', en: 'charming cafe', m: { A: -.3, C: -.2, D: -.4, F: .1 } },
  { t: 'loja de doces', en: 'candy shop pastel', m: { F: .7, S: -.2, D: -.3 } },
  { t: 'hotel chique', en: 'luxury hotel lobby', m: { C: -.4, A: .7, F: -.7, D: .2 } },
];
const CONVIDADAS = [
  { t: 'Xuxa', arq: 'Inocente', txt: 'pureza, nostalgia e afeto: o lugar seguro', m: { D: -.6, F: .5, S: -.4, C: -.2 } },
  { t: 'Anitta', arq: 'Rebelde / Amante', txt: 'ousadia, desejo e atitude', m: { D: .8, C: .7, S: .7, F: .5 } },
  { t: 'Fátima Bernardes', arq: 'Cuidadora', txt: 'acolhimento, proximidade e confiança', m: { D: -.3, F: .1, C: .1, S: -.2 } },
  { t: 'Gisele Bündchen', arq: 'Governante', txt: 'sofisticação, controle e excelência', m: { C: -.2, A: .7, F: -.6, D: .2, S: -.3 } },
  { t: 'Ivete Sangalo', arq: 'Bobo da corte', txt: 'alegria, energia e festa', m: { F: .9, S: .7, D: .6 } },
  { t: 'Fernanda Montenegro', arq: 'Sábia', txt: 'tradição, profundidade e respeito', m: { C: -.9, F: -.7, A: -.1 } },
];
const USOS = ['avatar do Instagram', 'painel de festa', 'adesivo de lembrancinha', 'tag / etiqueta', 'uniforme', 'orçamento em PDF', 'fachada', 'embalagem', 'cartão de visita', 'convite'];

async function conversa() {
  await lulu('oiii ✦ eu sou a Lulu, do <b>the delulu labs</b>.', 'isso aqui não é formulário, é um papo. enquanto você me conta as coisas, o universo da tua marca vai se montando ali do lado.', 'não tem resposta certa. responde do jeito que você falaria com uma amiga.');
  await lulu('pra começar: como você chama?');
  R.respostas.nome = await pedirTexto({ ph: 'teu nome', curto: true });
  await lulu(`prazer, ${esc(R.respostas.nome.split(' ')[0])}! e qual é o nome da marca que a gente vai sonhar hoje?`);
  marcaNome = await pedirTexto({ ph: 'nome da marca', curto: true }); R.respostas.marca = marcaNome;
  atualizarBoard();
  await lulu(`${esc(marcaNome)}… amei. e ela trabalha com o quê?`);
  const seg = await pedirChips(SEGMENTOS); R.respostas.segmento = seg.t; R.segmento = seg.en;

  // incidente crítico (positivo) + escada de porquês
  await lulu('agora me conta uma história.', 'pensa no último trabalho que você terminou e ficou <b>feliz da vida</b>. o que tinha nele?');
  R.respostas.q1 = await pedirTexto();
  await lulu('que lindo. e por que isso importa tanto pra você?');
  R.respostas.q1p = await pedirTexto({ pular: true });
  await lulu('e o contrário: teve algum que você quis sumir no meio? o que aconteceu?');
  R.respostas.q2 = await pedirTexto({ pular: true });

  // comportamento real do cliente (Mom Test)
  await lulu('pensa na última pessoa que fechou com você.', 'ela chegou falando o quê? como ela te achou?');
  R.respostas.q3 = await pedirTexto();

  // diagnóstico de feed sem planilha
  await lulu('agora o Instagram. qual foi um post que você ficou com <b>vergonha</b> depois?');
  R.respostas.q4a = await pedirTexto({ pular: true });
  await lulu('e um que você postou com <b>orgulho</b>?');
  R.respostas.q4b = await pedirTexto({ pular: true });

  // metáfora de lugar (ZMET)
  await lulu('pergunta besta, mas confia:', `se a ${esc(marcaNome)} fosse um <b>lugar</b>, que lugar você queria que ela fosse?`);
  const lugar = await pedirChips(LUGARES); R.respostas.lugar = lugar.t; R.lugarEn = lugar.en; puxa(lugar.m, 1.2, 'lugar');
  atualizarBoard({ fotos: true });
  await lulu('e hoje, sendo sincera, ela parece que lugar? escreve com tuas palavras.');
  R.respostas.q5txt = await pedirTexto({ pular: true });

  // projeção de personalidade (arquétipo)
  await lulu(`se a ${esc(marcaNome)} desse uma festa, quem você chamaria pra ser a <b>anfitriã</b>?`);
  const conv = await pedirChips(CONVIDADAS); R.respostas.convidada = conv.t; R.arquetipo = conv; puxa(conv.m, 1.3, 'convidada');
  $('.bd--arq').hidden = false; $('.arq').innerHTML = `${esc(conv.t)}<small>${esc(conv.txt)}</small>`;
  atualizarBoard();

  // cores
  await lulu('agora as cores. sem pensar muito, tá?');
  const cores = await pedirCores(); R.amadas = cores.amo; R.odiada = cores.odeio;
  const sats = cores.amo.map((c) => hex2hsl(c)).map(([, s, l]) => (s / 100) * (1 - Math.abs(l - 50) / 50));
  puxa({ S: clamp(sats.reduce((a, b) => a + b, 0) / sats.length * 2.2 - 1, -1, 1) }, 1, 'cores');
  atualizarBoard();

  // duelos adaptativos
  await lulu('agora a parte divertida ✦', `vou te mostrar a ${esc(marcaNome)} vestida de jeitos diferentes. é só tocar na que tem mais a tua cara. vai rápido, vai no instinto.`);
  await duelos(10);

  // fotos do celular (ZMET)
  await lulu('quase acabando.', 'me manda até 3 fotos do teu celular que <b>não são de trabalho</b>, mas que têm muito a ver com você. pode ser um lugar, um objeto, um look… qualquer coisa.');
  const fotos = await pedirFotos(); R.fotosTuas = fotos;
  if (fotos.length) { const extra = []; for (const u of fotos) extra.push(...(await coresDaFoto(u))); R.coresFotos = extra; atualizarBoard(); await lulu('olha que lindo, já entrou no teu universo.'); }

  // aplicações
  await lulu('onde essa marca vai aparecer? pode marcar várias.');
  const usos = await pedirChips(USOS.map((t) => ({ t })), { multi: true }); R.respostas.usos = usos.map((u) => u.t);

  await lulu('última: tem alguma coisa que você <b>nunca</b> quer ver na tua marca?');
  R.respostas.nunca = await pedirTexto({ pular: true });

  await lulu('prontinho ✦', `esse é o universo da ${esc(marcaNome)}. o Harley vai usar tudo isso pra criar as propostas.`);
  atualizarBoard({ fotos: true }); fim();
}

/* ---------- fim: resumo, PDF, envio ---------- */
function sintese(v) {
  const g = (x, a, b) => Math.abs(x) < .18 ? `entre ${a} e ${b}` : (Math.abs(x) > .6 ? 'bem ' : '') + (x < 0 ? a : b);
  return `Uma marca ${g(v.D, 'delicada', 'ousada')}, ${g(v.C, 'clássica', 'moderna')} e ${g(v.F, 'sóbria', 'divertida')}, com cores ${g(v.S, 'suaves', 'intensas')} e acabamento ${g(v.A, 'artesanal', 'limpo')}.`;
}
function fim() {
  resp.innerHTML = ''; $('.final').hidden = false; $('.final__marca').textContent = marcaNome;
  setTimeout(() => $('.final').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }), 400);
  guardar(true);
  const v = vetor(); const dados = { tipo: 'diagnostico_marca', codigo: R.codigo, quando: new Date().toISOString(), marca: marcaNome, ...R.respostas, eixos: v, sintese: sintese(v), arquetipo: R.arquetipo?.arq, amadas: R.amadas, odiada: R.odiada, duelos: R.duelos, fonte: fonteDe(v).n, paleta: paletaDe(v).lista };
  try { fetch(HOOK, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(dados) }).catch(() => {}); } catch {}
}
$('[data-enviar]').onclick = () => {
  const v = vetor(); const t = `oi Harley! terminei o diagnóstico de marca ✦\n\n*${marcaNome}* (${R.respostas.segmento})\ncódigo: ${R.codigo}\n\n${sintese(v)}\nanfitriã: ${R.respostas.convidada} (${R.arquetipo?.arq})\nlugar: ${R.respostas.lugar}\npaleta: ${paletaDe(v).lista.join(' ')}\nletra: ${fonteDe(v).n}\n\nvou te mandar o PDF aqui também.`;
  open(`https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
};
$('[data-pdf]').onclick = () => { montarRelatorio(); setTimeout(() => print(), 600); };
$('[data-refazer]').onclick = () => { try { localStorage.removeItem(GUARDA); } catch {} location.reload(); };

function montarRelatorio() {
  const v = vetor(), p = paletaDe(v), f = fonteDe(v), data = new Date().toLocaleDateString('pt-BR');
  const rod = (n) => `<div class="pg__rod"><span>the delulu labs · diagnóstico de marca</span><span>${esc(R.codigo)} · ${n}/5</span></div>`;
  const eixos = EIXOS.map((e) => `<div><span>${e.a}</span><span class="t"><b style="left:${((nota(e.id) + 1) / 2 * 100).toFixed(0)}%"></b></span><span>${e.b}</span></div>`).join('');
  const varias = [vetor(), { ...v, S: -v.S * .6 }, { ...v, C: -v.C * .6 }, { ...v, D: -v.D * .6 }];
  const fala = (titulo, k, tec, ler) => R.respostas[k] ? `<div class="r-fala"><b>${titulo}</b><q>${esc(R.respostas[k])}</q><em>${tec} · ${ler}</em></div>` : '';
  const duelosTab = R.duelos.map((d, i) => { const e = EIXOS.find((x) => x.id === d.eixo); return `<tr><td>${i + 1}</td><td>${e.a} × ${e.b}</td><td>${d.escolha < 0 ? e.a : e.b}</td><td>${(d.tempo_ms / 1000).toFixed(1)} s</td></tr>`; }).join('');
  $('.rel').innerHTML = `
  <section class="pg capa"><div><span class="etq">the delulu labs · diagnóstico de marca · ${data}</span><h1 style="margin-top:8mm">${esc(marcaNome)}</h1><p style="margin-top:3mm;font-size:12pt">${esc(R.respostas.segmento || '')} · respondido por ${esc(R.respostas.nome || '')}</p></div>
    <div class="capa__tile">${tile(v)}</div>
    <div class="r-grade" style="font-size:9pt"><div><span class="etq">código</span><p>${esc(R.codigo)}</p></div><div><span class="etq">tempo de conversa</span><p>${Math.round((Date.now() - R.inicio) / 60000)} min</p></div></div>${rod(1)}</section>

  <section class="pg"><span class="etq">01 · leitura</span><h2>quem é a ${esc(marcaNome)}</h2><p class="r-sintese">${sintese(v)}</p>
    <div class="r-grade"><div class="r-caixa"><span class="etq">personalidade · diferencial semântico</span><div class="r-eixos" style="margin-top:3mm">${eixos}</div><p class="r-nota">Bolinha = média ponderada de todas as respostas (duelos pesam mais quando a escolha é rápida).</p></div>
    <div class="r-caixa"><span class="etq">anfitriã da festa · arquétipo</span><h3 style="margin-top:2mm">${esc(R.respostas.convidada || '—')} → ${esc(R.arquetipo?.arq || '—')}</h3><p>${esc(R.arquetipo?.txt || '')}</p>
      <span class="etq" style="display:block;margin-top:5mm">lugar que ela quer ser</span><h3 style="margin-top:1mm">${esc(R.respostas.lugar || '—')}</h3>
      <span class="etq" style="display:block;margin-top:4mm">lugar que ela parece hoje</span><p>${esc(R.respostas.q5txt || '—')}</p></div></div>
    <div class="r-caixa" style="margin-top:5mm"><span class="etq">pauta da conversa de alinhamento</span><ul style="margin:2mm 0 0 4mm;padding:0">${pauta().map((x) => `<li style="margin-bottom:1.2mm">${x}</li>`).join('')}</ul></div>
    <h3>palavras que ela mais usou</h3><p>${palavras().map(esc).join(' · ') || '—'}</p>
    <p class="r-nota">Arquétipos (Mark &amp; Pearson) são uma ferramenta de mercado pra orientar a conversa, não um teste científico. O cruzamento com as respostas abertas é o que vale.</p>${rod(2)}</section>

  <section class="pg"><span class="etq">02 · moodboard</span><h2>o universo visual</h2>
    <div class="r-paleta">${p.lista.map((c) => `<div><i style="background:${c}"></i><span>${c.toUpperCase()}</span></div>`).join('')}</div>
    <div class="r-grade" style="margin:4mm 0"><div class="r-caixa"><span class="etq">letra sugerida</span><p style="font-family:${f.css};font-weight:${f.w};${f.it ? 'font-style:italic;' : ''}font-size:30pt;line-height:1.1;margin-top:2mm">${esc(marcaNome)}</p><small>${esc(f.n)} (ponto de partida, não a final)</small></div>
    <div class="r-caixa"><span class="etq">cores que ela escolheu</span><div class="r-paleta">${R.amadas.map((c) => `<div><i style="background:${c};height:10mm"></i><span>ama</span></div>`).join('')}${R.odiada ? `<div><i style="background:${R.odiada};height:10mm"></i><span>odeia</span></div>` : ''}</div>${R.coresFotos?.length ? `<span class="etq">cores das fotos dela</span><div class="r-paleta">${R.coresFotos.slice(0, 6).map((c) => `<div><i style="background:${c};height:7mm"></i></div>`).join('')}</div>` : ''}</div></div>
    <span class="etq">a marca vestida de 4 jeitos (o 1º é o perfil dela; os outros mudam cor, época e forma)</span><div class="r-tiles" style="margin-top:2mm">${varias.map((x) => tile(x)).join('')}</div>${rod(3)}</section>

  <section class="pg"><span class="etq">03 · referências</span><h2>fotos e repertório</h2>
    ${R.fotosTuas.length ? `<h3>fotos do celular dela (ZMET)</h3><div class="r-fotos">${R.fotosTuas.map((u) => `<img src="${u}" alt="">`).join('')}</div>` : ''}
    ${R.refs.length ? `<h3>referências encontradas pelo perfil · busca “${esc(R.refs[0].busca)}”</h3><div class="r-fotos">${R.refs.map((x) => `<img src="${esc(x.src)}" alt="" referrerpolicy="no-referrer">`).join('')}</div>
    <p class="r-cred" style="margin-top:3mm">${R.refs.map((x) => `${esc(x.titulo || 'sem título')} — ${esc(x.autor || 'autor desconhecido')} (${esc(x.licenca)}), via Openverse`).join('<br>')}</p>` : '<p>Sem referências online (a busca não respondeu).</p>'}
    <h3>onde a marca vai aparecer</h3><p>${(R.respostas.usos || []).map(esc).join(' · ') || '—'}</p>
    <h3>nunca na marca</h3><p>${esc(R.respostas.nunca || '—')}</p>${rod(4)}</section>

  <section class="pg"><span class="etq">04 · falas da cliente</span><h2>o que ela disse (e como ler)</h2><div class="r-falas">
    ${fala('Trabalho que deixou ela feliz', 'q1', 'incidente crítico', 'o que ela valoriza de verdade: repetir isso na marca')}
    ${fala('Por que isso importa', 'q1p', 'escada de porquês', 'o valor por trás: vira a promessa da marca')}
    ${fala('Trabalho que deu vontade de sumir', 'q2', 'incidente crítico negativo', 'o que filtrar: público, serviço ou preço a evitar')}
    ${fala('Como a última cliente chegou', 'q3', 'comportamento real', 'canal e dor do cliente nas palavras dele')}
    ${fala('Post com vergonha', 'q4a', 'comportamento real', 'o que sai do feed')}
    ${fala('Post com orgulho', 'q4b', 'comportamento real', 'o formato a repetir')}
    ${fala('Como a marca parece hoje', 'q5txt', 'metáfora', 'a distância entre hoje e o desejo = tamanho do reposicionamento')}
    </div>
    <h3>duelos (escolha forçada adaptativa)</h3><table class="r-tab"><tr><th>#</th><th>eixo testado</th><th>escolheu</th><th>tempo</th></tr>${duelosTab}</table>
    <p class="r-nota">Escolhas em menos de 2 s indicam preferência forte; acima de 5 s, dúvida. Use as dúvidas como pauta da conversa de alinhamento.</p>${rod(5)}</section>`;
}

function pauta() { // o que conferir ao vivo com a cliente
  const out = [];
  for (const e of EIXOS) { if (certeza(e.id) < 1.6) out.push(`Confirmar <b>${e.a} × ${e.b}</b>: pouca resposta sobre ${e.sobre}.`); }
  const lentos = R.duelos.filter((d) => d.tempo_ms > 5000).map((d) => EIXOS.find((x) => x.id === d.eixo));
  for (const e of [...new Set(lentos)]) out.push(`Ela hesitou entre <b>${e.a}</b> e <b>${e.b}</b> nos duelos: mostrar exemplos reais dos dois lados.`);
  if (R.respostas.q5txt) out.push(`Hoje ela vê a marca como “${esc(R.respostas.q5txt)}” e quer “${esc(R.respostas.lugar)}”: perguntar o que falta pra chegar lá.`);
  if (R.respostas.nunca) out.push(`Restrição: “${esc(R.respostas.nunca)}”. Checar se a marca atual tem isso.`);
  if (R.respostas.q2) out.push('Usar o trabalho que deu errado pra definir o que a marca NÃO promete.');
  return out.length ? out : ['Perfil consistente: seguir direto pras rotas de logo.'];
}

/* ---------- guardar progresso ---------- */
function guardar(fim = false) { try { localStorage.setItem(GUARDA, JSON.stringify({ R, obs, marcaNome, fim })); } catch {} }

/* ---------- abrir/fechar board no celular ---------- */
$('[data-abre-board]').onclick = () => $('.board').classList.add('aberto');
$('[data-fecha-board]').onclick = () => $('.board').classList.remove('aberto');
function aviso(m) { const a = $('.aviso'); a.textContent = m; a.classList.add('mostra'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('mostra'), 2600); }

atualizarBoard(); contBoard = 0; $('[data-abre-board]').hidden = true;
conversa();
