// the delulu labs — v3
// Tudo que é texto vem do content.json. Modo edição: #editar, Ctrl+Shift+E ou 3 cliques no morceguinho do rodapé.
import Lenis from './vendor/lenis.mjs';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOQUE = matchMedia('(hover: none)').matches;
const RASCUNHO = 'delulu-rascunho-v5';
// rascunho guarda {base, atual}: na hora de abrir ou publicar, só o que você mudou vai por cima da versão mais nova do site
let BASE = null;
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const objeto = (x) => x && typeof x === 'object' && !Array.isArray(x);
function mesclar(remoto, base, atual) {
  if (igual(base, atual)) return remoto === undefined ? atual : remoto;
  if (objeto(atual) && objeto(remoto)) {
    const r = { ...remoto };
    new Set([...Object.keys(base || {}), ...Object.keys(atual)]).forEach((k) => {
      if (k in atual) r[k] = mesclar(remoto[k], base?.[k], atual[k]); else if (base && k in base) delete r[k];
    });
    return r;
  }
  if (Array.isArray(atual) && Array.isArray(remoto) && Array.isArray(base) && atual.length === base.length && remoto.length === base.length) return atual.map((x, i) => mesclar(remoto[i], base[i], x));
  return atual;
}
const CORES = ['#00FF01', '#C8B8FF', '#FF9ED8', '#FFE45C', '#9EE6FF'];

let C = {}, MAPA = null, lenis = null;
const editor = { ativo: false, marcar: () => {} };

/* ---------- conteúdo ---------- */
const pegar = (p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
function por(p, v) { const ks = p.split('.'); const ult = ks.pop(); const o = ks.reduce((o, k) => o[k], C); o[ult] = v; }
const vazio = (s) => !s || String(s).trim().startsWith('[');
const t = (p, tag = 'span', cls = '') => { const v = pegar(p) ?? ''; return `<${tag} data-k="${p}" class="${cls}${vazio(v) ? ' vazio' : ''}">${esc(v)}</${tag}>`; };
const PREVIA = {};
const ehVideo = (v) => /\.(mp4|webm|mov)(\?|$)/i.test(v || '') || /^data:video/.test(v || '');
const im = (p, alt = '', extra = '') => { const v0 = pegar(p); const v = PREVIA[v0] || v0; if (v && !vazio(v0) && ehVideo(v0)) return `<video src="${esc(v)}" autoplay muted loop playsinline data-img="${p}" ${extra}></video>`; return v && !vazio(v0) ? `<img src="${esc(v)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-img="${p}" ${extra}>` : `<div class="ph" data-img="${p}"><span>${esc(alt || 'imagem')}</span></div>`; };
function whats(msg) {
  const n = String(C.contato?.whatsapp || '').replace(/\D/g, '');
  if (vazio(C.contato?.whatsapp) || n.length < 10) return null;
  return `https://wa.me/${n.startsWith('55') ? n : '55' + n}?text=${encodeURIComponent(msg || C.contato.msg_padrao || '')}`;
}
function aviso(m) { const a = $('.aviso'); a.textContent = m; a.classList.add('mostra'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('mostra'), 2600); }

/* ================= FAÍSCAS (estrelinhas de 4 pontas) ================= */
const faiscas = (() => {
  const cv = $('.faiscas'), cx = cv.getContext('2d'); let w, h, dpr, ps = [], rodando = false;
  const medir = () => { dpr = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; };
  medir(); addEventListener('resize', medir);
  function estrela(x, y, r, a) { cx.save(); cx.translate(x, y); cx.rotate(a); cx.beginPath(); for (let i = 0; i < 4; i++) { cx.rotate(Math.PI / 2); cx.moveTo(0, -r); cx.quadraticCurveTo(r * .16, -r * .16, r, 0); } cx.fill(); cx.restore(); }
  function laco() {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    const agora = performance.now();
    ps = ps.filter((p) => agora - p.n < p.vida);
    for (const p of ps) {
      const k = (agora - p.n) / p.vida; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy *= .97; p.a += p.va;
      if (p.tipo === 'conf') { p.vx *= .99; cx.globalAlpha = 1 - k * k * k; cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(1, Math.cos(p.a * 3)); cx.fillRect(-p.r, -p.r * .55, p.r * 2, p.r * 1.1); cx.restore(); continue; }
      if (p.tipo === 'fum') { const rr = p.r * (1 + k * 2.4); const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr); g.addColorStop(0, `rgba(235,233,228,${(.55 * (1 - k)).toFixed(3)})`); g.addColorStop(1, 'rgba(235,233,228,0)'); cx.globalAlpha = 1; cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, rr, 0, 7); cx.fill(); continue; }
      cx.globalAlpha = 1 - k * k; cx.fillStyle = p.c; estrela(p.x, p.y, p.r * (1 - k * .7), p.a);
    }
    if (ps.length) requestAnimationFrame(laco); else { rodando = false; cx.clearRect(0, 0, w, h); }
  }
  function add(p) { if (RM) return; ps.push(p); if (ps.length > 520) ps.shift(); if (!rodando) { rodando = true; requestAnimationFrame(laco); } }
  return {
    soltar(x, y, n = 14, f = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (1.5 + Math.random() * 4) * f; add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, g: .08, r: 3 + Math.random() * 6, a: Math.random() * 3, va: (Math.random() - .5) * .2, c: CORES[(Math.random() * CORES.length) | 0], n: performance.now(), vida: 600 + Math.random() * 600 }); } },
    confete(x, y, n = 80) { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 6 + Math.random() * 11; add({ tipo: 'conf', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: .32, r: 4 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: CORES[(Math.random() * CORES.length) | 0], n: performance.now(), vida: 1600 + Math.random() * 1200 }); } },
    fumaca(x, y, n = 12) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = .6 + Math.random() * 1.8; add({ tipo: 'fum', x: x + Math.cos(a) * 20, y: y + Math.sin(a) * 10, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .8, g: -.01, r: 26 + Math.random() * 30, a: 0, va: 0, c: '#fff', n: performance.now(), vida: 1400 + Math.random() * 900 }); } },
    rastro(x, y, c) { add({ x: x + (Math.random() - .5) * 10, y: y + (Math.random() - .5) * 10, vx: (Math.random() - .5) * .8, vy: Math.random() * .6, g: .02, r: 2 + Math.random() * 4.5, a: Math.random() * 3, va: .05, c: c || CORES[(Math.random() * CORES.length) | 0], n: performance.now(), vida: 500 + Math.random() * 500 }); },
  };
})();

/* ================= SOM (efeitos CC0 do Freesound + voz da fadinha) ================= */
const som = (() => {
  const NOMES = ['fada', 'brilho', 'conquista', 'magia', 'voo', 'vento', 'abre', 'pop', 'confete', 'passa', 'clique', 'tique', 'fala', 'boom', 'sobe', 'parabens'];
  let ctx = null, mestre = null, buf = {}, ligado = false, ultimo = {}, trilha = null, falando = false;
  const BASE = .045, BAIXO = .01; // trilha bem baixinha, a Lulu sempre por cima
  let modo = (() => { try { return localStorage.getItem('delulu-musica') || 'trilha'; } catch { return 'trilha'; } })();
  async function carregar() {
    await Promise.all(NOMES.map(async (n) => { try { const r = await fetch(`media/sons/${n}.mp3`); buf[n] = await ctx.decodeAudioData(await r.arrayBuffer()); } catch {} }));
  }
  function ligar(v) {
    ligado = v; try { localStorage.setItem('delulu-som', v ? '1' : '0'); } catch {}
    $('.som').setAttribute('aria-pressed', v); $('.som__txt').textContent = v ? 'som on' : 'som off';
    if (v && !ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); mestre = ctx.createGain(); mestre.gain.value = .8; mestre.connect(ctx.destination); carregar(); }
    if (ctx) { ctx.resume?.(); mestre.gain.setTargetAtTime(v ? .8 : 0, ctx.currentTime, .05); }
    if (!trilha) { trilha = new Audio('media/sons/trilha.mp3'); trilha.loop = true; trilha.volume = 0; }
    if (v) aplicarModo(); else { fade(trilha, 0, () => trilha.pause()); ilha.yt('pauseVideo'); voz.calar(); }
  }
  function fade(a, alvo, fim) { clearInterval(a._f); a._f = setInterval(() => { const d = alvo - a.volume; if (Math.abs(d) < .01) { a.volume = alvo; clearInterval(a._f); fim?.(); return; } a.volume = clamp(a.volume + Math.sign(d) * .01, 0, 1); }, 40); }
  function tocar(n, { vol = .6, rate = 1, gap = 40, pan = 0 } = {}) {
    if (!ligado || !ctx || !buf[n]) return; const agora = performance.now(); if (agora - (ultimo[n] || 0) < gap) return; ultimo[n] = agora;
    const s = ctx.createBufferSource(); s.buffer = buf[n]; s.playbackRate.value = rate * (0.96 + Math.random() * .08);
    const g = ctx.createGain(); g.gain.value = vol; let no = g;
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); no = p; }
    s.connect(g); no.connect(mestre); s.start();
  }
  function aplicarModo() {
    if (!ligado || !trilha) return;
    if (modo === 'trilha') { trilha.play().catch(() => {}); fade(trilha, falando ? BAIXO : BASE); ilha.yt('pauseVideo'); }
    else { fade(trilha, 0, () => { if (modo !== 'trilha') trilha.pause(); }); if (modo === 'playlist') ilha.tocarPlaylist(); else ilha.yt('pauseVideo'); }
  }
  function setModo(m) { modo = m; try { localStorage.setItem('delulu-musica', m); } catch {} aplicarModo(); }
  // abaixa a música enquanto a Lulu fala
  const abaixar = (v) => { falando = v < .05; if (!ligado) return; if (modo === 'trilha' && trilha && !trilha.paused) fade(trilha, falando ? BAIXO : BASE); if (modo === 'playlist') ilha.yt('setVolume', [falando ? 12 : 45]); };
  const pausarTrilha = () => setModo('playlist');
  return { ligar, tocar, abaixar, pausarTrilha, setModo, get ligado() { return ligado; }, get modo() { return modo; } };
})();
const voz = (() => {
  let escolhida = null;
  const achar = () => { const vs = speechSynthesis?.getVoices?.() || []; const pt = vs.filter((v) => /pt(-|_)BR/i.test(v.lang)); escolhida = pt.find((v) => /luciana|francisca|female|feminina|maria|vitória|google/i.test(v.name)) || pt[0] || vs.find((v) => /^pt/i.test(v.lang)) || null; };
  if ('speechSynthesis' in window) { achar(); speechSynthesis.onvoiceschanged = achar; }
  return {
    falar(txt) {
      if (!som.ligado || !('speechSynthesis' in window)) return;
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt.replace(/[✦♥]/g, ''));
      u.lang = 'pt-BR'; if (escolhida) u.voice = escolhida; u.pitch = 1.65; u.rate = 1.08; u.volume = 1;
      u.onstart = () => som.abaixar(.03); u.onend = () => som.abaixar(.09);
      speechSynthesis.speak(u);
    },
    calar() { try { speechSynthesis.cancel(); } catch {} },
  };
})();

/* ================= LOGO: PALCO ================= */
const PROF = { contorno: .25, nome: .25, bicho: 1, estrela: .6 };
function montarPalco() {
  const palco = $('#palco');
  palco.innerHTML = MAPA.el.map((e) => `<div class="pc" data-id="${e.id}" data-tipo="${e.tipo}" style="left:${e.x}%;top:${e.y}%;width:${e.w}%;height:${e.h}%;z-index:${e.tipo === 'contorno' ? 0 : e.tipo === 'nome' ? 1 : 2}"><img src="media/logo/${e.id}.webp" alt="" draggable="false"></div>`).join('');
  return palco;
}

function entrada() {
  const palco = $('#palco');
  const pc = (id) => $(`.pc[data-id="${id}"]`, palco);
  const anims = [], timers = [];
  const A = (el, kf, o) => { if (!el) return; const a = el.animate(kf, { fill: 'backwards', ...o }); anims.push(a); return a; };
  const S = (ms, n, o) => timers.push(setTimeout(() => som.tocar(n, o), ms));
  const expo = 'cubic-bezier(.16,1,.3,1)', mola = 'cubic-bezier(.34,1.56,.64,1)';
  A($('.hero__grade .h'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 900, easing: expo, fill: 'both' });
  A($('.hero__grade .v'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 900, delay: 120, easing: expo, fill: 'both' });
  $$('.canto--1,.canto--2,.canto--3').forEach((c, i) => A(c, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 150 + i * 80, easing: expo, fill: 'both' }));
  const b = $('.contador b'); const t0 = performance.now();
  (function conta() { const k = clamp((performance.now() - t0) / 2300, 0, 1); b.textContent = String(Math.round((1 - Math.pow(1 - k, 3)) * 100)).padStart(3, '0'); if (k < 1 && document.body.classList.contains('intro')) requestAnimationFrame(conta); })();
  S(0, 'sobe', { vol: .35 });
  // contorno e nome escritos da esquerda pra direita
  const escrita = [{ clipPath: 'inset(-5% 100% -5% -5%)' }, { clipPath: 'inset(-5% -5% -5% -5%)' }];
  A(pc('contorno'), [{ ...escrita[0], scale: 1.04, opacity: .6 }, { ...escrita[1], scale: 1, opacity: 1 }], { duration: 1150, delay: 300, easing: 'cubic-bezier(.65,0,.35,1)' });
  A(pc('delulu'), [{ ...escrita[0], scale: 1.06 }, { ...escrita[1], scale: 1 }], { duration: 1100, delay: 420, easing: 'cubic-bezier(.65,0,.35,1)' });
  S(380, 'magia', { vol: .5 });
  A(pc('the'), [{ translate: '0 -140%', opacity: 0, rotate: '-12deg' }, { translate: '0 0', opacity: 1, rotate: '0deg' }], { duration: 800, delay: 1150, easing: mola });
  A(pc('labs'), [{ translate: '80% 0', opacity: 0, rotate: '10deg' }, { translate: '0 0', opacity: 1, rotate: '0deg' }], { duration: 800, delay: 1260, easing: mola });
  S(1150, 'pop', { vol: .5 }); S(1260, 'pop', { vol: .5, rate: 1.2 });
  const voo = {
    'fada-verde': [{ translate: '-75vw 35vh', rotate: '-30deg', scale: .5 }, { translate: '-32vw -18vh', rotate: '12deg', scale: .8, offset: .55 }, { translate: '0 0', rotate: '0deg', scale: 1 }],
    'fada-rosa': [{ translate: '70vw -30vh', rotate: '35deg', scale: .5 }, { translate: '28vw 12vh', rotate: '-10deg', scale: .85, offset: .5 }, { translate: '0 0', rotate: '0deg', scale: 1 }],
    morcego: [{ translate: '-20vw 60vh', rotate: '40deg', scale: .3 }, { translate: '10vw 6vh', rotate: '-15deg', scale: 1.1, offset: .6 }, { translate: '0 0', rotate: '0deg', scale: 1 }],
  };
  Object.entries(voo).forEach(([id, kf], i) => { A(pc(id), kf, { duration: 1500, delay: 650 + i * 160, easing: 'cubic-bezier(.3,.7,.2,1)' }); S(650 + i * 160, 'voo', { vol: .45, pan: i === 0 ? -.6 : i === 1 ? .6 : 0, rate: 1 + i * .08 }); });
  S(2050, 'fada', { vol: .55 });
  ['sol-amarelo', 'sol-roxo'].forEach((id, i) => { A(pc(id), [{ scale: 0, rotate: '-200deg' }, { scale: 1, rotate: '0deg' }], { duration: 1000, delay: 1400 + i * 140, easing: mola }); S(1400 + i * 140, 'pop', { vol: .4, rate: .8 }); });
  $$('.pc[data-tipo="estrela"]', palco).forEach((e, i) => { const d = 1350 + ((i * 97) % 900); A(e, [{ scale: 0, rotate: '-90deg', opacity: 0 }, { scale: 1, rotate: '0deg', opacity: 1 }], { duration: 700, delay: d, easing: mola }); if (i % 3 === 0) S(d, 'tique', { vol: .3, rate: 1.4 + (i % 4) * .15, gap: 0 }); });
  const voadores = Object.keys(voo).map(pc);
  (function rastro() {
    if (!document.body.classList.contains('intro')) return;
    voadores.forEach((el, i) => { const r = el.getBoundingClientRect(); if (r.width) faiscas.rastro(r.left + r.width * .5, r.top + r.height * .55, CORES[i + 1]); });
    requestAnimationFrame(rastro);
  })();
  let feito = false;
  const fim = () => {
    if (feito) return; feito = true; timers.forEach(clearTimeout);
    anims.forEach((a) => { try { a.finish(); } catch {} });
    document.body.classList.remove('intro');
    $('.contador').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
    lenis?.start(); ocioso();
    setTimeout(() => { document.body.classList.add('guia'); guia.falar('inicio'); }, 900);
  };
  if (RM) { fim(); return; }
  lenis?.stop(); setTimeout(fim, 2900);
  $('.pular-intro')?.addEventListener('click', fim);
  addEventListener('keydown', fim, { once: true });
}

function ocioso() {
  const palco = $('#palco'); const pcs = $$('.pc', palco).map((el, i) => ({ el, tipo: el.dataset.tipo, id: el.dataset.id, f: i * 1.7 }));
  let mx = 0, my = 0, sx = 0, sy = 0, vivo = true;
  if (!TOQUE) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) requestAnimationFrame(laco); }).observe($('.hero'));
  function laco(ms) {
    if (!vivo) return;
    const s = ms / 1000; sx += (mx - sx) * .06; sy += (my - sy) * .06;
    for (const p of pcs) {
      if (RM) { p.el.style.transform = ''; continue; }
      const d = PROF[p.tipo] * 26; let tx = -sx * d, ty = -sy * d, r = 0, sc = 1;
      if (p.tipo === 'bicho') { ty += Math.sin(s * 1.3 + p.f) * 7; r = Math.sin(s * .9 + p.f) * 3; }
      if (p.id.startsWith('sol')) r = s * 14 % 360;
      if (p.id === 'morcego') ty += Math.sin(s * 2.2) * 9;
      if (p.tipo === 'estrela') { sc = 1 + Math.sin(s * 2.4 + p.f) * .14; r = Math.sin(s + p.f) * 12; }
      if (p.tipo === 'nome' || p.tipo === 'contorno') ty += Math.sin(s * .8) * 2;
      p.el.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    }
    requestAnimationFrame(laco);
  }
  requestAnimationFrame(laco);
  palco.addEventListener('pointerenter', (e) => { if (e.target.dataset?.tipo === 'bicho') cutucar(e.target); }, true);
  palco.addEventListener('click', (e) => { const b = e.target.closest('.pc[data-tipo="bicho"]'); if (b) cutucar(b, 24); else { faiscas.soltar(e.clientX, e.clientY, 12); som.tocar('brilho', { vol: .4 }); } });
  function cutucar(el, n = 12) {
    const r = el.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 2, n, 1.2);
    som.tocar(el.dataset.id === 'morcego' ? 'vento' : 'fada', { vol: .45, gap: 250, pan: (r.left / innerWidth - .5) * 1.4 });
    $('img', el).animate([{ scale: 1 }, { scale: 1.16, rotate: '-6deg' }, { scale: 1 }], { duration: 600, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }
  if (!TOQUE) $('.hero').addEventListener('pointermove', (e) => { if (Math.random() < .35) faiscas.rastro(e.clientX, e.clientY); });
}

/* ================= RENDER ================= */
// parede de fotos que se mexe (usada dentro do serviço de fotografia)
function parede() {
  const FO = C.fotos; const metade = Math.ceil(FO.itens.length / 2); const filas = [FO.itens.slice(0, metade), FO.itens.slice(metade)];
  const fotoP = (x, i) => `<figure class="parede__foto" ${x.src && !vazio(x.src) ? `data-luz-foto="${i}"` : ''}>${im(`fotos.itens.${i}.src`, x.legenda)}${t(`fotos.itens.${i}.legenda`, 'span', 'etq')}</figure>`;
  return `<div class="parede">${filas.map((f, k) => { const base = k ? metade : 0; const um = f.map((x, j) => (!editor.ativo && (!x.src || vazio(x.src))) ? '' : fotoP(x, base + j)).join(''); const copia = um.replace(/data-k="[^"]*"/g, '').replace(/data-img="[^"]*"/g, ''); return `<div class="parede__fila" style="--dur:${45 + k * 12}s">${um}${copia}${copia}</div>`; }).join('')}</div>`;
}
const cab = (n, a, b, tit, sub) => `<header class="cab" data-cab><span class="etq"><span>${n} — ${a}</span><span>${b}</span></span>${t(tit, 'h2')}${sub ? t(sub, 'p') : '<p></p>'}</header>`;
function render() {
  document.title = C.meta.titulo;
  $$('[data-k]').forEach((el) => { if (el.closest('main > section:not(.hero):not(.servicos)')) return; const v = pegar(el.dataset.k) ?? ''; if (document.activeElement !== el) el.textContent = v; el.classList.toggle('vazio', vazio(v)); });

  // keynote
  const K = C.keynote;
  $('.keynote').innerHTML = `<div class="keynote__palco">
      <div class="kn__progresso" aria-hidden="true"><i></i></div>
      <div class="kn kn--oi">${t('keynote.oi', 'span', 'kn__oi')}</div>
      <div class="kn__foto">${im('keynote.foto', 'Harley Luiz')}</div>
      <div class="kn kn--nome">${t('keynote.nome', 'span', 'kn__nome')}</div>
      <div class="kn__verbos">${K.verbos.map((v, i) => t(`keynote.verbos.${i}`, 'span', 'kn__verbo')).join('')}</div>
      <div class="kn kn--fim"><p class="kn__fim">${t('keynote.fecho_antes')} <mark>${t('keynote.fecho_marca')}</mark></p></div>
      <div class="kn__raios" aria-hidden="true"></div><div class="kn__grao" aria-hidden="true"></div><div class="kn__luz" aria-hidden="true"></div>
      ${t('keynote.legenda', 'span', 'kn__legenda etq')}
    </div>`;

  const um = C.letreiro.map((x, i) => `<span>${esc(x)}<img src="media/logo/${['estrela-03', 'estrela-07', 'sol-amarelo', 'estrela-09'][i % 4]}.webp" alt=""></span>`).join('');
  $('.letreiro__trilho').innerHTML = um + um + um;

  // serviços
  $('.sanfona').innerHTML = C.servicos.map((s, i) => { const foto = (s.capa && !vazio(s.capa)) || (s.video && !vazio(s.video)); return `<div class="cartao${i === 0 ? ' aberto' : ''}${foto ? ' tem-foto' : ''}" role="button" tabindex="0" data-servico="${s.id}" style="--cor:${esc(s.cor)};--d:${i}" data-surge>
      <div class="cartao__img${foto ? '' : ' sem-foto'}" data-rotulo="${s.id === 'design' ? '[vídeo de capa]' : '[foto de capa]'}">${s.video && !vazio(s.video) ? `<video src="${esc(PREVIA[s.video] || s.video)}" autoplay muted loop playsinline data-img="servicos.${i}.video" style="width:100%;height:100%;object-fit:cover"></video>` : foto ? `<img src="${esc(PREVIA[s.capa] || s.capa)}" alt="" loading="lazy" data-img="servicos.${i}.capa">` : `<span data-img="servicos.${i}.${s.id === 'design' ? 'video' : 'capa'}" style="position:absolute;inset:0"></span>`}</div>
      <span class="cartao__n">${String(i + 1).padStart(2, '0')}</span>
      ${t(`servicos.${i}.nome`, 'h3', 'cartao__nome')}${t(`servicos.${i}.frase`, 'p', 'cartao__frase')}
      <span class="cartao__ver">ver tudo →</span></div>`; }).join('');

  // eventos
  const E = C.eventos; const msgEv = C.servicos.find((s) => s.id === 'eventos')?.msg || '';
  if (C.filmes) { const F = C.filmes; const sec = $('.filmes');
    const vis = F.itens.map((x, i) => [x, i]).filter(([x]) => editor.ativo || (x.src && !vazio(x.src)));
    sec.innerHTML = `<div class="filmes__cab"><span class="etq">${t('filmes.etiqueta')}</span>${t('filmes.titulo', 'h2', 'filmes__t')}${t('filmes.sub', 'p', 'filmes__sub')}
      <div class="filmes__filtros" role="group" aria-label="filtrar filmes">${F.filtros.map((f, k) => `<button type="button" data-ff="${f.id}" aria-pressed="${k === 0}">${esc(f.nome)}<sup>${vis.filter(([x]) => f.id === 'tudo' || x.tipo === f.id).length}</sup></button>`).join('')}</div></div>
      <div class="filmes__trilho" data-lenis-prevent tabindex="0" aria-label="filmes, arrasta pro lado">${vis.map(([x, i]) => `<button type="button" class="filme" data-filme="${i}" data-tipo="${esc(x.tipo)}" aria-label="assistir ${esc(x.titulo)}">
        <video src="${esc(x.src)}" poster="${esc(x.capa || '')}" muted loop playsinline preload="none"></video>
        <span class="filme__tag">${esc(x.selo || '')}</span><span class="filme__dur">${esc(x.dur || '')}</span>
        <span class="filme__info"><b>${t(`filmes.itens.${i}.titulo`)}</b>${t(`filmes.itens.${i}.linha`, 'span')}</span><span class="filme__play" aria-hidden="true">▶</span></button>`).join('')}</div>
      <p class="filmes__dica">arrasta pro lado · toca pra ver com som</p>`;
  }
  $('.story').innerHTML = `<div class="story__topo">
      <span class="etq"><span>02 — ${esc(E.etiqueta)}</span><span>fotos + vídeo emocional + vídeo de momentos</span></span>
      <h2 data-surge>${tituloComMarca('eventos.titulo', 'câmera')}</h2>
      ${t('eventos.texto', 'p', 'story__txt')}
      <div class="story__eventos" data-surge>${t('eventos.ja_fiz_titulo', 'span', 'etq')}<ul class="chips">${E.ja_fiz.map((e, i) => `<li>${t(`eventos.ja_fiz.${i}`)}</li>`).join('')}</ul></div>
    </div>
    <div class="reels" tabindex="0" aria-roledescription="carrossel" aria-label="Vídeos de eventos">${E.reels.map((r, i) => (!editor.ativo && vazio(r.video || '') && vazio(r.capa || '')) ? '' : `<div class="reel" data-i="${i}">${r.video && !vazio(r.video) ? `<video src="${esc(r.video)}" ${r.capa ? `poster="${esc(r.capa)}"` : ''} muted loop playsinline preload="none"></video>` : r.capa && !vazio(r.capa) ? `<img src="${esc(r.capa)}" alt="" loading="lazy" data-img="eventos.reels.${i}.capa">` : `<div class="ph" data-img="eventos.reels.${i}.capa"><span>[vídeo 9:16]</span></div>`}<div class="reel__ui"><i></i><i></i><i></i></div>${t(`eventos.reels.${i}.legenda`, 'span', 'reel__leg')}</div>`).join('')}</div>
    <div class="reels__ctrl"><button type="button" data-reel="-1" aria-label="Vídeo anterior">←</button><span class="etq">${esc(E.reels_titulo)}</span><button type="button" data-reel="1" aria-label="Próximo vídeo">→</button></div>
    <div class="pack"><div class="pack__trilho">${[0, 1].map((r) => E.pack.map((p, i) => `<div>${r ? `<b>${esc(p.n)}</b><span>${esc(p.t)}</span>` : t(`eventos.pack.${i}.n`, 'b') + t(`eventos.pack.${i}.t`)}</div>`).join('')).join('')}</div></div>
    <div class="kit">${t('eventos.kit_titulo', 'h3')}<ol>${E.kit.map((k, i) => `<li style="--k:${i}">${t(`eventos.kit.${i}.item`, 'b')}${t(`eventos.kit.${i}.pra`)}</li>`).join('')}</ol></div>
    <div class="story__fim"><a class="btn" data-whats data-msg="${esc(msgEv)}" href="#contato"><i></i>quero foto e vídeo no meu evento</a></div>`;

  // pacotes
  const P = C.pacotes; const bichos = ['fada-verde', 'sol-roxo', 'fada-rosa', 'sol-amarelo']; const cores = ['#00FF01', '#C8B8FF', '#FFE45C', '#FF9ED8'];
  $('.pacotes').innerHTML = `${cab('03', 'pacotes', 'o valor sai no whats', 'pacotes.titulo', 'pacotes.sub')}
    <div class="pac__agenda">${!vazio(P.agenda) ? `<span class="pac__ponto"></span>${t('pacotes.agenda')}` : t('pacotes.agenda')}</div>
    <div class="pacs">${P.itens.map((p, i) => `<article class="pac" data-surge style="--d:${i}">
      <div class="pac__foto">${p.foto && !vazio(p.foto) ? `<img src="${esc(p.foto)}" alt="" loading="lazy" data-img="pacotes.itens.${i}.foto">` : `<div class="pac__cor" style="background:${cores[i % 4]}" data-img="pacotes.itens.${i}.foto"><img src="media/logo/${bichos[i % 4]}.webp" alt=""></div>`}${p.selo && !vazio(p.selo) ? `<span class="pac__selo">${t(`pacotes.itens.${i}.selo`)}</span>` : ''}</div>
      ${t(`pacotes.itens.${i}.nome`, 'h3')}${t(`pacotes.itens.${i}.meta`, 'p', 'pac__meta')}${p.ideal ? `<p class="pac__ideal"><b>ideal pra</b> ${t(`pacotes.itens.${i}.ideal`)}</p>` : ''}
      <ul>${p.inclui.map((x, j) => `<li>${t(`pacotes.itens.${i}.inclui.${j}`)}</li>`).join('')}</ul>
      <button type="button" class="btn" data-orcamento data-servico="${esc(p.servico || '')}"><i></i>${esc(p.botao || 'pedir orçamento')}</button></article>`).join('')}</div>
    <ul class="confianca">${(P.confianca || []).map((c, i) => `<li style="--k:${i}">${t(`pacotes.confianca.${i}`)}</li>`).join('')}</ul>`;

  // trabalhos (mosaico estilo pinterest)
  const T = C.trabalhos;
  $('.trabalhos').innerHTML = `${cab('04', 'trabalhos', `${T.itens.filter((x) => editor.ativo || (x.src && !vazio(x.src))).length} peças`, 'trabalhos.titulo', 'trabalhos.sub')}
    <div class="filtros" role="group" aria-label="Filtrar trabalhos">${T.filtros.map((f, i) => `<button type="button" data-filtro="${f.id}" aria-pressed="${i === 0}">${esc(f.nome)}<sup>${T.itens.filter((x) => (editor.ativo || (x.src && !vazio(x.src))) && (f.id === 'tudo' || x.tipo === f.id)).length}</sup></button>`).join('')}</div>
    <div class="mosaico">${T.itens.map((x, i) => (!editor.ativo && (!x.src || vazio(x.src))) ? '' : `<button type="button" class="peca" data-i="${i}" data-tipo="${x.tipo}" data-formato="${x.formato || ''}" aria-label="Ver ${esc(x.titulo)}">${im(`trabalhos.itens.${i}.src`, x.titulo)}<span class="peca__leg">${esc(x.titulo)}</span></button>`).join('')}</div>`;

  // como funciona
  const cs = ['var(--lilas)', 'var(--verde)', 'var(--rosa)', 'var(--amarelo)'];
  $('.como').innerHTML = `${cab('05', 'processo', 'sem mistério', 'processo.titulo')}
    <div class="passos">${C.processo.passos.map((p, i) => `<article class="passo" style="--i:${i};--c:${cs[i % 4]}"><span class="passo__n">${String(i + 1).padStart(2, '0')}</span>${t(`processo.passos.${i}.titulo`, 'h3')}${t(`processo.passos.${i}.texto`, 'p')}</article>`).join('')}</div>`;

  // troféus
  const TR = C.trofeus;
  $('.trofeus').innerHTML = `${cab('06', 'prêmios e destaques', 'clica pra explodir', 'trofeus.titulo', 'trofeus.sub')}
    <div class="trofs">${TR.itens.map((x, i) => `<div class="trof" role="button" tabindex="0" aria-pressed="false" data-trof="${i}" style="--c:${esc(x.cor)}" data-surge>
      <div class="trof__f">${editor.ativo && !(x.foto && !vazio(x.foto)) ? `<div class="trof__foto" data-img="trofeus.itens.${i}.foto"></div>` : ''}${x.foto && !vazio(x.foto) ? `<div class="trof__foto"><img src="${esc(PREVIA[x.foto] || x.foto)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-img="trofeus.itens.${i}.foto" onerror="this.parentNode.remove()"></div>` : ''}<span class="etq">${t(`trofeus.itens.${i}.ano`)}</span><img class="trof__taca" src="media/logo/${['sol-amarelo', 'estrela-03', 'sol-roxo', 'estrela-07', 'fada-verde'][i % 5]}.webp" alt=""><div>${t(`trofeus.itens.${i}.titulo`, 'b')}<br><span class="trof__abre">toca pra abrir a matéria ✦</span></div></div>
      <div class="trof__v">${t(`trofeus.itens.${i}.onde`, 'span', 'etq')}<div>${t(`trofeus.itens.${i}.titulo`, 'b')}${t(`trofeus.itens.${i}.texto`, 'p')}</div>${x.link && !vazio(x.link) ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">ver matéria ↗</a>` : '<span></span>'}</div></div>`).join('')}</div>`;

  // sobre: conheça seu futuro ___ + crachá pendurado
  const SO = C.sobre;
  $('.sobre').innerHTML = `<div class="cracha-area" data-surge><svg class="cordao" aria-hidden="true"><path d="" fill="none" stroke="#0F0F10" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div class="cracha" role="img" aria-label="Crachá do Harley Luiz"><div class="cracha__gira">
        <div class="cracha__face"><div class="cracha__furo"></div><div class="cracha__topo"><img src="media/logo/logo-completo.webp" alt=""><span class="etq">nº 001</span></div>
          <div class="cracha__foto">${im('sobre.foto', 'Harley Luiz')}</div>${t('sobre.nome', 'b')}${t('sobre.cargo', 'span', 'cracha__cargo')}${t('sobre.acesso', 'span', 'cracha__acesso')}<i class="cracha__brilho"></i></div>
        <div class="cracha__face cracha__verso"><div class="cracha__furo"></div><img src="media/logo/logo-completo.webp" alt="" class="cracha__logo-v"><div class="cracha__codigo" aria-hidden="true">${Array.from({ length: 49 }, (_, k) => `<i style="opacity:${((k * 37) % 7) > 2 ? 1 : 0}"></i>`).join('')}</div>${t('sobre.verso', 'span', 'cracha__txt-v')}<i class="cracha__brilho"></i></div>
      </div></div>
      ${t('sobre.dica', 'span', 'etq cracha__dica')}</div>
    <div data-surge style="--d:2"><span class="etq" style="color:var(--cinza)">07 — sobre</span>
      <h2 class="futuro">${t('sobre.antes')} <span class="futuro__troca">${SO.papeis.map((p, i) => `<span class="${i === 0 ? 'on' : ''}">${esc(p)}</span>`).join('')}</span></h2>${t('sobre.texto', 'p')}
      <ul class="sobre__lista">${SO.linhas.map((l, i) => `<li>${t(`sobre.linhas.${i}`)}</li>`).join('')}</ul>
      <a class="btn" data-whats href="#contato" style="margin-top:26px"><i></i>falar com o Harley</a></div>`;

  // depoimentos
  const tw = C.depoimentos.itens.map((d, i) => `<article class="tweet"><div class="tweet__quem"><div class="tweet__foto">${d.foto && !vazio(d.foto) ? `<img src="${esc(d.foto)}" alt="" data-img="depoimentos.itens.${i}.foto">` : `<span data-img="depoimentos.itens.${i}.foto" style="display:block;width:100%;height:100%"></span>`}</div><div>${t(`depoimentos.itens.${i}.nome`, 'b')}${t(`depoimentos.itens.${i}.arroba`, 'small')}</div></div>${t(`depoimentos.itens.${i}.texto`, 'p')}</article>`).join('');
  $('.depo').hidden = !!C.depoimentos.oculto && !editor.ativo;
  $('.depo').innerHTML = `${cab('08', 'depoimentos', 'passa o mouse pra parar', 'depoimentos.titulo', 'depoimentos.sub')}<div class="tweets">${tw}${tw.replace(/data-k="[^"]*"/g, '')}</div>`;

  // instagram
  const IG = C.insta;
  $('.ig').innerHTML = `${cab('09', 'instagram', 'segue lá', 'insta.titulo', 'insta.sub')}
    <div class="ig__perfis">${IG.perfis.map((g, i) => { const link = C.contato[g.link_chave]; return `<article class="ig__perfil" data-surge style="--d:${i}">
      <div class="ig__topo"><div class="ig__avatar"><img src="${i ? esc(C.sobre.foto) : 'media/logo/fada-rosa.webp'}" alt=""></div><div>${t(`insta.perfis.${i}.arroba`, 'b')}${t(`insta.perfis.${i}.bio`, 'small')}</div>${t(`insta.perfis.${i}.tipo`, 'span', 'ig__tipo')}</div>
      ${t(`insta.perfis.${i}.chamada`, 'p', 'ig__chamada')}
      <div class="ig__grade" data-feed="${esc(g.feed || '')}" data-perfil="${i}"${!editor.ativo && !g.feed && g.posts.every((x) => !x || vazio(x)) ? ' hidden' : ''}>${g.posts.map((src, j) => src && !vazio(src) ? `<img src="${esc(src)}" alt="" loading="lazy" data-img="insta.perfis.${i}.posts.${j}">` : `<div class="ph" data-img="insta.perfis.${i}.posts.${j}"><span>post</span></div>`).join('')}</div>
      <a class="btn ${i ? 'btn--linha' : ''}" ${link && !vazio(link) ? `href="${esc(link)}" target="_blank" rel="noopener"` : 'href="#insta" data-sem-link'}><i></i>seguir ${esc(g.tipo)}</a></article>`; }).join('')}</div>
    <div class="ig__salvar"><button type="button" class="btn btn--linha" data-vcard><span>${esc(IG.salvar)}</span> ✦</button></div>`;

  // fora das câmeras
  const F = C.faculdade, O = C.fora;
  $('.fora').innerHTML = `${cab('10', 'fora das câmeras', 'campanhas · trabalho · fucape', 'fora.titulo', 'fora.texto')}
    <div class="abas" role="tablist">${O.abas.map((a, i) => `<button type="button" role="tab" data-aba="${a.id}" aria-selected="${i === 0}">${esc(a.nome)}</button>`).join('')}</div>
    <div class="painel" data-painel="campanhas">${t('faculdade.texto', 'p', 'painel__txt')}
      <div class="indice" style="padding:0;margin-top:24px">${F.cases.map((c, i) => `<div class="caso" data-caso="${i}">
        <button type="button" class="caso__btn" aria-expanded="false" data-capa="${esc(c.capa)}"><span class="etq">${String(i + 1).padStart(2, '0')}</span><span>${t(`faculdade.cases.${i}.titulo`, 'span', 'caso__t')}<br>${t(`faculdade.cases.${i}.tag`, 'span', 'etq')}</span><span class="caso__mais" aria-hidden="true">+</span></button>
        <div class="caso__corpo"><div><div class="caso__info"><dl>
          <div><dt>o que foi</dt><dd>${t(`faculdade.cases.${i}.texto`)}</dd></div>
          <div><dt>resultado</dt><dd>${t(`faculdade.cases.${i}.resultado`)}</dd></div>
          <div><dt>quem fez</dt><dd>${t(`faculdade.cases.${i}.equipe`)}</dd></div></dl>
          <div class="caso__imgs">${[c.capa, ...(c.imagens || [])].filter((x) => x && !vazio(x)).map((src) => `<button type="button" data-luz-caso="${i}" data-src="${esc(src)}"><img src="${esc(PREVIA[src] || src)}" alt="" loading="lazy" data-img="${src === c.capa ? `faculdade.cases.${i}.capa` : `faculdade.cases.${i}.imagens.${(c.imagens || []).indexOf(src)}`}"></button>`).join('') || `<div class="ph" data-img="faculdade.cases.${i}.capa"><span>[imagens do projeto]</span></div>`}</div>
        </div></div></div></div>`).join('')}</div>
    </div>
    <div class="painel" data-painel="trabalho" hidden><div class="trab"><div>${t('fora.trabalho.titulo', 'h3')}</div><div>${t('fora.trabalho.texto', 'p')}<ul>${O.trabalho.itens.map((x, i) => `<li>${t(`fora.trabalho.itens.${i}`)}</li>`).join('')}</ul></div></div></div>
    <div class="painel" data-painel="extras" hidden><div class="extras">${O.extras.itens.map((x, i) => `<article class="extra">${t(`fora.extras.itens.${i}.titulo`, 'b')}${t(`fora.extras.itens.${i}.texto`, 'p')}${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">ver ↗</a>` : ''}</article>`).join('')}</div></div>`;
  if (!$('.previa')) document.body.insertAdjacentHTML('beforeend', '<div class="previa" aria-hidden="true"><img alt=""></div>');

  $('.faq').innerHTML = `<div><span class="etq" style="color:var(--cinza)">11 — dúvidas</span>${t('faq_titulo', 'h2')}</div><div>${C.faq.map((f, i) => `<details><summary>${t(`faq.${i}.p`)}</summary>${t(`faq.${i}.r`, 'p')}</details>`).join('')}</div>`;

  $('.fecho').innerHTML = `<h2 data-k="fecho.titulo">${esc(C.fecho.titulo)}</h2>${t('fecho.texto', 'p')}
    <a class="btn" data-whats href="#contato"><i></i>${t('fecho.cta')}</a>
    <div class="fecho__mais"><button type="button" data-copiar>${t('fecho.email_rotulo')}</button>${['instagram', 'tiktok', 'linkedin'].filter((k) => !vazio(C.contato[k])).map((k) => `<a href="${esc(C.contato[k])}" target="_blank" rel="noopener">${k} ↗</a>`).join('')}</div>`;
  $$('[data-k]', $('.rodape')).forEach((el) => { el.textContent = pegar(el.dataset.k); });

  feeds();
  if (!editor.ativo) partirTitulos();
  ligarWhats(); surgir(); reels.ligar(); ligarFilmes(); cracha.ligar(); ilha.musica(); editor.marcar();
}
// feed do instagram automático (Behold.so ou qualquer JSON com posts)
const feedCache = {};
async function feeds() {
  for (const g of $$('.ig__grade[data-feed]')) {
    const url = g.dataset.feed; if (!url || vazio(url)) continue;
    try {
      const d = feedCache[url] || (feedCache[url] = await fetch(url).then((r) => r.json()));
      const posts = (Array.isArray(d) ? d : d.posts || d.data || []).slice(0, 6);
      if (!posts.length) continue;
      g.innerHTML = posts.map((x) => { const img = x.sizes?.medium?.mediaUrl || x.thumbnailUrl || x.thumbnail_url || x.mediaUrl || x.media_url; const link = x.permalink || '#'; return `<a href="${esc(link)}" target="_blank" rel="noopener" class="ig__post"><img src="${esc(img)}" alt="" loading="lazy"></a>`; }).join('');
    } catch {}
  }
}
// títulos entram palavra por palavra (fora do modo edição)
function partirTitulos() {
  $$('.cab h2').forEach((h) => { if (h.dataset.partido) return; h.dataset.partido = 1; const txt = h.textContent; h.innerHTML = txt.split(' ').map((w, i) => `<span class="pal" style="--p:${i}"><span>${esc(w)}</span></span>`).join(' '); });
}
function tituloComMarca(p, palavra) {
  const v = pegar(p) || ''; const i = v.toLowerCase().lastIndexOf(palavra);
  if (i < 0 || editor.ativo) return t(p);
  return `<span>${esc(v.slice(0, i))}<mark>${esc(v.slice(i, i + palavra.length))}</mark>${esc(v.slice(i + palavra.length))}</span>`;
}

function ligarWhats() {
  $$('[data-whats]').forEach((a) => {
    const url = whats(a.dataset.msg);
    const ig = C.contato?.direct || C.contato?.instagram;
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else if (ig && !vazio(ig)) { a.href = ig; a.target = '_blank'; a.rel = 'noopener'; } else { a.href = '#contato'; a.removeAttribute('target'); }
  });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-whats]'); if (!a || editor.ativo) return;
  if (!whats()) { aviso('o número do whats ainda não foi preenchido'); }
  const r = a.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 2, 18, 1.3);
});

/* ---------- aparecer ao rolar ---------- */
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
function surgir() { $$('[data-surge]:not(.visto), mark:not(.visto), [data-cab]:not(.visto), [data-revela]:not(.visto), .story h2').forEach((el) => { if (!el.closest('.keynote')) obs.observe(el); }); }

/* ================= SERVIÇOS: sanfona + sala ================= */
document.addEventListener('pointerover', (e) => { const c = e.target.closest('.cartao'); if (!c || TOQUE || innerWidth < 900) return; abrirCartao(c); });
document.addEventListener('focusin', (e) => { const c = e.target.closest('.cartao'); if (c) abrirCartao(c); });
function abrirCartao(c) { if (c.classList.contains('aberto')) return; $$('.cartao').forEach((x) => x.classList.toggle('aberto', x === c)); }
document.addEventListener('click', (e) => {
  const c = e.target.closest('.cartao'); if (!c || (editor.ativo && e.target.closest('[data-k],[data-img]'))) return;
  abrirSala(c.dataset.servico, e);
});
document.addEventListener('keydown', (e) => { const c = e.target.closest?.('.cartao'); if (c && (e.key === 'Enter' || e.key === ' ') && !e.target.isContentEditable) { e.preventDefault(); abrirSala(c.dataset.servico, e); } });

let salaAberta = null, foco = null;
const vistoCaso = new IntersectionObserver((es) => es.forEach((e) => { e.target.classList.toggle('visto', e.isIntersecting || e.target.classList.contains('visto')); e.target.querySelectorAll('video').forEach((v) => { if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }); }), { root: null, threshold: .08 });
function abrirSala(id, ev, historico = true) {
  const i = C.servicos.findIndex((s) => s.id === id); if (i < 0) return; const s = C.servicos[i];
  const sala = $('#sala'); foco = document.activeElement;
  const x = ev?.clientX ?? innerWidth / 2, y = ev?.clientY ?? innerHeight / 2;
  sala.style.setProperty('--x', x + 'px'); sala.style.setProperty('--y', y + 'px');
  const midia = (base, g, extra = '') => { const tem = g.src && !vazio(g.src); return tem ? `<button type="button" ${extra} aria-label="ver ${esc(g.legenda || '')}">${im(base + '.src', g.legenda, g.capa ? `poster="${esc(g.capa)}" preload="none"` : '').replace(' autoplay', '')}${ehVideo(g.src) ? '<span class="g__play" aria-hidden="true">▶</span>' : ''}</button>` : `<button type="button" tabindex="-1">${im(base + '.src', g.legenda)}</button>`; };
  const casos = (s.cases || []).map((c, ci) => {
    const itens = c.itens.map((g, j) => { const tem = g.src && !vazio(g.src); if (!tem && !editor.ativo) return ''; return `<figure class="cs__m${g.col ? ' c' + g.col : ''}" data-entra style="--ar:${esc(g.ar || '4/5')}">${midia(`servicos.${i}.cases.${ci}.itens.${j}`, g, `data-luz-cs="${ci}:${j}"`)}${g.legenda ? `<figcaption>${t(`servicos.${i}.cases.${ci}.itens.${j}.legenda`)}</figcaption>` : ''}</figure>`; }).join('');
    return `<article class="cs" id="cs-${ci}" style="--cc:${esc(c.cor || 'var(--verde)')}">
      <header class="cs__cab" data-entra>
        <span class="cs__n">${String(ci + 1).padStart(2, '0')}</span>
        <div class="cs__titulo">${t(`servicos.${i}.cases.${ci}.tipo`, 'span', 'etq')}${t(`servicos.${i}.cases.${ci}.nome`, 'h3', 'cs__nome')}</div>
        <div class="cs__info">${t(`servicos.${i}.cases.${ci}.texto`, 'p')}
          ${c.cores ? `<ul class="cs__cores" aria-label="paleta">${c.cores.map((h) => `<li style="--c:${esc(h)}"><i></i>${esc(h)}</li>`).join('')}</ul>` : ''}
          ${c.tipos ? `<p class="cs__tipos">${c.tipos.map(esc).join(' · ')}</p>` : ''}
          ${c.fiz ? `<ul class="cs__fiz">${c.fiz.map((f, k) => `<li>${t(`servicos.${i}.cases.${ci}.fiz.${k}`)}</li>`).join('')}</ul>` : ''}</div>
      </header>
      <div class="cs__grade">${itens}</div></article>`;
  }).join('');
  const indice = (s.cases || []).map((c, ci) => `<li><a href="#caso-${ci}" data-ir-cs="${ci}"><span>${String(ci + 1).padStart(2, '0')}</span>${esc(c.nome)}<em>${esc(c.tipo || '')}</em></a></li>`).join('');
  $('.sala__dentro', sala).innerHTML = `<div class="sala__topo"><span class="etq">${String(i + 1).padStart(2, '0')} / ${String(C.servicos.length).padStart(2, '0')} — serviço</span><button type="button" class="sala__fechar" data-fechar>fechar ✕</button></div>
    <div class="sala__grade"><div>
      <h2 id="sala-t" data-entra>${t(`servicos.${i}.nome`)}</h2>
      ${t(`servicos.${i}.frase`, 'p', 'sala__frase')}
      <div class="sala__btns" data-entra><button type="button" class="btn" data-orcamento data-servico="${esc(s.nome)}"><i></i>${s.id === 'eventos' ? 'consultar minha data' : 'pedir orçamento'}</button><a class="btn btn--linha" data-whats data-msg="${esc(s.msg)}" href="#contato">falar no whats</a></div>
      <h3 data-entra>pra quem é</h3><ul class="chips" data-entra>${s.para.map((p, j) => `<li>${t(`servicos.${i}.para.${j}`)}</li>`).join('')}</ul>
    </div><div class="sala__lado">
      ${s.id === 'fotografia' ? `<div class="sala__parede" data-entra>${parede()}</div>` : ''}
      ${indice ? `<nav class="sala__indice" data-entra aria-label="cases"><span class="etq">${s.cases.length} cases aqui dentro · toca pra ir</span><ol>${indice}</ol></nav>` : ''}
      <h3 data-entra>o que você recebe</h3><ol class="lista" data-entra>${s.recebe.map((p, j) => `<li>${t(`servicos.${i}.recebe.${j}`)}</li>`).join('')}</ol>
    </div></div>
    <div class="sala__cases">${casos}</div>
    <div class="sala__fim" data-entra><p>gostou do que viu?</p><strong>${esc(s.fim || 'bora fazer o seu?')}</strong><div class="sala__btns"><button type="button" class="btn" data-orcamento data-servico="${esc(s.nome)}"><i></i>${s.id === 'eventos' ? 'consultar minha data' : 'pedir orçamento'}</button><a class="btn btn--linha" data-whats data-msg="${esc(s.msg)}" href="#contato">falar no whats</a></div></div>`;
  sala.querySelectorAll('.cs').forEach((el) => vistoCaso.observe(el));
  sala.hidden = false; sala.classList.remove('fechando'); sala.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => sala.classList.add('abrindo')));
  lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  salaAberta = id; ligarWhats(); editor.marcar(); som.tocar('abre', { vol: .55 }); som.tocar('magia', { vol: .3 }); guia.esconder(); setTimeout(() => guia.chave('sala_' + id, { alvo: id === 'fotografia' ? '.sala__parede' : '.sala__btns .btn' }), 900);
  $('[data-fechar]', sala).focus({ preventScroll: true });
  if (historico) history.pushState({ sala: id }, '', '#' + id);
}
function fecharSala(historico = true) {
  if (!salaAberta) return; const sala = $('#sala');
  sala.classList.add('fechando'); sala.classList.remove('abrindo'); setTimeout(() => sala.classList.remove('sala--materia'), 520); salaAberta = null; som.tocar('vento', { vol: .45 });
  setTimeout(() => { sala.hidden = true; sala.classList.remove('fechando'); }, 520);
  lenis?.start(); document.documentElement.style.overflow = '';
  foco?.focus?.({ preventScroll: true });
  if (historico && history.state?.sala) history.back();
}
$('#sala').addEventListener('click', (e) => {
  if (e.target.closest('[data-fechar]')) fecharSala();
  const ir = e.target.closest('[data-ir-cs]'); if (ir) { e.preventDefault(); const alvo = $('#cs-' + ir.dataset.irCs); $('#sala').scrollTo({ top: alvo.offsetTop - 70, behavior: RM ? 'auto' : 'smooth' }); return; }
  const lc = e.target.closest('[data-luz-cs]'); if (lc && !editor.ativo) { const s = C.servicos.find((x) => x.id === salaAberta); const [ci, j] = lc.dataset.luzCs.split(':').map(Number); const its = s.cases[ci].itens.filter((g) => g.src && !vazio(g.src)); abrirLuz(its.map((g) => ({ src: g.src, leg: `${s.cases[ci].nome} · ${g.legenda || ''}` })), its.indexOf(s.cases[ci].itens[j])); return; }
  const b = e.target.closest('[data-luz-sala]'); if (b && !editor.ativo) { const s = C.servicos.find((x) => x.id === salaAberta); const fotos = s.galeria.filter((g) => g.src && !vazio(g.src)); const alvo = s.galeria[+b.dataset.luzSala]; abrirLuz(fotos.map((g) => ({ src: g.src, leg: g.legenda })), fotos.indexOf(alvo)); }
});
addEventListener('popstate', () => { if (salaAberta) fecharSala(false); else { const id = location.hash.slice(1); if (C.servicos?.some((s) => s.id === id)) abrirSala(id, null, false); } });

/* ================= LIGHTBOX ================= */
let luzLista = [], luzI = 0;
function abrirLuz(lista, i) { if (!lista.length) return; som.tocar('pop', { vol: .5 }); luzLista = lista; luzI = Math.max(0, i); const l = $('#luz'); l.hidden = false; mostrarLuz(); $('.luz__x', l).focus(); lenis?.stop(); }
function mostrarLuz() { const l = $('#luz'), x = luzLista[luzI]; const img = $('img', l); const vid = $('video', l); vid.pause();
  if (ehVideo(x.src)) { img.hidden = true; vid.hidden = false; vid.src = x.src; vid.play().catch(() => {}); } else { vid.hidden = true; vid.removeAttribute('src'); img.hidden = false; img.src = x.src; img.alt = x.leg || ''; } $('figcaption', l).textContent = `${x.leg || ''}  ·  ${luzI + 1}/${luzLista.length}`; img.animate([{ opacity: 0, scale: .97 }, { opacity: 1, scale: 1 }], { duration: 350, easing: 'cubic-bezier(.16,1,.3,1)' }); }
function fecharLuz() { const v = $('#luz video'); v.pause(); v.removeAttribute('src'); $('#luz').hidden = true; if (!salaAberta) lenis?.start(); }
const passa = (d) => { som.tocar('vento', { vol: .35 }); luzI = (luzI + d + luzLista.length) % luzLista.length; mostrarLuz(); };
$('#luz').addEventListener('click', (e) => { if (e.target.closest('.luz__x') || e.target === e.currentTarget) fecharLuz(); if (e.target.closest('.luz__ant')) passa(-1); if (e.target.closest('.luz__prox')) passa(1); });
let tx0 = null; $('#luz').addEventListener('pointerdown', (e) => (tx0 = e.clientX)); $('#luz').addEventListener('pointerup', (e) => { if (tx0 != null && Math.abs(e.clientX - tx0) > 50) passa(e.clientX < tx0 ? 1 : -1); tx0 = null; });
addEventListener('keydown', (e) => {
  if (!$('#luz').hidden) { if (e.key === 'Escape') fecharLuz(); if (e.key === 'ArrowRight') passa(1); if (e.key === 'ArrowLeft') passa(-1); return; }
  if (salaAberta && e.key === 'Escape') fecharSala();
});

/* ================= TRABALHOS: filtro com FLIP ================= */
document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-filtro]');
  if (f) {
    $$('[data-filtro]').forEach((b) => b.setAttribute('aria-pressed', b === f)); let k = 0;
    $$('.peca').forEach((p) => { const on = f.dataset.filtro === 'tudo' || p.dataset.tipo === f.dataset.filtro; p.classList.toggle('escondida', !on); p.classList.remove('entra'); if (on) { void p.offsetWidth; p.style.setProperty('--k', k++); p.classList.add('entra'); } });
    som.tocar('pop', { vol: .45 });
    return;
  }
  const p = e.target.closest('.peca'); if (p && !editor.ativo) {
    const vis = $$('.peca:not(.escondida)').map((x) => C.trabalhos.itens[+x.dataset.i]).filter((x) => x.src && !vazio(x.src));
    const alvo = C.trabalhos.itens[+p.dataset.i]; if (!alvo.src || vazio(alvo.src)) { aviso('esse espaço ainda tá esperando foto'); return; }
    abrirLuz(vis.map((x) => ({ src: x.src, leg: x.titulo })), vis.indexOf(alvo));
  }
  const lf = e.target.closest('[data-luz-foto]'); if (lf && !editor.ativo) { const l = C.fotos.itens.filter((x) => x.src && !vazio(x.src)); abrirLuz(l.map((x) => ({ src: x.src, leg: x.legenda })), l.indexOf(C.fotos.itens[+lf.dataset.luzFoto])); }
  const lc = e.target.closest('[data-luz-cs]'); if (lc && !editor.ativo) { const c = C.faculdade.cases[+lc.dataset.luzCaso]; const l = [c.capa, ...(c.imagens || [])].filter((x) => x && !vazio(x)); abrirLuz(l.map((src) => ({ src, leg: c.titulo })), l.indexOf(lc.dataset.src)); }
});

/* ================= REELS: carrossel curvo com mola ================= */
const reels = (() => {
  let caixa, cards = [], pos = 0, alvo = 0, vel = 0, vivo = false, arr = null, atual = -1;
  function ligar() {
    caixa = $('.reels'); if (!caixa) return; cards = $$('.reel', caixa); alvo = Math.min(alvo, cards.length - 1); pos = alvo;
    if (!caixa.dataset.ok) {
      caixa.dataset.ok = 1;
      new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) requestAnimationFrame(laco); }).observe(caixa);
      caixa.addEventListener('pointerdown', (e) => { if (editor.ativo) return; arr = { x: e.clientX, a: alvo, t: performance.now(), mov: 0 }; caixa.setPointerCapture(e.pointerId); });
      caixa.addEventListener('pointermove', (e) => { if (!arr) return; const dx = e.clientX - arr.x; arr.mov = Math.max(arr.mov, Math.abs(dx)); if (arr.mov > 6) caixa.classList.add('arrastando'); alvo = clamp(arr.a - dx / passo(), -.4, cards.length - .6); });
      const solta = (e) => { if (!arr) return; caixa.classList.remove('arrastando');
        if (arr.mov < 6) { const c = e.target.closest?.('.reel') || document.elementFromPoint(e.clientX, e.clientY)?.closest('.reel'); if (c) alvo = +c.dataset.i; }
        alvo = clamp(Math.round(alvo), 0, cards.length - 1); arr = null; };
      caixa.addEventListener('pointerup', solta); caixa.addEventListener('pointercancel', solta);
      caixa.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { ir(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { ir(-1); e.preventDefault(); } });
      caixa.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) { e.preventDefault(); clearTimeout(caixa._w); alvo = clamp(alvo + e.deltaX / 400, 0, cards.length - 1); caixa._w = setTimeout(() => (alvo = Math.round(alvo)), 120); } }, { passive: false });
    }
    requestAnimationFrame(laco);
  }
  const passo = () => (cards[0]?.offsetWidth || 260) * .82;
  function ir(d) { alvo = clamp(Math.round(alvo) + d, 0, cards.length - 1); }
  function laco() {
    if (!caixa?.isConnected) return;
    vel += (alvo - pos) * .09; vel *= .72; pos += vel; if (RM) pos = alvo;
    const p = passo();
    cards.forEach((c, i) => {
      const o = i - pos, a = Math.abs(o);
      c.style.transform = `translate3d(${o * p}px, ${Math.min(a, 4) ** 2 * 9}px, ${-a * 130}px) rotateY(${clamp(-o * 22, -60, 60)}deg) scale(${1 - Math.min(a, 3) * .05})`;
      c.style.zIndex = 100 - Math.round(a * 10); c.style.opacity = a > 3.6 ? 0 : 1 - Math.max(0, a - 2.6) * .8;
    });
    const r = Math.round(pos);
    if (r !== atual) { if (atual >= 0) som.tocar('tique', { vol: .4 }); atual = r; cards.forEach((c, i) => { c.classList.toggle('atual', i === r); const v = $('video', c); if (v) { if (i === r && vivo) v.play().catch(() => {}); else v.pause(); } }); }
    if (vivo || Math.abs(vel) > .001) requestAnimationFrame(laco);
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-reel]'); if (b) { ir(+b.dataset.reel); if (!vivo) requestAnimationFrame(laco); } });
  return { ligar };
})();

/* ================= FACULDADE: índice + prévia + navegador ================= */
document.addEventListener('click', (e) => {
  const b = e.target.closest('.caso__btn'); if (b) $('.previa')?.classList.remove('mostra'); if (b && !(editor.ativo && e.target.closest('[data-k]'))) { const c = b.parentElement; const ab = !c.classList.contains('aberto'); c.classList.toggle('aberto', ab); b.setAttribute('aria-expanded', ab); }
  const a = e.target.closest('[data-site]'); if (a) site(+a.dataset.site);
});
if (!TOQUE) {
  let px = 0, py = 0, cx = 0, cy = 0, on = false;
  document.addEventListener('pointermove', (e) => {
    px = e.clientX; py = e.clientY; const b = e.target.closest?.('.caso__btn'); const pv = $('.previa'); if (!pv) return;
    const capa = b?.dataset.capa; const mostrar = b && capa && !vazio(capa) && !b.parentElement.classList.contains('aberto');
    if (mostrar && $('img', pv).getAttribute('src') !== capa) $('img', pv).src = capa;
    pv.classList.toggle('mostra', !!mostrar);
    if (!on) { on = true; (function seg() { cx += (px - cx) * .15; cy += (py - cy) * .15; pv.style.translate = `${cx + 24}px ${cy - 110}px`; requestAnimationFrame(seg); })(); }
  });
}
function site(i) {
  const F = C.faculdade; const s = F.sites?.[i]; const tela = $('.navegador__tela'); if (!s || !tela) return;
  $$('[data-site]').forEach((b) => b.setAttribute('aria-selected', +b.dataset.site === i));
  $('[data-credito]').textContent = s.credito;
  const abrir = $('[data-abrir]'); abrir.hidden = !s.url; if (s.url) abrir.href = s.url;
  if (!s.url) { tela.innerHTML = `<div class="ph"><span>[link do site ainda não preenchido]</span></div>`; return; }
  const vw = tela.clientWidth < 600 ? 390 : 1440; const k = tela.clientWidth / vw;
  tela.innerHTML = `<iframe src="${esc(s.url)}" title="${esc(s.nome)}" loading="lazy" style="width:${vw}px;height:${tela.clientHeight / k}px;transform:scale(${k})"></iframe>`;
}

/* ================= CONTATO ================= */
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copiar]'); if (!b || editor.ativo) return;
  const email = C.contato.email; if (vazio(email)) { aviso('o e-mail ainda não foi preenchido'); return; }
  try { await navigator.clipboard.writeText(email); aviso('e-mail copiado: ' + email); } catch { aviso(email); }
});

/* ================= RODAPÉ: fadas na caixa ================= */
function caixaFisica() {
  const caixa = $('.caixa'), cv = $('canvas', caixa), cx = cv.getContext('2d');
  const nomes = ['fada-verde', 'fada-rosa', 'sol-amarelo', 'sol-roxo', 'morcego', 'estrela-03', 'estrela-07', 'estrela-09', 'estrela-12', 'estrela-05'];
  const tam = { 'fada-verde': .26, 'fada-rosa': .23, 'sol-amarelo': .12, 'sol-roxo': .17, morcego: .2 };
  const imgs = {}; nomes.forEach((n) => { const i = new Image(); i.src = `media/logo/${n}.webp`; imgs[n] = i; });
  let w = 0, h = 0, dpr = 1, corpos = [], vivo = false, arr = null, antes = 0;
  const medir = () => { dpr = Math.min(2, devicePixelRatio || 1); w = caixa.clientWidth; h = caixa.clientHeight; cv.width = w * dpr; cv.height = h * dpr; };
  medir(); new ResizeObserver(medir).observe(caixa);
  const el = (n) => MAPA.el.find((e) => e.id === n);
  const novo = (n, x, y) => { const m = el(n); const base = Math.min(w, 1000) * (tam[n] || .07); const ar = (m.w * MAPA.w) / (m.h * MAPA.h); const bw = ar >= 1 ? base : base * ar, bh = ar >= 1 ? base / ar : base; return { n, x, y, vx: (Math.random() - .5) * 300, vy: 0, a: (Math.random() - .5), va: 0, w: bw, h: bh, r: Math.max(bw, bh) * .42 }; };
  new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) { if (!corpos.length) corpos = nomes.map((n, i) => novo(n, w * (.12 + (i % 5) * .19), -60 - i * 60)); antes = 0; requestAnimationFrame(laco); } }, { threshold: .2 }).observe(caixa);
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', (e) => { const [x, y] = pos(e); const c = [...corpos].reverse().find((c) => Math.hypot(c.x - x, c.y - y) < c.r); if (!c) { faiscas.soltar(e.clientX, e.clientY, 10); return; } arr = { c, x, y, t: performance.now(), vx: 0, vy: 0 }; cv.setPointerCapture(e.pointerId); som.tocar('pop', { vol: .4 }); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', (e) => { if (!arr) return; const [x, y] = pos(e); const agora = performance.now(), dt = Math.max(1, agora - arr.t) / 1000; arr.vx = (x - arr.x) / dt; arr.vy = (y - arr.y) / dt; arr.c.x = x; arr.c.y = y; arr.x = x; arr.y = y; arr.t = agora; });
  const solta = () => { if (!arr) return; if (Math.hypot(arr.vx, arr.vy) > 600) som.tocar('voo', { vol: .4 }); arr.c.vx = clamp(arr.vx, -2500, 2500); arr.c.vy = clamp(arr.vy, -2500, 2500); arr.c.va = arr.vx / 400; arr = null; cv.style.cursor = ''; };
  cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
  function laco(agora) {
    if (!vivo) return;
    const dt = Math.min(.033, (agora - (antes || agora)) / 1000); antes = agora; const sub = 3, hdt = dt / sub;
    for (let s = 0; s < sub; s++) {
      for (const c of corpos) { if (arr && arr.c === c) continue; c.vy += 1900 * hdt; c.x += c.vx * hdt; c.y += c.vy * hdt; c.a += c.va * hdt; c.va *= .995;
        if (c.y + c.r > h) { c.y = h - c.r; c.vy *= -.42; c.vx *= .93; c.va = c.vx / 260; }
        if (c.x - c.r < 0) { c.x = c.r; c.vx *= -.55; } if (c.x + c.r > w) { c.x = w - c.r; c.vx *= -.55; } }
      for (let i = 0; i < corpos.length; i++) for (let j = i + 1; j < corpos.length; j++) { const a = corpos[i], b = corpos[j]; const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || .01, m = a.r + b.r;
        if (d < m) { const nx = dx / d, ny = dy / d, o = (m - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const j2 = -1.35 * rv / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny; } } }
    }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    for (const c of corpos) { const i = imgs[c.n]; if (!i.complete) continue; cx.save(); cx.translate(c.x, c.y); cx.rotate(c.a); cx.drawImage(i, -c.w / 2, -c.h / 2, c.w, c.h); cx.restore(); }
    requestAnimationFrame(laco);
  }
}

/* ================= ROLAGEM ================= */
function rolagem() {
  const palco = $('#palco'), flutua = $('.flutua'), trilho = () => $('.letreiro__trilho');
  let x = 0, ultimo = performance.now();
  const links = $$('.ilha__links a'); const secoes = () => $$('[data-fala]');
  function aoRolar() {
    const y = scrollY, H = innerHeight; $('.previa')?.classList.remove('mostra');
    keynote.atualizar();
    let s = 'inicio'; secoes().forEach((x) => { if (!x.hidden && x.getBoundingClientRect().top < H * .45) s = x.dataset.fala; }); ilha.secao(s);
    const sob = document.elementFromPoint(innerWidth / 2, 40); document.body.classList.toggle('escuro-ativo', !!sob?.closest?.('.escuro, .keynote'));
    const p = clamp(y / H, 0, 1);
    if (!RM) { palco.style.transform = `translateY(${(-p * 90).toFixed(1)}px) scale(${(1 - p * .14).toFixed(3)})`; palco.style.opacity = (1 - p * .7).toFixed(3); }
    const fecho = $('.fecho')?.getBoundingClientRect();
    flutua.classList.toggle('mostra', y > H * .9 && !(fecho && fecho.top < H && fecho.bottom > 0) && !salaAberta);
    $$('.passo').forEach((el, i, arr) => { const prox = arr[i + 1]; if (!prox) return; const topo = 90 + i * 18; const r = el.getBoundingClientRect(); const pr = prox.getBoundingClientRect(); const k = clamp(1 - (pr.top - topo) / r.height, 0, 1); el.style.scale = (1 - k * .05).toFixed(4); el.style.filter = `brightness(${(1 - k * .12).toFixed(3)})`; });
    let ativo = null; links.forEach((a) => { const s = $(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < H * .4) ativo = a; }); links.forEach((a) => a.classList.toggle('ativo', a === ativo));
  }
  (function letreiro(agora) {
    const dt = Math.min(50, agora - ultimo); ultimo = agora; const tr = trilho();
    if (tr && !RM) { const v = lenis ? lenis.velocity : 0; x -= (0.05 + Math.abs(v) * .05) * dt * (v < 0 ? -1 : 1); const um = tr.scrollWidth / 3; if (x < -um) x += um; if (x > 0) x -= um; tr.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; }
    requestAnimationFrame(letreiro);
  })(performance.now());
  addEventListener('scroll', aoRolar, { passive: true }); addEventListener('resize', aoRolar); aoRolar();
}

/* ================= MENU CELULAR ================= */
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a?.hasAttribute('data-sem-link')) { e.preventDefault(); aviso('o link desse perfil ainda não foi preenchido'); return; } if (!a || a.hasAttribute('data-whats') && whats()) return; const alvo = a.getAttribute('href'); if (alvo.length < 2 || editor.ativo) return; const el = $(alvo); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }); });

/* ================= EDITOR ================= */
const SENHA = '15028022d1dfe1b8f067ac5d47398fedff3ba7fe4de703d3bf683b3959cf7f20';
async function hash(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('delulu:' + t)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
function pedirSenha() {
  return new Promise((ok) => {
    if (sessionStorage.getItem('delulu-ed') === '1') return ok(true);
    const d = document.createElement('div'); d.className = 'orc'; d.innerHTML = `<form class="orc__caixa" style="max-width:380px"><span class="etq" style="color:var(--cinza)">área do Harley</span><h3>senha, meu bem?</h3><input type="password" inputmode="numeric" autocomplete="off" required><div class="orc__nav"><button type="button" class="btn btn--linha" data-x>cancelar</button><button class="btn"><i></i>entrar</button></div></form>`;
    document.body.append(d); const i = $('input', d); i.focus();
    $('[data-x]', d).onclick = () => { d.remove(); ok(false); };
    $('form', d).onsubmit = async (e) => { e.preventDefault(); if (await hash(i.value) === SENHA) { sessionStorage.setItem('delulu-ed', '1'); d.remove(); ok(true); } else { i.value = ''; $('.orc__caixa', d).animate([{ translate: '-8px 0' }, { translate: '8px 0' }, { translate: '0 0' }], { duration: 300 }); som.tocar('vento', { vol: .4 }); } };
  });
}
async function abrirEditor() {
  if (editor.ativo) return;
  if (!(await pedirSenha())) { if (location.hash === '#editar') history.replaceState(null, '', location.pathname); return; }
  const { ligar } = await import('./editor.js');
  ligar({ editor, previa: (k, u) => { PREVIA[k] = u; }, C: () => C, setC: (n) => { C = n; }, pegar, por, render: () => { render(); }, salvarRascunho: () => localStorage.setItem(RASCUNHO, JSON.stringify({ base: BASE, atual: C })), RASCUNHO, aviso, base: () => BASE, setBase: (b) => { BASE = b; }, mesclar });
  render();
}
addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); abrirEditor(); } });
let cliques = 0; $('.rodape__morcego').addEventListener('click', (e) => { cliques++; clearTimeout(cliques.t); setTimeout(() => (cliques = 0), 700); const r = e.currentTarget.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top, 8); if (cliques >= 3) { cliques = 0; abrirEditor(); } });

/* ================= KEYNOTE (apresentação rolando, estilo Apple) ================= */
const keynote = (() => {
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const suave = (x) => x * x * (3 - 2 * x);
  let ultimoVerbo = -1, avisos = {};
  function atualizar() {
    const k = $('.keynote'); if (!k) return; const r = k.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = clamp(-r.top / (r.height - innerHeight), 0, 1);
    const q = (s) => $(s, k);
    q('.kn__progresso i').style.transform = `scaleX(${p})`;
    // 1. "oi."
    const oiIn = suave(seg(p, 0, .05)), oiOut = suave(seg(p, .08, .16));
    Object.assign(q('.kn--oi').style, { opacity: oiIn * (1 - oiOut), transform: `scale(${(.85 + oiIn * .15 + oiOut * .6).toFixed(3)})`, filter: `blur(${(oiOut * 14).toFixed(1)}px)` });
    // 2. foto cresce até ocupar a tela
    const f = q('.kn__foto'); const cobre = 1;
    const fIn = suave(seg(p, .12, .2)), fGrow = suave(seg(p, .2, .4));
    const esc_ = .55 + fIn * .2 + fGrow * .25;
    f.style.opacity = fIn; f.style.transform = `scale(${esc_.toFixed(4)})`; f.style.borderRadius = `${(40 - fGrow * 12) / esc_}px`;
    $('img', f) && ($('img', f).style.transform = `scale(${(1.12 - fGrow * .12 + seg(p, .4, .9) * .06).toFixed(3)})`);
    // 3. nome com gradiente
    const nIn = suave(seg(p, .2, .27)), nOut = suave(seg(p, .38, .44));
    const nome = q('.kn--nome'); nome.style.opacity = nIn * (1 - nOut); nome.style.transform = `translateY(${((1 - nIn) * 60 - nOut * 60).toFixed(1)}px)`;
    const kn = q('.kn__nome'); if (kn) kn.style.backgroundPosition = `${(100 - seg(p, .2, .44) * 100).toFixed(1)}% 0`;
    // 4. verbos, um de cada vez
    const vs = $$('.kn__verbo', k); const v0 = .44, v1 = .74, passo = (v1 - v0) / vs.length;
    let atual = -1;
    vs.forEach((v, i) => { const a = v0 + i * passo; const ent = suave(seg(p, a, a + passo * .3)), sai = suave(seg(p, a + passo * .75, a + passo)); const o = ent * (1 - sai); if (o > .5) atual = i;
      v.style.opacity = o; v.style.transform = `translateY(${((1 - ent) * 50 - sai * 50).toFixed(1)}px)`; v.style.filter = `blur(${((1 - ent) * 8 + sai * 8).toFixed(1)}px)`; });
    if (atual !== ultimoVerbo && atual >= 0) som.tocar('passa', { vol: .5, rate: 1 + atual * .1 }); ultimoVerbo = atual;
    // 5. escurece a foto e entra o fecho
    const fimIn = suave(seg(p, .78, .86)), fimOut = 0;
    f.style.filter = `brightness(${(1 - fimIn * .78).toFixed(3)})`;
    const fim = q('.kn--fim'); fim.style.opacity = fimIn * (1 - fimOut); fim.style.transform = `scale(${(.94 + fimIn * .06).toFixed(3)})`;
    q('.kn--fim mark')?.classList.toggle('visto', fimIn > .6);
    if (fimIn > .6 && !avisos.fim) { avisos.fim = 1; som.tocar('brilho', { vol: .5 }); }
    if (p > .97 && !avisos.musica) { avisos.musica = 1; setTimeout(() => ilha.perguntar(), 600); }
    // 6. luz vazando e legenda
    q('.kn__luz').style.transform = `translateX(${(-60 + p * 160).toFixed(1)}%) rotate(18deg)`; q('.kn__luz').style.opacity = (seg(p, .15, .3) * (1 - seg(p, .85, 1)) * .7).toFixed(3);
    q('.kn__raios').style.opacity = (seg(p, .14, .3) * (1 - seg(p, .7, .85)) * .9).toFixed(3); q('.kn__raios').style.rotate = `${(p * 40 - 10).toFixed(1)}deg`;
    const lg = q('.kn__legenda'); if (lg) lg.style.opacity = suave(seg(p, .3, .4)) * (1 - suave(seg(p, .74, .8)));
  }
  return { atualizar };
})();

/* ================= TROFÉUS: vira e explode ================= */
function explodir(el) {
  const r = el.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height * .4;
  faiscas.confete(x, y, 90); faiscas.fumaca(x, y + 40, 14); faiscas.soltar(x, y, 30, 2);
  som.tocar('boom', { vol: .55, gap: 0 }); som.tocar('confete', { vol: .7, gap: 0 }); setTimeout(() => som.tocar('parabens', { vol: .4 }), 120);
  if (!RM) document.body.animate([{ translate: '0 0' }, { translate: '-4px 3px' }, { translate: '4px -2px' }, { translate: '-2px 1px' }, { translate: '0 0' }], { duration: 380 });
}
document.addEventListener('click', (e) => { const tr = e.target.closest('.trof'); if (!tr || e.target.closest('a') || (editor.ativo && e.target.closest('[data-k]'))) return; const v = !tr.classList.contains('virado'); tr.classList.toggle('virado', v); tr.setAttribute('aria-pressed', v); if (v) { explodir(tr); guia.chave('trofeu_clicou'); setTimeout(() => abrirMateria(+tr.dataset.trof, e), 750); } else som.tocar('vento', { vol: .4 }); });
function abrirMateria(i, ev) {
  const x = C.trofeus.itens[i]; const sala = $('#sala'); foco = document.activeElement;
  sala.style.setProperty('--x', (ev?.clientX ?? innerWidth / 2) + 'px'); sala.style.setProperty('--y', (ev?.clientY ?? innerHeight / 2) + 'px');
  $('.sala__dentro', sala).innerHTML = `<div class="sala__topo"><span class="etq">${esc(x.ano)} — ${esc(x.onde)}</span><button type="button" class="sala__fechar" data-fechar>fechar ✕</button></div>
    <article class="materia" style="--c:${esc(x.cor)}"><div class="materia__foto" data-entra>${x.foto && !vazio(x.foto) ? `<img src="${esc(x.foto)}" alt="" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph',innerHTML:'<span>[foto da matéria]</span>'}))">` : '<div class="ph"><span>[foto da matéria]</span></div>'}</div>
      <div class="materia__txt" data-entra><span class="materia__selo">✦ ${esc(x.onde)}</span><h2 id="sala-t">${t(`trofeus.itens.${i}.titulo`)}</h2>${t(`trofeus.itens.${i}.texto`, 'p')}${x.link && !vazio(x.link) ? `<a class="btn" href="${esc(x.link)}" target="_blank" rel="noopener"><i></i>ler a matéria completa ↗</a>` : ''}</div></article>`;
  sala.hidden = false; sala.classList.remove('fechando'); sala.classList.add('sala--materia'); sala.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => sala.classList.add('abrindo')));
  lenis?.stop(); document.documentElement.style.overflow = 'hidden'; salaAberta = 'materia'; som.tocar('abre', { vol: .5 });
  history.pushState({ sala: 'materia' }, '', '#trofeus'); editor.marcar();
}
document.addEventListener('keydown', (e) => { const tr = e.target.closest?.('.trof'); if (tr && (e.key === 'Enter' || e.key === ' ') && !e.target.isContentEditable) { e.preventDefault(); tr.click(); } });

/* ================= FADA MADRINHA: voa pela tela, aponta com a varinha e guia ================= */
const guia = (() => {
  const raiz = $('.madrinha'), corpo = $('.madrinha__corpo'), balao = $('.madrinha__balao'), fala = $('.madrinha__fala'), ops = $('.madrinha__opcoes'), varinha = $('.madrinha__varinha'), holo = $('.holofote');
  const ditas = new Set(); let timer = null, digitando = null, menuAberto = false, audio = null;
  const W = () => corpo.offsetWidth || 110;
  const casa = () => ({ x: 14, y: innerHeight - W() * .75 - (innerWidth < 560 ? 20 : 24) });
  let p = { x: -160, y: innerHeight * .4 }, v = { x: 0, y: 0 }, alvoPos = casa(), alvoEl = null, ate = 0, ultimaFala = performance.now(), passeando = false;
  function voar(x, y) { alvoPos = { x: clamp(x, 6, innerWidth - W() - 6), y: clamp(y, 70, innerHeight - W() * .8) }; }
  function laco(ms) {
    const s = ms / 1000;
    if (alvoEl) {
      const r = alvoEl.getBoundingClientRect(); const visivel = r.bottom > 60 && r.top < innerHeight - 40 && r.width > 0;
      if (!visivel || ms > ate) soltar();
      else {
        const dir = r.left + r.width / 2 > innerWidth / 2 ? -1 : 1; // fica do lado com mais espaço
        const fx = dir === 1 ? r.right + 12 : r.left - W() - 12; const fy = r.top + r.height / 2 - W() * .55;
        voar(fx < 6 || fx > innerWidth - W() - 6 ? r.left + r.width / 2 - W() / 2 : fx, fx < 6 || fx > innerWidth - W() - 6 ? r.top - W() * .9 : fy);
        const cx = p.x + W() * .15, cy = p.y + W() * .55; const ang = Math.atan2(r.top + r.height / 2 - cy, r.left + r.width / 2 - cx) * 180 / Math.PI;
        varinha.style.rotate = `${ang + 45}deg`;
        Object.assign(holo.style, { left: r.left - 8 + 'px', top: r.top - 8 + 'px', width: r.width + 16 + 'px', height: r.height + 16 + 'px' });
      }
    }
    if (!RM) { v.x += (alvoPos.x - p.x) * .018; v.y += (alvoPos.y - p.y) * .018; v.x *= .86; v.y *= .86; } else { v.x = alvoPos.x - p.x; v.y = alvoPos.y - p.y; }
    p.x += v.x; p.y += v.y;
    const vel = Math.hypot(v.x, v.y);
    if (Math.abs(v.x) > .6) raiz.classList.toggle('virada', v.x > 0);
    if (!RM && (vel > 2.2 || Math.random() < .06)) faiscas.rastro(p.x + W() * .5 + (Math.random() - .5) * 20, p.y + W() * .6, vel > 2.2 ? CORES[(Math.random() * 5) | 0] : '#FFE45C');
    const bate = RM ? 0 : Math.sin(s * (vel > 1 ? 26 : 9)) * (vel > 1 ? .06 : .03), boia = RM ? 0 : Math.sin(s * 2.1) * 6, inc = clamp(v.x * 1.4, -18, 18);
    raiz.style.transform = `translate(${p.x.toFixed(1)}px,${(p.y + boia).toFixed(1)}px)`;
    corpo.style.transform = `rotate(${inc.toFixed(1)}deg) scale(1, ${(1 + bate).toFixed(3)})`;
    const esq = p.x > innerWidth * .55; raiz.classList.toggle('balao-esq', esq);
    if (!balao.hidden) { const bw = balao.offsetWidth; const quer = esq ? p.x - bw + W() * .2 : p.x + W() * .85; balao.style.left = (clamp(quer, 10, innerWidth - bw - 10) - p.x).toFixed(0) + 'px'; }
    raiz.classList.toggle('balao-baixo', p.y < 220);
    // passeio quando ninguém fala com ela faz tempo
    if (!alvoEl && !menuAberto && balao.hidden && !passeando && ms - ultimaFala > 28000 && innerWidth > 760 && !RM) passear();
    requestAnimationFrame(laco);
  }
  function passear() { passeando = true; ultimaFala = performance.now(); const pts = [[innerWidth * .3, innerHeight * .25], [innerWidth * .7, innerHeight * .2], [innerWidth * .85, innerHeight * .6]]; let i = 0;
    const prox = () => { if (alvoEl || menuAberto) { passeando = false; return; } if (i < pts.length) { voar(...pts[i++]); setTimeout(prox, 1400); } else { voar(casa().x, casa().y); passeando = false; } }; prox(); som.tocar('voo', { vol: .2 }); }
  function apontar(el, ms = 6500) { if (!el) return; alvoEl = el; ate = performance.now() + ms; raiz.classList.add('apontando'); holo.classList.add('on'); }
  function soltar() { alvoEl = null; raiz.classList.remove('apontando'); holo.classList.remove('on'); const c = casa(); voar(c.x, c.y); }
  function mostrar(txt, { fica = false, chave: k = null } = {}) {
    if (!document.body.classList.contains('guia')) return;
    ultimaFala = performance.now();
    balao.hidden = false; clearTimeout(timer); clearInterval(digitando);
    som.tocar('fala', { vol: .45 }); som.tocar('fada', { vol: .25 });
    falarAlto(txt, k);
    if (RM) fala.textContent = txt; else { let i = 0; fala.innerHTML = '<span class="cursor"></span>'; digitando = setInterval(() => { i += 2; fala.innerHTML = esc(txt.slice(0, i)) + (i < txt.length ? '<span class="cursor"></span>' : ''); if (i >= txt.length) clearInterval(digitando); }, 26); }
    if (!fica) timer = setTimeout(esconder, duracao(txt) + 1800);
  }
  function falarAlto(txt, chave) {
    audio?.pause(); voz.calar(); if (!som.ligado) return;
    const arq = chave && C.fada?.audios?.[chave];
    const temGravadas = Object.values(C.fada?.audios || {}).some((x) => x && !vazio(x));
    if (!(arq && !vazio(arq)) && temGravadas) return; // sem gravação dessa fala: só a legenda, nada de voz robótica
    if (arq && !vazio(arq)) { audio = new Audio(arq); audio.onplay = () => som.abaixar(.03); audio.onended = () => som.abaixar(.09); audio.play().catch(() => voz.falar(txt)); }
    else voz.falar(txt);
  }
  function esconder() { if (menuAberto) return; balao.hidden = true; }
  let fila = [], filaT = null;
  function duracao(txt) { return Math.max(4200, txt.length * 68); }
  const QUIETA = 'delulu-lulu-quieta', VISTAS = 'delulu-lulu-vistas';
  const lembrar = (() => { try { return new Set(JSON.parse(localStorage.getItem(VISTAS) || '[]')); } catch { return new Set(); } })();
  const guardar = (sec) => { lembrar.add(sec); try { localStorage.setItem(VISTAS, JSON.stringify([...lembrar])); } catch {} };
  const quieta = () => localStorage.getItem(QUIETA) === '1';
  const unicas = new Set(); // falas de evento: uma vez por visita
  function chave(k, { alvo, escopo, sempre = false } = {}) {
    if (/^orcamento_/.test(k) && innerWidth < 760) return 0; // no celular o balão cobriria o botão do whats
    if (!sempre && /^(sala_|trofeu_|orcamento_|parado)/.test(k)) { if (unicas.has(k) || quieta()) return 0; unicas.add(k); }
    const txt = C.fada?.falas?.[k]; if (!txt || vazio(txt)) return 0;
    const sel = alvo || C.fada.alvos?.[k]; const el = sel ? $(sel, escopo || document) : null;
    if (el) apontar(el, duracao(txt) + 800); else soltar();
    mostrar(txt, { chave: k }); return duracao(txt);
  }
  function tocarFila() { clearTimeout(filaT); const k = fila.shift(); if (!k) return; const d = chave(k.k, { escopo: k.escopo }); if (fila.length) filaT = setTimeout(tocarFila, d + 400); }
  function falar(secao) {
    if (ditas.has(secao) || menuAberto || quieta() || !$('#orc').hidden || salaAberta) return;
    if (lenis && Math.abs(lenis.velocity) > 1.2) { setTimeout(() => { const s = $(`[data-fala="${secao}"]`)?.getBoundingClientRect(); if (s && s.top < innerHeight * .7 && s.bottom > innerHeight * .3) falar(secao); }, 450); return; }
    ditas.add(secao);
    if (lembrar.has(secao) && secao !== 'contato') return; // já explicou isso numa visita anterior
    guardar(secao);
    if (secao === 'inicio' && visitas > 1) { setTimeout(menu, 600); return; } // quem voltou vai direto pro "o que você quer?" 
    const seq = C.fada?.sequencias?.[secao] || [secao]; const escopo = $(`[data-fala="${secao}"]`);
    fila = seq.map((k) => ({ k, escopo })); tocarFila();
  }
  let visitas = 1; try { visitas = +(localStorage.getItem('delulu-visitas') || 0) + 1; localStorage.setItem('delulu-visitas', visitas); } catch {}
  // "tá aí ainda?" depois de um tempo sem mexer
  let quieto = performance.now(), avisouParado = 0;
  ['pointermove', 'scroll', 'keydown', 'touchstart'].forEach((ev) => addEventListener(ev, () => (quieto = performance.now()), { passive: true }));
  setInterval(() => { const agora = performance.now(); if (document.body.classList.contains('guia') && !menuAberto && balao.hidden && agora - quieto > 45000 && agora - avisouParado > 120000) { avisouParado = agora; const c = casa(); voar(c.x + 30, c.y - 40); chave('parado'); } }, 5000);
  function menu() {
    menuAberto = true; ops.hidden = false; soltar();
    ops.innerHTML = C.fada.opcoes.map((o, i) => `<button type="button" data-op="${i}">${esc(o.rotulo)}</button>`).join('');
    const c = casa(); voar(c.x + 10, c.y - 30); clearTimeout(filaT); fila = []; mostrar(C.fada.falas.menu || C.fada.pergunta, { fica: true, chave: 'menu' });
  }
  function fechar() { menuAberto = false; ops.hidden = true; balao.hidden = true; voz.calar(); audio?.pause(); }
  corpo.addEventListener('click', (e) => { const r = corpo.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 3, 20, 1.3); som.tocar('fada', { vol: .5 }); corpo.animate([{ scale: '1' }, { scale: '1.2' }, { scale: '1' }], { duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)' }); menuAberto ? fechar() : menu(); });
  $('.madrinha__perg').addEventListener('click', menu);
  const shh = $('.madrinha__shh'); const rotShh = () => (shh.textContent = quieta() ? 'Lulu, volta!' : 'shh, Lulu');
  rotShh(); shh.addEventListener('click', () => { const q = !quieta(); localStorage.setItem(QUIETA, q ? '1' : '0'); rotShh(); fechar(); soltar(); audio?.pause(); voz.calar(); aviso(q ? 'a Lulu vai ficar quietinha. clica nela quando precisar' : 'a Lulu voltou ✦'); });
  $('.madrinha__x').addEventListener('click', () => { fechar(); soltar(); });
  ops.addEventListener('click', (e) => {
    const b = e.target.closest('[data-op]'); if (!b) return; const o = C.fada.opcoes[+b.dataset.op]; const [tipo, alvo] = o.acao.split(':');
    fechar(); som.tocar('magia', { vol: .5 });
    if (o.resposta && tipo !== 'orcamento') setTimeout(() => chave(o.resposta), 900);
    if (tipo === 'orcamento') orcamento.abrir();
    if (tipo === 'whats') { const url = whats(); if (url) open(url, '_blank', 'noopener'); else { aviso('o número do whats ainda não foi preenchido'); ir('#contato'); } }
    if (tipo === 'ir') ir(alvo);
  });
  addEventListener('resize', () => { if (!alvoEl) { const c = casa(); voar(c.x, c.y); } });
  const obsF = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) falar(e.target.dataset.fala); }), { threshold: .3 });
  requestAnimationFrame(laco);
  return { falar, chave, ligar: () => $$('[data-fala]').forEach((s) => obsF.observe(s)), esconder: () => { clearTimeout(filaT); fila = []; fechar(); soltar(); }, dizer: (txt) => mostrar(txt), apontar };
})();
function ir(alvo) { const el = $(alvo); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: 'smooth' }); }

/* ================= ORÇAMENTO GUIADO → WHATSAPP (+ planilha opcional) ================= */
const orcamento = (() => {
  const caixa = $('.orc__caixa'), dlg = $('#orc'); let passo = 0, resp = {};
  const ehEvento = () => /evento/.test(resp.servico || '');
  const ramo = () => { const v = resp.servico || ''; return /evento/.test(v) ? 'evento' : /social/.test(v) ? 'social' : /logo/.test(v) ? 'logo' : /convite/.test(v) ? 'convite' : /publicit/.test(v) ? 'publi' : 'outro'; };
  const perguntas = () => C.orcamento.perguntas.filter((q) => !q.so || q.so.split('|').includes(ramo()));
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const dataBonita = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); if (!m) return v; const d = new Date(+m[1], +m[2] - 1, +m[3]); return `${m[3]}/${m[2]}/${m[1]} (${DIAS[d.getDay()]})`; };
  const diaUtil = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); if (!m) return false; const d = new Date(+m[1], +m[2] - 1, +m[3]).getDay(); return d > 0 && d < 6; };
  let codigo = '';
  function abrir(pre = {}) { resp = { ...pre }; passo = pre.servico ? 1 : 0; codigo = 'DL-' + Date.now().toString(36).slice(-5).toUpperCase(); dlg.hidden = false; lenis?.stop(); desenhar(); som.tocar('abre', { vol: .5 }); guia.esconder(); setTimeout(() => guia.chave('orcamento_abre', { alvo: '.orc__caixa h3' }), 500); }
  function fechar() { dlg.hidden = true; if (!salaAberta) lenis?.start(); }
  function mensagem() {
    const L = [`Oi Harley! ✨ Vim pelo site e queria um orçamento.`, ``, `*Pedido ${codigo}*`];
    const rot = { servico: 'Serviço', evento: 'Evento', convite: 'Peça', marca: 'Marca', ramo: 'O que faz', situacao: 'Situação', perfil: 'Instagram', produto: 'O que fotografar', data: 'Data', horario: 'Horário', horas: 'Cobertura', cidade: 'Cidade', locais: 'Locais', prazo: 'Prazo', nome: 'Nome', obs: 'Detalhes' };
    Object.entries(rot).forEach(([k, r]) => { if (resp[k]) L.push(`• ${r}: ${k === 'data' ? dataBonita(resp[k]) : resp[k]}`); });
    L.push('', 'Fico no aguardo! 💚'); return L.join('\n');
  }
  function desenhar() {
    const qs = perguntas(); const fim = passo >= qs.length; const q = qs[passo];
    if (fim) setTimeout(() => guia.chave('orcamento_fim', { alvo: '[data-orc="enviar"]' }), 400);
    const pct = Math.round((passo / qs.length) * 100);
    caixa.innerHTML = `<button type="button" class="orc__x" data-orc="fechar" aria-label="Fechar">✕</button>
      <span class="etq" style="color:var(--cinza)">${fim ? 'tudo certo' : `pergunta ${passo + 1} de ${qs.length}`}</span>
      <div class="orc__barra"><i style="width:${fim ? 100 : pct}%"></i></div>
      ${passo === 0 && !fim ? `<p id="orc-t" style="font:700 15px var(--tit);color:var(--cinza)">${esc(C.orcamento.sub)}</p>` : ''}
      ${fim ? `<h3 id="orc-t">${esc(C.orcamento.fim)}</h3>${ehEvento() && diaUtil(resp.data) && resp.horario !== 'noite' ? `<p class="orc__aviso">${esc(C.orcamento.aviso_dia || '')}</p>` : ''}<pre>${esc(mensagem())}</pre>
        <p style="font-size:14px;color:var(--cinza)">no direct a resposta chega na hora, até de madrugada. no whats é o Harley em pessoa.</p>
        <div class="orc__nav"><button type="button" class="btn btn--linha" data-orc="volta">← voltar</button><button type="button" class="btn" data-orc="direct"><i></i>mandar no direct</button><button type="button" class="btn btn--whats" data-orc="enviar"><i></i>enviar no whats</button></div>`
      : `<h3>${esc(q.p)}</h3>${q.tipo === 'opcoes' ? `<div class="orc__ops">${q.opcoes.map((o) => `<button type="button" data-opc="${esc(o)}">${esc(o)}</button>`).join('')}</div>`
        : q.tipo === 'data' ? `<input type="date" data-campo value="${esc(resp[q.id] || '')}" min="${new Date().toISOString().slice(0, 10)}"><p style="font-size:14px;color:var(--cinza)">${esc(q.dica || '')}</p>`
        : `<input type="text" data-campo placeholder="${esc(q.dica || '')}" value="${esc(resp[q.id] || '')}" enterkeyhint="next">`}
        <div class="orc__nav">${passo > 0 ? '<button type="button" class="btn btn--linha" data-orc="volta">← voltar</button>' : '<span></span>'}${q.tipo !== 'opcoes' ? `<button type="button" class="btn" data-orc="prox"><i></i>${q.id === 'obs' ? 'ver resumo' : q.tipo === 'data' && !resp[q.id] ? 'próximo (ou pular)' : 'próximo'}</button>` : ''}</div>`}`;
    const i = $('[data-campo]', caixa); i?.focus();
    i?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); proximo(); } });
  }
  function proximo(valor) { const q = perguntas()[passo]; if (q) { const v = valor ?? $('[data-campo]', caixa)?.value.trim(); if (v) resp[q.id] = v; } passo++; som.tocar('pop', { vol: .45, rate: 1 + passo * .06 }); desenhar(); }
  caixa.addEventListener('click', (e) => {
    const o = e.target.closest('[data-opc]'); if (o) { const r = o.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 2, 10); proximo(o.dataset.opc); return; }
    const b = e.target.closest('[data-orc]'); if (!b) return;
    if (b.dataset.orc === 'fechar') fechar();
    if (b.dataset.orc === 'volta') { passo = Math.max(0, passo - 1); desenhar(); }
    if (b.dataset.orc === 'prox') proximo();
    if (b.dataset.orc === 'direct' || b.dataset.orc === 'enviar') {
      const hook = C.contato.crm_webhook;
      if (hook && !vazio(hook)) fetch(hook, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...resp, tipo: 'pedido', codigo, canal: b.dataset.orc === 'direct' ? 'direct' : 'whats', quando: new Date().toISOString(), origem: location.href }) }).catch(() => {});
    }
    if (b.dataset.orc === 'direct') {
      const msg = mensagem(); navigator.clipboard?.writeText(msg).catch(() => {});
      faiscas.confete(innerWidth / 2, innerHeight / 2, 70); som.tocar('parabens', { vol: .4 });
      aviso('copiei teu pedido ✦ é só colar no direct e enviar');
      setTimeout(() => open(C.contato.direct || C.contato.instagram, '_blank', 'noopener'), 900);
    }
    if (b.dataset.orc === 'enviar') {
      const msg = mensagem();
      const url = whats(msg); faiscas.confete(innerWidth / 2, innerHeight / 2, 70); som.tocar('parabens', { vol: .4 });
      if (url) open(url, '_blank', 'noopener'); else { navigator.clipboard?.writeText(msg).catch(() => {}); aviso('o whats ainda não foi preenchido. copiei a mensagem pra você'); }
    }
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fechar(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden) fechar(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-orcamento]'); if (!b || editor.ativo) return; e.preventDefault(); ilha.fechar(); abrir(b.dataset.servico ? { servico: b.dataset.servico } : {}); });
  return { abrir };
})();

/* ================= ILHA DE VIDRO (menu estilo iOS) + MÚSICA ================= */
const ilha = (() => {
  const el = $('.ilha'), bt = $('.ilha__abre');
  const NOMES_SECAO = { inicio: 'the delulu labs', keynote: 'oi, eu sou o harley', servicos: 'serviços', filmes: 'filmes', eventos: 'eventos', fotos: 'fotografia', pacotes: 'pacotes', trabalhos: 'trabalhos', como: 'como funciona', trofeus: 'sala de troféus', sobre: 'sobre o harley', insta: 'instagram', fora: 'fora das câmeras', faq: 'dúvidas', contato: 'bora?' };
  let atual = '';
  function abrir(v) { el.classList.toggle('aberta', v); bt.setAttribute('aria-expanded', v); som.tocar(v ? 'abre' : 'vento', { vol: .4 }); $$('.ilha__links a').forEach((a, i) => a.style.setProperty('--k', i)); }
  bt.addEventListener('click', () => abrir(!el.classList.contains('aberta')));
  $('.ilha__painel').addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('pointerdown', (e) => { if (el.classList.contains('aberta') && !e.target.closest('.ilha')) abrir(false); });
  function secao(nome) { if (nome === atual) return; atual = nome; const s = $('.ilha__secao'); s.textContent = NOMES_SECAO[nome] || nome; s.classList.remove('troca'); void s.offsetWidth; s.classList.add('troca'); }
  function musica() {
    const M = C.musica || {}; const box = $('.ilha__musica'); const temSp = M.spotify && !vazio(M.spotify);
    box.innerHTML = `<div class="musica${som.modo === 'playlist' && $('.musica__embed iframe') ? ' tocando' : ''}"><div class="musica__capa"></div><div><small>${esc(M.rotulo || 'tocando')}</small><b>${esc(M.titulo)}</b><span>${esc(M.artista)}${temSp ? ` · <a href="${esc(M.spotify)}" target="_blank" rel="noopener">abrir no Spotify ↗</a>` : ''}</span></div><button type="button" data-tocar aria-label="Tocar ou pausar a playlist">${som.modo === 'playlist' ? '❚❚' : '▶'}</button>
      <div class="musica__modos"><button type="button" data-modo="playlist">playlist (mix)</button><button type="button" data-modo="trilha">trilha do site</button><button type="button" data-modo="nada">sem música</button></div><div class="musica__embed"></div></div>`;
    marcarModo();
  }
  const marcarModo = () => $$('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.modo === som.modo));
  function embed(url) {
    const sp = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([A-Za-z0-9]+)/); if (sp) return `https://open.spotify.com/embed/${sp[1]}/${sp[2]}?utm_source=generator&theme=0`;
    if (/music\.apple\.com/.test(url)) return url.replace('music.apple.com', 'embed.music.apple.com');
    const ytl = url.match(/[?&]list=([A-Za-z0-9_-]+)/); if (/youtu/.test(url) && ytl) return `https://www.youtube-nocookie.com/embed/videoseries?list=${ytl[1]}&autoplay=1&enablejsapi=1&playsinline=1&origin=${encodeURIComponent(location.origin)}`;
    const ytv = url.match(/(?:youtu\.be\/|v=|shorts\/)([A-Za-z0-9_-]{11})/); if (ytv) return `https://www.youtube-nocookie.com/embed/${ytv[1]}?autoplay=1&enablejsapi=1`;
    return null;
  }
  // controla o player do YouTube por mensagem (modo mix = aleatório)
  function yt(func, args = []) { const f = $('.musica__embed iframe'); if (f && /youtube/.test(f.src)) f.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*'); }
  function tocarPlaylist() {
    const M = C.musica || {}; const src = !vazio(M.link) && embed(M.link);
    if (!src) { aviso('a playlist ainda não foi escolhida'); som.setModo('trilha'); return; }
    const box = $('.musica__embed'); let f = $('iframe', box);
    if (!f) {
      box.innerHTML = `<iframe class="${/youtube/.test(src) ? 'yt' : ''}" src="${esc(src)}" allow="autoplay; encrypted-media; picture-in-picture" title="Playlist do Harley"></iframe>`; f = $('iframe', box);
      f.addEventListener('load', () => { const ouvir = () => f.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'delulu' }), '*'); ouvir();
        [400, 1200, 2400].forEach((ms) => setTimeout(() => { ouvir(); yt('setShuffle', [true]); yt('setLoop', [true]); yt('setVolume', [45]); yt('playVideo'); }, ms)); });
    } else yt('playVideo');
    marcarModo();
    // celular (principalmente iPhone) só deixa tocar com toque dentro do player: se não começou, mostra o player e pede um toque
    clearTimeout(tocarPlaylist.t); tocarPlaylist.t = setTimeout(() => { if (!tocandoYT && som.modo === 'playlist') { abrir(true); const m = $('.musica'); m?.classList.add('pede-toque'); m?.scrollIntoView({ block: 'nearest' }); } }, 3200);
  }
  let tocandoYT = false, embaralhou = false;
  addEventListener('message', (e) => {
    if (!/youtube/.test(e.origin)) return; let d; try { d = JSON.parse(e.data); } catch { return; }
    const est = d.event === 'onStateChange' ? d.info : d.info?.playerState; if (est == null) return;
    tocandoYT = est === 1;
    const m = $('.musica'); m?.classList.toggle('tocando', tocandoYT); if (tocandoYT) m?.classList.remove('pede-toque');
    const b = $('[data-tocar]'); if (b) b.textContent = tocandoYT ? '❚❚' : '▶';
    if (tocandoYT && !embaralhou) { embaralhou = true; yt('setShuffle', [true]); yt('setLoop', [true]); yt('setVolume', [45]); setTimeout(() => yt('nextVideo'), 300); }
    if (tocandoYT && som.modo !== 'playlist') som.setModo('playlist');
  });
  document.addEventListener('click', (e) => {
    const m = e.target.closest('[data-modo]'); if (m) { if (!som.ligado) som.ligar(true); som.setModo(m.dataset.modo); marcarModo(); if (m.dataset.modo !== 'playlist') { $('.musica')?.classList.remove('tocando'); const b = $('[data-tocar]'); if (b) b.textContent = '▶'; } return; }
    const b = e.target.closest('[data-tocar]'); if (!b) return;
    if (som.modo === 'playlist' && tocandoYT) { som.setModo('nada'); yt('pauseVideo'); marcarModo(); }
    else { if (!som.ligado) som.ligar(true); som.setModo('playlist'); }
  });
  function perguntar() {
    if (perguntou || !som.ligado || editor.ativo) return; perguntou = true;
    try { if (localStorage.getItem('delulu-musica-perguntou')) return; localStorage.setItem('delulu-musica-perguntou', '1'); } catch {}
    const M = C.musica || {}; const temPlaylist = !vazio(M.link);
    const box = document.createElement('div'); box.className = 'ilha__pergunta';
    box.innerHTML = `<p><b>o que toca enquanto você passeia?</b></p><div>${temPlaylist ? `<button type="button" class="btn" data-mus="playlist"><i></i>${esc(M.titulo || 'playlist do Harley')} (mix)</button>` : ''}<button type="button" class="btn btn--linha" data-mus="trilha">trilha do site</button><button type="button" class="btn btn--linha" data-mus="nada">sem música</button></div><i class="ilha__tempo"></i>`;
    el.append(box); som.tocar('fala', { vol: .4 });
    const t = setTimeout(() => escolher(som.modo), 9000);
    box.addEventListener('click', (e) => { const b = e.target.closest('[data-mus]'); if (b) { clearTimeout(t); escolher(b.dataset.mus); } });
    function escolher(op) { box.classList.add('sai'); setTimeout(() => box.remove(), 500); som.setModo(op); marcarModo(); if (op === 'playlist') aviso('tocando a playlist do Harley no modo mix ✦ (controle no menu ☰)'); }
  }
  let perguntou = false;
  return { abrir: () => abrir(true), fechar: () => abrir(false), secao, musica, perguntar, yt, tocarPlaylist };
})();

/* ================= CRACHÁ PENDURADO (corda com física) ================= */
const cracha = (() => {
  let area, card, gira, svg, path, pts = [], N = 9, L = 22, vivo = false, arr = null, ang = 0, va = 0, solto = false, ry = 0, vry = 0, alvoY = 0, rx = 0;
  function ligar() {
    area = $('.cracha-area'); if (!area) return; card = $('.cracha', area); gira = $('.cracha__gira', card); svg = $('.cordao', area); path = $('path', svg);
    card.addEventListener('dblclick', () => { alvoY = alvoY ? 0 : 180; som.tocar('vento', { vol: .4 }); });
    const ax = area.clientWidth / 2; pts = Array.from({ length: N }, (_, i) => ({ x: ax, y: -320 + i * L, ox: ax, oy: -320 + i * L }));
    solto = false;
    if (!area.dataset.ok) {
      area.dataset.ok = 1;
      new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) { if (!solto) { solto = true; som.tocar('voo', { vol: .4 }); setTimeout(() => som.tocar('pop', { vol: .5 }), 500); } requestAnimationFrame(laco); } }, { threshold: .25 }).observe(area);
      card.addEventListener('pointerdown', (e) => { arr = { dx: 0, dy: 0 }; card.setPointerCapture(e.pointerId); som.tocar('pop', { vol: .45 }); });
      card.addEventListener('pointermove', (e) => { if (!arr) return; const r = area.getBoundingClientRect(); const u = pts[N - 1]; u.x = e.clientX - r.left; u.y = e.clientY - r.top - 20; });
      const solta = () => { if (!arr) return; arr = null; som.tocar('voo', { vol: .3 }); const r = card.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top, 10); };
      card.addEventListener('pointerup', solta); card.addEventListener('pointercancel', solta);
    }
  }
  function laco() {
    if (!vivo || !area?.isConnected) return;
    const ax = area.clientWidth / 2, g = .9;
    for (let i = 1; i < N; i++) { const q = pts[i]; if (arr && i === N - 1) { q.ox = q.x; q.oy = q.y; continue; } const vx = (q.x - q.ox) * .985, vy = (q.y - q.oy) * .985; q.ox = q.x; q.oy = q.y; q.x += vx; q.y += vy + g * (i === N - 1 ? 1.8 : 1); }
    pts[0].x = ax; pts[0].y = 0;
    for (let k = 0; k < 14; k++) for (let i = 0; i < N - 1; i++) { const a = pts[i], b = pts[i + 1]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, dif = (d - L) / d; if (i === 0) { b.x -= dx * dif; b.y -= dy * dif; } else if (arr && i + 1 === N - 1) { a.x += dx * dif; a.y += dy * dif; } else { a.x += dx * dif * .5; a.y += dy * dif * .5; b.x -= dx * dif * .5; b.y -= dy * dif * .5; } }
    const u = pts[N - 1], pu = pts[N - 2]; const alvo = Math.atan2(u.x - pu.x, u.y - pu.y) * -180 / Math.PI;
    va += (alvo - ang) * .12; va *= .8; ang += va;
    card.style.transform = `translate(${(u.x - card.offsetWidth / 2).toFixed(1)}px, ${u.y.toFixed(1)}px) rotate(${ang.toFixed(2)}deg)`;
    const vx = u.x - u.ox; vry += vx * .9 + (alvoY - ry) * .025; vry *= .9; ry += vry; rx += ((u.y - u.oy) * -1.6 - rx) * .15;
    gira.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${clamp(rx, -25, 25).toFixed(2)}deg)`;
    const luz = ((ry % 360) + 360) % 360; card.style.setProperty('--brilho', `${(50 + Math.sin(luz * Math.PI / 180) * 60).toFixed(1)}%`);
    path.setAttribute('d', 'M' + pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' L'));
    requestAnimationFrame(laco);
  }
  return { ligar };
})();

/* ================= SALVAR CONTATO (vCard) ================= */
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-vcard]') || editor.ativo) return;
  const c = C.contato; const tel = String(c.whatsapp || '').replace(/\D/g, '');
  const v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Luiz;Harley;;;', 'FN:Harley Luiz · the delulu labs', 'ORG:the delulu labs', 'TITLE:filmmaker, fotógrafo e social media',
    !vazio(c.whatsapp) && tel ? `TEL;TYPE=CELL:+${tel.startsWith('55') ? tel : '55' + tel}` : '', !vazio(c.email) ? `EMAIL:${c.email}` : '', `URL:${location.origin + location.pathname}`, !vazio(c.instagram) ? `X-SOCIALPROFILE;type=instagram:${c.instagram}` : '', 'END:VCARD'].filter(Boolean).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' })); a.download = 'harley-delulu-labs.vcf'; a.click();
  som.tocar('conquista', { vol: .5 }); aviso('contato salvo ✦ abre o arquivo pra adicionar');
});

/* ================= ABAS "fora das câmeras" ================= */
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-aba]'); if (!a) return;
  $$('[data-aba]').forEach((b) => b.setAttribute('aria-selected', b === a));
  $$('[data-painel]').forEach((p) => { const on = p.dataset.painel === a.dataset.aba; p.hidden = !on; if (on) { p.classList.remove('entra'); void p.offsetWidth; p.classList.add('entra'); } });
  som.tocar('tique', { vol: .5 });
});

/* ================= SONS DA INTERFACE + CURSOR ================= */
const INTERATIVO = 'a, button, .cartao, .peca, .pac, .trof, summary, [role="tab"], .cracha, .parede__foto';
document.addEventListener('pointerover', (e) => { if (TOQUE) return; const el = e.target.closest?.(INTERATIVO); if (el && el !== e.relatedTarget?.closest?.(INTERATIVO)) som.tocar('passa', { vol: .22, gap: 70 }); });
document.addEventListener('pointerdown', (e) => { const el = e.target.closest?.(INTERATIVO); if (!el || el.closest('.trof')) return; som.tocar(el.matches('[data-whats]') ? 'fada' : 'clique', { vol: .5 }); });
document.addEventListener('toggle', (e) => { if (e.target.tagName === 'DETAILS') som.tocar(e.target.open ? 'pop' : 'tique', { vol: .4 }); }, true);
$('.som').addEventListener('click', () => { som.ligar(!som.ligado); if (som.ligado) som.tocar('brilho', { vol: .5 }); });
if (!TOQUE && !RM) {
  const c = document.createElement('div'); c.className = 'cursor-fada'; document.body.append(c);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.toggle('grande', !!e.target.closest?.(INTERATIVO)); });
  (function seg() { cx += (x - cx) * .22; cy += (y - cy) * .22; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(seg); })();
}

/* ---------- estudo de luz: lanterna nas seções escuras + brilho nos cartões ---------- */
if (!TOQUE && !RM) {
  const BRILHA = '.pac__foto, .trof__f, .ig__perfil, .tweet, .parede__foto';
  document.addEventListener('pointermove', (e) => {
    const s = e.target.closest?.('.escuro, .keynote__palco'); if (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--lx', (e.clientX - r.left).toFixed(0) + 'px'); s.style.setProperty('--ly', (e.clientY - r.top).toFixed(0) + 'px'); }
    const c = e.target.closest?.(BRILHA); if (!c) return; const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    if (c.matches('.pac__foto, .ig__perfil, .tweet')) c.style.setProperty('--tilt', `perspective(900px) rotateX(${((.5 - y) * 8).toFixed(2)}deg) rotateY(${((x - .5) * 10).toFixed(2)}deg)`);
  });
  document.addEventListener('pointerout', (e) => { const c = e.target.closest?.('.pac__foto, .ig__perfil, .tweet'); if (c && !c.contains(e.relatedTarget)) c.style.removeProperty('--tilt'); });
}

/* ---------- "conheça seu futuro ___" ---------- */
setInterval(() => { if (editor.ativo || RM) return; const box = $('.futuro__troca'); if (!box) return; const ss = $$('span', box); const i = ss.findIndex((x) => x.classList.contains('on')); ss.forEach((x) => x.classList.remove('sai')); ss[i]?.classList.replace('on', 'sai'); ss[(i + 1) % ss.length]?.classList.add('on'); }, 2200);


/* ---------- filmes: trilho de vídeos ---------- */
const filmeVisto = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target.querySelector('video'); if (!v) return; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
function ligarFilmes() { $$('.filme').forEach((f) => filmeVisto.observe(f)); }
document.addEventListener('click', (e) => {
  const ff = e.target.closest('[data-ff]'); if (ff) { $$('[data-ff]').forEach((b) => b.setAttribute('aria-pressed', b === ff)); const id = ff.dataset.ff; $$('.filme').forEach((f) => (f.hidden = id !== 'tudo' && f.dataset.tipo !== id)); $('.filmes__trilho').scrollTo({ left: 0, behavior: 'smooth' }); som.tocar('pop', { vol: .4 }); return; }
  const fi = e.target.closest('[data-filme]'); if (fi && !editor.ativo) { const lista = $$('.filme:not([hidden])').map((b) => C.filmes.itens[+b.dataset.filme]); abrirLuz(lista.map((x) => ({ src: x.src, leg: `${x.titulo} · ${x.linha || ''}` })), lista.indexOf(C.filmes.itens[+fi.dataset.filme])); som.abaixar?.(); }
});
/* ================= INÍCIO ================= */
async function iniciar() {
  const [c, m] = await Promise.all([fetch('content.json', { cache: 'no-cache' }).then((r) => r.json()), fetch('media/logo/mapa.json').then((r) => r.json())]);
  C = c; MAPA = m; BASE = structuredClone(c);
  try { const r = JSON.parse(localStorage.getItem(RASCUNHO) || 'null'); if (r?.atual && location.hash === '#editar') { C = mesclar(c, r.base, r.atual); document.documentElement.classList.add('tem-rascunho'); } } catch {}
  if (!RM) { lenis = new Lenis({ lerp: .1, smoothWheel: true }); (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now()); window.__lenis = lenis; }
  // mapa de calor (Microsoft Clarity, grátis): só liga se tiver o ID no contato e fora do modo edição
  const clarity = String(C.contato?.clarity || '').trim();
  if (/^[a-z0-9]{6,}$/i.test(clarity) && location.hash !== '#editar') { window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); }; const sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.clarity.ms/tag/' + clarity; document.head.appendChild(sc); }
  montarPalco(); render(); rolagem(); caixaFisica(); guia.ligar();
  $$('[data-k]', $('.portao')).forEach((el) => (el.textContent = pegar(el.dataset.k)));
  const entrar = (comSom) => { document.body.classList.remove('portao-aberto'); som.ligar(comSom); entrada(); };
  if (location.hash === '#editar' || RM) { document.body.classList.remove('portao-aberto'); entrada(); if (location.hash === '#editar') abrirEditor(); }
  else { lenis?.stop(); $$('[data-entrar]').forEach((b) => b.addEventListener('click', () => entrar(b.dataset.entrar === '1'), { once: true })); $('[data-entrar="1"]').focus({ preventScroll: true }); }
  const id = location.hash.slice(1); if (C.servicos.some((s) => s.id === id)) setTimeout(() => abrirSala(id, null, false), 2900);
  addEventListener('resize', () => { const a = $('[data-site][aria-selected="true"]'); if (a) { clearTimeout(iniciar.r); iniciar.r = setTimeout(() => site(+a.dataset.site), 200); } });
  window.__delulu = { C: () => C, abrirSala, fecharSala, orcamento, guia, ilha };
}
iniciar().catch((e) => { console.error(e); document.body.classList.remove('intro'); });
