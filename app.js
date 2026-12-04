// The Delulu Labs — v2
// Todo o texto e as imagens vêm de content.json. Modo edição: editor.js (abre com #editar,
// Ctrl+Shift+E ou três cliques no morceguinho do rodapé).
import Lenis from './vendor/lenis.mjs';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOQUE = matchMedia('(hover: none)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const RASCUNHO = 'delulu-rascunho-v2';

let C = null;          // conteúdo
let MAPA = null;       // posições dos bichinhos no logo
let lenis = null;
const editor = { ativo: false, marcar: () => {} };

/* ---------- utilidades de conteúdo ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vazio = (s) => typeof s === 'string' && s.trim().startsWith('[');
export function pegar(caminho, obj = C) { return caminho.split('.').reduce((o, k) => (o == null ? o : o[k]), obj); }
export function por(caminho, valor, obj = C) {
  const ks = caminho.split('.'); const ult = ks.pop();
  const alvo = ks.reduce((o, k) => o[k], obj); alvo[ult] = valor;
}
// texto editável: <span data-k="a.b">…</span>
const t = (caminho, tag = 'span', cls = '') => {
  const v = pegar(caminho);
  return `<${tag} data-k="${caminho}" class="${cls}${vazio(v) ? ' vazio' : ''}">${esc(v)}</${tag}>`;
};
// imagem editável (ou espaço reservado com a proporção)
const im = (caminho, alt = '', cls = '', rotulo = 'imagem aqui') => {
  const v = pegar(caminho);
  return v ? `<img src="${esc(v)}" alt="${esc(alt)}" class="${cls}" loading="lazy" decoding="async" data-img="${caminho}">`
           : `<div class="ph ${cls}" data-img="${caminho}">${esc(rotulo)}</div>`;
};
const spr = (nome, cls = '') => `<img src="media/logo/${nome}.webp" alt="" class="${cls}" aria-hidden="true">`;

function aviso(msg) {
  const a = $('.aviso'); a.textContent = msg; a.classList.add('on');
  clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2400);
}
export function salvarRascunho() { try { localStorage.setItem(RASCUNHO, JSON.stringify(C)); } catch { aviso('Não deu pra salvar o rascunho (memória cheia?)'); } }

/* ================= POEIRA (partículas de estrela, sem brilho) ================= */
const poeira = (() => {
  const cv = $('.poeira'); const cx = cv.getContext('2d');
  const ps = []; const cores = ['#FFE76A', '#FF8AD4', '#B6A4FF', '#9EE6FF', '#FFFFFF', '#2BF02B'];
  let w = 0, h = 0, dpr = 1;
  const medir = () => { dpr = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; };
  medir(); addEventListener('resize', medir);
  const estrela = (x, y, r, rot) => {
    cx.save(); cx.translate(x, y); cx.rotate(rot); cx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      cx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      cx.quadraticCurveTo(0, 0, Math.cos(a + Math.PI / 4) * r * .18, Math.sin(a + Math.PI / 4) * r * .18);
    }
    cx.closePath(); cx.fill(); cx.lineWidth = 1.2; cx.strokeStyle = '#111'; cx.stroke(); cx.restore();
  };
  function soltar(x, y, n = 1, forca = 1) {
    if (RM) return;
    for (let i = 0; i < n; i++) {
      ps.push({ x, y, vx: (Math.random() - .5) * 120 * forca, vy: (Math.random() - .8) * 120 * forca, g: 260, v: 0, vida: .9 + Math.random() * .7,
        r: 4 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - .5) * 6, cor: cores[(Math.random() * cores.length) | 0] });
    }
    if (ps.length > 420) ps.splice(0, ps.length - 420);
  }
  let antes = performance.now();
  (function laco(agora) {
    const dt = Math.min(.05, (agora - antes) / 1000); antes = agora;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i]; p.v += dt; if (p.v > p.vida) { ps.splice(i, 1); continue; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const u = p.v / p.vida; const esc = u < .15 ? u / .15 : 1 - (u - .15) / .85;
      cx.fillStyle = p.cor; estrela(p.x, p.y, p.r * Math.max(0, esc), p.rot);
    }
    requestAnimationFrame(laco);
  })(antes);
  // rastro do cursor
  if (!TOQUE && !RM) {
    let ux = 0, uy = 0;
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const d = Math.hypot(e.clientX - ux, e.clientY - uy);
      if (d > 26) { ux = e.clientX; uy = e.clientY; soltar(ux, uy, 1, .5); }
    }, { passive: true });
  }
  return { soltar };
})();

/* ================= ENTRADA ================= */
const BRILHO = '<svg viewBox="0 0 20 20"><path d="M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z" fill="currentColor" stroke="#111" stroke-width=".9"/></svg>';
function montarEntrada() {
  const logo = $('#logo');
  const { w, h, el } = MAPA;
  let html = '<img class="base" src="media/logo/logo-base.webp" alt="" width="1640" height="856" draggable="false">';
  for (const [nome, [x, y, ew, eh]] of Object.entries(el)) {
    html += `<span class="spr" data-spr="${nome}" style="position:absolute;left:${(x / w) * 100}%;top:${(y / h) * 100}%;width:${(ew / w) * 100}%;height:${(eh / h) * 100}%">
      <img src="media/logo/${nome}.webp" alt="" draggable="false" style="position:static;width:100%;height:100%"></span>`;
  }
  logo.insertAdjacentHTML('beforeend', html);
  // céu de brilhos
  const ceu = $('.entrada__ceu'); const cores = ['#FFE76A', '#FF8AD4', '#FFFFFF', '#9EE6FF', '#8E73FF'];
  let s = 7; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 100, y = rnd() * 100; if (x > 22 && x < 78 && y > 25 && y < 70) continue;
    ceu.insertAdjacentHTML('beforeend', `<span class="brilho" style="left:${x}%;top:${y}%;--t:${10 + rnd() * 22}px;--c:${cores[i % cores.length]}">${BRILHO}</span>`);
  }
}

function animarEntrada() {
  const logo = $('#logo'); const base = $('.base', logo);
  const sprs = $$('.spr', logo); const brilhos = $$('.brilho');
  const fim = () => { document.body.classList.add('pronto'); idle(); };
  if (RM) { brilhos.forEach((b) => (b.style.transform = 'scale(1)')); fim(); return; }
  const mola = 'cubic-bezier(.34,1.56,.64,1)';
  brilhos.forEach((b, i) => b.animate([{ transform: 'scale(0) rotate(-90deg)' }, { transform: 'scale(1) rotate(0)' }], { duration: 700, delay: 80 + i * 40, easing: mola, fill: 'both' }));
  base.animate([
    { transform: 'scale(.25) rotate(-8deg)', opacity: 0 },
    { transform: 'scale(1.07,.95) rotate(1deg)', opacity: 1, offset: .55 },
    { transform: 'scale(.97,1.04)', offset: .78 },
    { transform: 'none', opacity: 1 },
  ], { duration: 950, delay: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
  const R = logo.getBoundingClientRect();
  sprs.forEach((s, i) => {
    const nome = s.dataset.spr;
    const r = s.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let quadros;
    if (nome.startsWith('fada')) {
      const vemDaDireita = nome === 'fada-rosa';
      const sx = vemDaDireita ? innerWidth + r.width - cx : -r.width - cx;
      const sy = (vemDaDireita ? -.35 : .45) * innerHeight;
      quadros = [
        { transform: `translate(${sx}px, ${sy}px) rotate(${vemDaDireita ? -25 : 25}deg) scale(.7)`, offset: 0 },
        { transform: `translate(${sx * .45}px, ${sy * -.6 + (vemDaDireita ? 120 : -140)}px) rotate(${vemDaDireita ? 12 : -14}deg) scale(.9)`, offset: .45 },
        { transform: `translate(${sx * .12}px, ${sy * .25 - 60}px) rotate(${vemDaDireita ? -8 : 8}deg) scale(1.05)`, offset: .78 },
        { transform: 'none', offset: 1 },
      ];
      const a = s.animate(quadros, { duration: 1700, delay: 250 + i * 120, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' });
      // poeira atrás da fada
      const t0 = performance.now();
      const solta = () => {
        if (a.playState === 'finished') return;
        const q = s.getBoundingClientRect();
        if (performance.now() - t0 > 250) poeira.soltar(q.left + q.width * (vemDaDireita ? .7 : .3), q.top + q.height * .6, 2, .6);
        requestAnimationFrame(solta);
      };
      requestAnimationFrame(solta);
    } else if (nome === 'morcego') {
      s.animate([{ transform: `translate(0, ${innerHeight - cy + 80}px) rotate(20deg) scale(.6)` }, { transform: 'translate(0,-30px) rotate(-6deg)', offset: .7 }, { transform: 'none' }], { duration: 1200, delay: 1350, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    } else {
      s.animate([{ transform: 'scale(0) rotate(-120deg)' }, { transform: 'scale(1) rotate(0)' }], { duration: 750, delay: 1250 + i * 70, easing: mola, fill: 'both' });
    }
  });
  setTimeout(fim, 2200);
  void R;
}

function idle() {
  const logo = $('#logo'); if (RM) return;
  $$('.spr img', logo).forEach((img, i) => {
    const nome = img.parentElement.dataset.spr;
    if (nome.startsWith('fada')) img.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translateY(-${6 + i}px) rotate(${i % 2 ? 3 : -3}deg)` }], { duration: 1600 + i * 180, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    else if (nome === 'morcego') img.animate([{ transform: 'rotate(-4deg) scaleX(1)' }, { transform: 'rotate(4deg) scaleX(.9)' }], { duration: 700, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    else img.animate([{ transform: 'scale(1) rotate(0)' }, { transform: `scale(${nome.startsWith('sol') ? 1.06 : 1.18}) rotate(${nome.startsWith('sol') ? 8 : 18}deg)` }], { duration: 1300 + i * 140, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  });
  $$('.brilho').forEach((b, i) => b.firstElementChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(.55) rotate(45deg)' }], { duration: 1100 + (i % 5) * 260, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out', delay: i * 90 }));
  // parallax pelo mouse (propriedade translate, independente das animações)
  if (!TOQUE) {
    const sprs = $$('.spr', logo); let mx = 0, my = 0, ax = 0, ay = 0;
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    (function laco() {
      ax = lerp(ax, mx, .08); ay = lerp(ay, my, .08);
      sprs.forEach((s, k) => { const d = s.dataset.spr.startsWith('fada') ? 26 : 12 + (k % 3) * 5; s.style.translate = `${(ax * d).toFixed(2)}px ${(ay * d).toFixed(2)}px`; });
      $('.base', logo).style.translate = `${(ax * 6).toFixed(2)}px ${(ay * 6).toFixed(2)}px`;
      requestAnimationFrame(laco);
    })();
  }
  // tocar numa fada solta poeira
  logo.addEventListener('pointerdown', (e) => poeira.soltar(e.clientX, e.clientY, 14, 1.4));
}

function rolagemEntrada() {
  const ent = $('#entrada'), logo = $('#logo'), nav = $('#nav');
  const passo = () => {
    const r = ent.getBoundingClientRect();
    const p = clamp(-r.top / (r.height * .8));
    if (!RM) logo.style.transform = `translate3d(0, ${(-p * 90).toFixed(1)}px, 0) scale(${(1 - p * .28).toFixed(3)})`;
    nav.classList.toggle('mostra', p > .55);
    requestAnimationFrame(passo);
  };
  passo();
}

/* ================= RENDER DAS SEÇÕES ================= */
function render() {
  document.title = C.meta.titulo;
  // textos simples da entrada
  $$('#entrada [data-k]').forEach((el) => { const v = pegar(el.dataset.k); el.textContent = v; el.classList.toggle('vazio', vazio(v)); });
  $$('#entrada .entrada__texto > *').forEach((el, i) => el.style.setProperty('--i', i));

  // apresentação
  const S = C.sobre;
  $('#oi').innerHTML = `
    <div class="oi__texto">
      <p class="oi__ola" data-entra>${t('sobre.oi')}</p>
      <h2 class="oi__nome" data-entra style="--d:1">${t('sobre.nome')}</h2>
      <p class="oi__rola" data-entra style="--d:2"><span>e eu faço de</span>
        <span class="oi__slot"><span class="sl" data-lista="sobre.papeis">${S.papeis.map((p, i) => `<span class="si" data-item="${i}">${t(`sobre.papeis.${i}`)}</span>`).join('')}</span></span></p>
      <div class="oi__bio" data-lista="sobre.bio">${S.bio.map((b, i) => `<p data-item="${i}" data-entra style="--d:${3 + i}">${t(`sobre.bio.${i}`)}</p>`).join('')}</div>
      <ul class="selos" data-lista="sobre.selos">${S.selos.map((s, i) => `<li data-item="${i}" data-entra style="--d:${i}">${t(`sobre.selos.${i}`)}</li>`).join('')}</ul>
    </div>
    <figure class="foto-adesivo" data-entra>
      <span class="foto-adesivo__selo">oi! ✦</span>
      <div class="foto-adesivo__moldura">${S.video
        ? `<video src="${esc(S.video)}" muted loop playsinline autoplay ${S.foto ? `poster="${esc(S.foto)}"` : ''} data-img="sobre.video"></video>`
        : im('sobre.foto', 'Harley Luiz', '', 'sua foto aqui · 4:5')}</div>
      ${spr('fada-rosa', 'spr-fada')}${spr('sol-amarelo', 'spr-sol')}
    </figure>`;

  // letreiro
  const palavras = ['ideia delulu', 'execução de agência', ...S.papeis.filter((p) => !vazio(p))];
  const bichos = ['estrela-1', 'sol-amarelo', 'fada-rosa', 'sol-rosa', 'estrela-2', 'morcego'];
  const um = palavras.map((p, i) => `<span class="letreiro__item">${esc(p)}</span>${spr(bichos[i % bichos.length])}`).join('');
  $('.letreiro__trilho').innerHTML = um + um + um;

  // cartela
  const Ct = C.cartela;
  $('#cartela').innerHTML = `
    <h2 class="titulo" data-entra>${t('cartela.titulo')}</h2>
    <p class="apoio" data-entra style="--d:1">${t('cartela.apoio')}</p>
    <div class="cartas">${Ct.portas.map((p, i) => `
      <button class="carta" type="button" data-porta="${p.id}" style="--c:${esc(p.cor)};--d:${i}" data-entra>
        <span class="carta__num"><span>0${i + 1}</span><span>✦</span></span>
        <span class="carta__arte">${spr(p.sprite)}</span>
        <span><span class="carta__nome">${t(`cartela.portas.${i}.nome`)}</span><span class="carta__desc" style="display:block">${t(`cartela.portas.${i}.descricao`)}</span></span>
      </button>`).join('')}</div>`;

  // cases
  const cores = ['#2BF02B', '#FF8AD4', '#FFE76A', '#9EE6FF', '#CBBDFF'];
  $('#cases').innerHTML = `
    <h2 class="titulo" data-entra>Como isso chega no cliente</h2>
    <p class="apoio" data-entra style="--d:1">Problema, sacada, mão na massa e resultado. Sem enrolação.</p>
    <div class="pilha" data-lista="cases">${C.cases.map((c, i) => `
      <article class="case" data-item="${i}" style="--k:${i};--c:${cores[i % cores.length]}">
        <div class="case__capa${c.capa ? '' : ' ph'}" ${c.capa ? '' : `data-img="cases.${i}.capa"`}>${c.capa ? im(`cases.${i}.capa`, c.nome) : 'capa do case · 16:10'}</div>
        <div class="case__txt">
          <p class="case__tipo">${t(`cases.${i}.tipo`)} · ${t(`cases.${i}.ano`)} · ${t(`cases.${i}.nome`)}</p>
          <h3 class="case__titulo">${t(`cases.${i}.titulo`)}</h3>
          <dl class="case__dl">
            <div><dt>o problema</dt><dd>${t(`cases.${i}.brief`)}</dd></div>
            <div><dt>a sacada</dt><dd>${t(`cases.${i}.ideia`)}</dd></div>
            <div><dt>o que eu fiz</dt><dd>${t(`cases.${i}.papel`)}</dd></div>
            <div><dt>o resultado</dt><dd>${t(`cases.${i}.resultado`)}</dd></div>
          </dl>
          ${c.link ? `<a class="botao botao--preto" href="${esc(c.link)}" target="_blank" rel="noopener">${t(`cases.${i}.linkTexto`)} ↗</a>` : ''}
        </div>
      </article>`).join('')}</div>`;

  // IA
  const I = C.ia;
  $('#ia').innerHTML = `
    <div>
      <h2 class="titulo" data-entra>${t('ia.titulo')}</h2>
      <p class="apoio" data-entra style="--d:1">${t('ia.apoio')}</p>
      <ol class="passos" data-lista="ia.passos">${I.passos.map((p, i) => `<li data-item="${i}" data-entra style="--d:${i}"><div><strong>${t(`ia.passos.${i}.t`)}</strong>${t(`ia.passos.${i}.d`)}</div></li>`).join('')}</ol>
      <ul class="exemplos" data-lista="ia.exemplos">${I.exemplos.map((e, i) => `<li data-item="${i}">${t(`ia.exemplos.${i}`)}</li>`).join('')}</ul>
    </div>
    <div class="comparar" data-entra>
      <div class="compara" style="--corte:50%">
        <div class="compara__lado compara__antes">${im('ia.antes', 'Antes', '', 'o que a IA gerou · 4:5')}</div>
        <div class="compara__lado compara__depois">${im('ia.depois', 'Depois', '', 'depois da direção de arte · 4:5')}</div>
        <span class="compara__rot compara__rot--a">${t('ia.legendaAntes')}</span>
        <span class="compara__rot compara__rot--d">${t('ia.legendaDepois')}</span>
        <div class="compara__alca"><span aria-hidden="true">⟷</span></div>
      </div>
    </div>`;

  // lab
  $('#lab').innerHTML = `
    <h2 class="titulo" data-entra>${t('lab.titulo')}</h2>
    <p class="apoio" data-entra style="--d:1">${t('lab.apoio')}</p>
    <div class="caixa" data-entra><canvas aria-label="Brinquedo: arraste os personagens do logo"></canvas>
      <div class="caixa__botoes"><button class="botao botao--verde" type="button" data-pedido>Faz um pedido ✦</button><button class="botao botao--branco" type="button" data-baguncar>Bagunçar</button></div></div>`;

  // contato
  const K = C.contato, F = C.fecho;
  const redes = [['WhatsApp', K.whatsapp && `https://wa.me/${K.whatsapp.replace(/\D/g, '')}`], ['Instagram', K.instagram], ['TikTok', K.tiktok]].filter(([, u]) => u);
  $('#contato').innerHTML = `
    ${spr('fada-unicornio', 'spr-a')}${spr('sol-rosa', 'spr-b')}
    <h2 class="titulo" data-entra>${t('fecho.titulo')}</h2>
    <p class="apoio" data-entra style="--d:1">${t('fecho.apoio')}</p>
    <div class="contato__acoes" data-entra style="--d:2">
      <button class="botao botao--preto" type="button" data-copiar>${t('fecho.botao')}</button>
      ${redes.map(([n, u]) => `<a class="botao botao--branco" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join('')}
    </div>
    <p class="contato__email">${t('contato.email')}</p>
    <p class="disp"><i></i>${t('contato.disponibilidade')}</p>`;

  // rodapé
  $('#rodape').innerHTML = `
    <img class="rodape__logo" src="media/logo/logo.webp" alt="The Delulu Labs" width="1640" height="856">
    <div class="rodape__pe"><span>${t('rodape')}</span><img class="rodape__morcego" src="media/logo/morcego.webp" alt="" title="psiu"></div>`;

  entradas();
  slot();
  comparador();
  editor.marcar();
}

/* ---------- entradas por rolagem ---------- */
let io;
function entradas() {
  io?.disconnect();
  io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('dentro'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('[data-entra]:not(.dentro)').forEach((el) => io.observe(el));
}

/* ---------- palavra que roda (slot) ---------- */
let slotT;
function slot() {
  clearInterval(slotT);
  const caixa = $('.oi__slot'); if (!caixa) return;
  const ul = $('.sl', caixa); const itens = $$('.si', ul); let i = 0;
  const ajusta = () => { caixa.style.width = itens[i].scrollWidth + 'px'; ul.style.transform = `translateY(${-i * 1.25}em)`; };
  ajusta();
  if (RM || itens.length < 2) return;
  slotT = setInterval(() => { if (editor.ativo) return; i = (i + 1) % itens.length; ajusta(); }, 2200);
}

/* ---------- antes/depois ---------- */
function comparador() {
  const c = $('.compara'); if (!c) return;
  const mover = (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--corte', clamp((e.clientX - r.left) / r.width, .04, .96) * 100 + '%'); };
  c.addEventListener('pointerdown', (e) => { if (editor.ativo && e.target.closest('[data-k],[data-img]')) return; c.setPointerCapture(e.pointerId); mover(e); c.onpointermove = mover; });
  c.addEventListener('pointerup', () => (c.onpointermove = null));
}

/* ---------- letreiro guiado pela velocidade ---------- */
function letreiro() {
  const tr = $('.letreiro__trilho'); let x = 0, vel = 0;
  let antes = performance.now();
  (function laco(agora) {
    const dt = Math.min(.05, (agora - antes) / 1000); antes = agora;
    if (!RM) {
      const v = lenis ? Math.abs(lenis.velocity) : 0;
      vel = lerp(vel, Math.min(v * 12, 700), 1 - Math.exp(-5 * dt));
      x -= (70 + vel) * dt;
      const terco = tr.scrollWidth / 3; if (terco && x <= -terco) x += terco;
      tr.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    }
    requestAnimationFrame(laco);
  })(antes);
}

/* ---------- cases empilhando ---------- */
function pilha() {
  (function laco() {
    const cs = $$('.case');
    cs.forEach((c, i) => {
      const prox = cs[i + 1]; let s = 1;
      if (prox) { const a = c.getBoundingClientRect(), b = prox.getBoundingClientRect(); s = 1 - clamp((a.bottom - b.top) / a.height) * .06; }
      c.style.transform = RM ? '' : `scale(${s.toFixed(4)})`;
    });
    requestAnimationFrame(laco);
  })();
}

/* ================= SALAS (as portas da cartela) ================= */
const sala = $('#sala'); let salaAtual = null, salaDe = null;
function abrirSala(id, ev) {
  const porta = C.cartela.portas.find((p) => p.id === id); if (!porta) return;
  salaDe = ev?.currentTarget || document.activeElement;
  const x = ev?.clientX ?? innerWidth / 2, y = ev?.clientY ?? innerHeight / 2;
  sala.style.setProperty('--x', x + 'px'); sala.style.setProperty('--y', y + 'px'); sala.style.setProperty('--c', porta.cor);
  $('.sala__nome', sala).textContent = porta.nome;
  sala.hidden = false; void sala.offsetWidth; sala.classList.add('aberta');
  lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  poeira.soltar(x, y, 24, 1.6);
  const corpo = $('.sala__corpo', sala);
  salaAtual?.destruir?.();
  salaAtual = ({ fotos: salaFotos, identidades: salaAnel, campanhas: salaIndice, sites: salaSites }[id])(corpo);
  editor.marcar();
  setTimeout(() => $('.sala__fechar', sala).focus(), 450);
}
function fecharSala() {
  if (sala.hidden) return;
  sala.classList.remove('aberta');
  setTimeout(() => { sala.hidden = true; salaAtual?.destruir?.(); salaAtual = null; $('.sala__corpo', sala).innerHTML = ''; }, RM ? 0 : 800);
  lenis?.start(); document.documentElement.style.overflow = '';
  salaDe?.focus?.();
}
$('.sala__fechar').addEventListener('click', fecharSala);
addEventListener('keydown', (e) => { if (e.key === 'Escape') { const f = $('.foco.on'); if (f) f.classList.remove('on'); else fecharSala(); } });

// foco: imagem grande dentro de uma sala
function focar(corpo, src, titulo, legenda) {
  let f = $('.foco', corpo);
  if (!f) { f = document.createElement('div'); f.className = 'foco'; corpo.append(f); f.addEventListener('click', () => f.classList.remove('on')); }
  f.innerHTML = `<figure>${src ? `<img src="${esc(src)}" alt="${esc(titulo)}">` : '<div class="ph" style="width:min(70vw,520px);aspect-ratio:4/3">foto aqui</div>'}<figcaption><strong>${esc(titulo)}</strong>${esc(legenda)}</figcaption></figure>`;
  requestAnimationFrame(() => f.classList.add('on'));
}

// 1) fotos numa espiral infinita (offset-path)
function salaFotos(corpo) {
  const fotos = C.fotos;
  corpo.innerHTML = `<div class="espiral" data-lista="fotos"></div><p class="espiral__dica">role, arraste ou use as setas pra girar · clique numa foto pra abrir</p>`;
  const box = $('.espiral', corpo);
  const N = Math.max(18, Math.ceil(26 / Math.max(1, fotos.length)) * fotos.length);
  for (let i = 0; i < N; i++) {
    const k = i % fotos.length; const f = fotos[k];
    box.insertAdjacentHTML('beforeend', `<button class="espiral__foto" type="button" data-item="${k}" aria-label="${esc(f.titulo)}">${f.src ? `<img src="${esc(f.src)}" alt="" loading="lazy">` : '<span class="ph" style="width:100%;height:100%;border:0">foto</span>'}</button>`);
  }
  const tiles = $$('.espiral__foto', box);
  function caminho() {
    const w = box.clientWidth, h = box.clientHeight, cel = w < 720;
    const r = cel ? w * .62 : Math.min(w, h * 1.5) * .42, cx = w / 2, cy = h * (cel ? .45 : .48);
    const A = 6 * Math.PI, P = (u) => { const a = A * u, f = 1 - .93 * u; return [cx + Math.cos(a) * r * f, cy + Math.sin(a) * r * f]; };
    const D = (u) => { const a = A * u, f = 1 - .93 * u; return [r * (-Math.sin(a) * A * f + Math.cos(a) * -.93), r * (Math.cos(a) * A * f + Math.sin(a) * -.93)]; };
    const n = 48, hh = 1 / n; let d = `M${P(0).map((v) => v.toFixed(1)).join(' ')}`;
    for (let i = 0; i < n; i++) {
      const u0 = i * hh, u1 = u0 + hh, p0 = P(u0), p1 = P(u1), d0 = D(u0), d1 = D(u1);
      d += ` C${(p0[0] + d0[0] * hh / 3).toFixed(1)} ${(p0[1] + d0[1] * hh / 3).toFixed(1)} ${(p1[0] - d1[0] * hh / 3).toFixed(1)} ${(p1[1] - d1[1] * hh / 3).toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
    }
    box.style.setProperty('--caminho', `path("${d}")`);
    box.style.setProperty('--t', Math.round(cel ? Math.min(w * .17, 80) : Math.min(130, Math.max(70, w * .075))) + 'px');
  }
  caminho(); const ro = new ResizeObserver(caminho); ro.observe(box);
  let base = 0, empurra = 0, vivo = true, t0 = performance.now(), antes = t0;
  const pinta = (agora) => {
    if (!vivo) return;
    const dt = Math.min(40, agora - antes); antes = agora;
    if (!RM) { base += dt * .0012; const passo = empurra * (1 - Math.exp(-dt / 110)); base += passo; empurra -= passo; }
    const intro = agora - t0;
    tiles.forEach((el, i) => {
      const d = (((base + (i * 100) / N) % 100) + 100) % 100;
      let op = Math.min(1, d / 8, (100 - d) / 8), dist = d, sc = 1;
      const atraso = (d / 100) * 900, k = RM ? 1 : clamp((intro - atraso) / 800); const e = Math.sin((k * Math.PI) / 2);
      if (k < 1) { dist = Math.max(0, d - 2.4 * (1 - e)); op *= e; sc = .8 + .2 * e; }
      el.style.offsetDistance = dist + '%'; el.style.opacity = op.toFixed(3); el.style.zIndex = 1 + Math.floor(d / 10); el.style.scale = sc;
    });
    requestAnimationFrame(pinta);
  };
  requestAnimationFrame(pinta);
  const roda = (e) => { e.preventDefault(); empurra += clamp(e.deltaY, -400, 400) * .006; };
  box.addEventListener('wheel', roda, { passive: false });
  let ty = null; box.addEventListener('pointerdown', (e) => (ty = e.clientY)); addEventListener('pointerup', () => (ty = null));
  box.addEventListener('pointermove', (e) => { if (ty == null) return; empurra += (ty - e.clientY) * .012; ty = e.clientY; });
  const tecla = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') empurra += 1.2; if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') empurra -= 1.2; };
  addEventListener('keydown', tecla);
  box.addEventListener('click', (e) => { const b = e.target.closest('.espiral__foto'); if (!b || editor.ativo) return; const f = fotos[b.dataset.item]; focar(corpo, f.src, f.titulo, f.legenda); });
  return { destruir() { vivo = false; ro.disconnect(); removeEventListener('keydown', tecla); } };
}

// 2) anel 3D de identidades
function salaAnel(corpo) {
  const itens = C.identidades; const n = itens.length;
  corpo.innerHTML = `<div class="anel"><div class="anel__palco" data-lista="identidades">${itens.map((it, i) => `<div class="anel__item" data-item="${i}">${im(`identidades.${i}.src`, it.nome, '', 'logo / mockup · 3:2')}</div>`).join('')}</div>
    <div class="anel__legenda" aria-live="polite"></div><div class="anel__setas"><button type="button" data-a="-1" aria-label="Anterior">←</button><button type="button" data-a="1" aria-label="Próximo">→</button></div></div>`;
  const anel = $('.anel', corpo), palco = $('.anel__palco', corpo), leg = $('.anel__legenda', corpo), els = $$('.anel__item', corpo);
  let w = 0, R = 0;
  const medir = () => { w = Math.min(anel.clientWidth * (anel.clientWidth < 720 ? .7 : .36), 560); palco.style.setProperty('--w', w + 'px'); R = n > 2 ? (w / 2) / Math.tan(Math.PI / n) * 1.12 : w; };
  medir(); const ro = new ResizeObserver(medir); ro.observe(anel);
  let alvo = 0, x = 0, v = 0, vivo = true, atual = -1, antes = performance.now();
  const passo = 360 / n;
  const legenda = (i) => { const it = itens[i]; leg.innerHTML = `<strong class="${vazio(it.nome) ? 'vazio' : ''}">${esc(it.nome)}</strong><span>${esc(it.tipo)}</span><p>${esc(it.texto)}</p>`; };
  (function laco(agora) {
    if (!vivo) return;
    const dt = Math.min(.05, (agora - antes) / 1000); antes = agora;
    if (RM) x = alvo; else { const K = 95, Cc = 2 * Math.sqrt(K) * .85; v += (-K * (x - alvo) - Cc * v) * dt; x += v * dt; }
    palco.style.transform = `translateZ(${-R}px) rotateY(${-x}deg)`;
    els.forEach((el, i) => {
      const a = i * passo; const rel = ((((a - x) % 360) + 540) % 360) - 180; const cos = Math.cos((rel * Math.PI) / 180);
      el.style.transform = `rotateY(${a}deg) translateZ(${R}px)`; el.style.opacity = clamp(.25 + cos * .9).toFixed(3); el.style.filter = cos < .9 ? `saturate(${clamp(.4 + cos * .6)})` : '';
    });
    const fr = ((Math.round(x / passo) % n) + n) % n; if (fr !== atual) { atual = fr; legenda(fr); }
    requestAnimationFrame(laco);
  })(antes);
  let arr = null;
  anel.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || (editor.ativo && e.target.closest('[data-img]'))) return; arr = { x: e.clientX, a: alvo, t: performance.now() }; anel.classList.add('arrastando'); anel.setPointerCapture(e.pointerId); });
  anel.addEventListener('pointermove', (e) => { if (!arr) return; alvo = arr.a - (e.clientX - arr.x) * .3; });
  anel.addEventListener('pointerup', () => { if (!arr) return; arr = null; anel.classList.remove('arrastando'); alvo = Math.round(alvo / passo) * passo; });
  $$('.anel__setas button', corpo).forEach((b) => b.addEventListener('click', () => { alvo = (Math.round(alvo / passo) + +b.dataset.a) * passo; }));
  const tecla = (e) => { if (e.key === 'ArrowRight') alvo += passo; if (e.key === 'ArrowLeft') alvo -= passo; };
  addEventListener('keydown', tecla);
  anel.addEventListener('wheel', (e) => { e.preventDefault(); if (Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8 || anel.trava) return; alvo += Math.sign(e.deltaY || e.deltaX) * passo; anel.trava = true; setTimeout(() => (anel.trava = false), 380); }, { passive: false });
  return { destruir() { vivo = false; ro.disconnect(); removeEventListener('keydown', tecla); } };
}

// 3) índice de campanhas com prévia que segue o cursor
function salaIndice(corpo) {
  const cs = C.campanhas;
  corpo.innerHTML = `<ul class="indice" data-lista="campanhas">${cs.map((c, i) => `
    <li data-item="${i}"><div class="linha" role="button" tabindex="0" data-i="${i}">
      <span class="n">${String(i + 1).padStart(2, '0')}</span>
      <span class="nome">${t(`campanhas.${i}.nome`)}</span>
      <span class="tipo">${t(`campanhas.${i}.tipo`)}</span>
      ${c.src ? `<img class="mini" src="${esc(c.src)}" alt="" loading="lazy">` : ''}
    </div></li>`).join('')}</ul><div class="previa" aria-hidden="true"><img alt=""></div>`;
  const pv = $('.previa', corpo), pimg = $('img', pv); let mx = 0, my = 0, px = 0, py = 0, vivo = true;
  const mov = (e) => { mx = e.clientX; my = e.clientY; };
  addEventListener('pointermove', mov);
  (function laco() { if (!vivo) return; px = lerp(px, mx, .18); py = lerp(py, my, .18); pv.style.left = px + 24 + 'px'; pv.style.top = py - 90 + 'px'; requestAnimationFrame(laco); })();
  $$('.linha', corpo).forEach((l) => {
    const c = cs[l.dataset.i];
    l.addEventListener('pointerenter', () => { if (TOQUE || !c.src) return; pimg.src = c.src; pv.classList.add('on'); });
    l.addEventListener('pointerleave', () => pv.classList.remove('on'));
    const abre = () => { if (editor.ativo) return; pv.classList.remove('on'); focar(corpo, c.src, c.nome, `${c.tipo} — ${c.texto}`); };
    l.addEventListener('click', abre); l.addEventListener('keydown', (e) => e.key === 'Enter' && abre());
  });
  return { destruir() { vivo = false; removeEventListener('pointermove', mov); } };
}

// 4) sites vivos num navegador de brinquedo
function salaSites(corpo) {
  const ss = C.sites;
  corpo.innerHTML = `<div class="browser"><div class="browser__barra" role="tablist" data-lista="sites"><span class="bolas" aria-hidden="true"><i></i><i></i><i></i></span>
    ${ss.map((s, i) => `<button class="aba" role="tab" type="button" data-item="${i}" data-i="${i}" aria-selected="${i === 0}">${esc(s.nome)}</button>`).join('')}
    <a class="browser__abrir" target="_blank" rel="noopener">abrir ↗</a></div><div class="browser__tela"></div></div>`;
  const tela = $('.browser__tela', corpo), abrir = $('.browser__abrir', corpo);
  let atual = 0;
  const escala = () => { const f = $('iframe', tela); if (!f) return; const vw = tela.clientWidth < 700 ? 390 : 1440; const s = tela.clientWidth / vw; f.style.width = vw + 'px'; f.style.height = tela.clientHeight / s + 'px'; f.style.transform = `scale(${s})`; };
  const mostra = (i) => {
    atual = i; const s = ss[i];
    $$('.aba', corpo).forEach((a) => a.setAttribute('aria-selected', a.dataset.i == i));
    tela.innerHTML = (s.url ? `<iframe src="${esc(s.url)}" title="${esc(s.nome)}" loading="lazy" allow="autoplay; fullscreen"></iframe>` : `<div class="ph" style="position:absolute;inset:0;border:0">link do site aqui (modo edição → dados)</div>`)
      + `<div class="browser__info"><strong>${esc(s.nome)}</strong>${esc(s.descricao)}${s.credito ? `<br><small>${esc(s.credito)}</small>` : ''}</div>`;
    abrir.href = s.url || '#'; abrir.style.visibility = s.url ? 'visible' : 'hidden';
    escala();
  };
  mostra(0);
  $$('.aba', corpo).forEach((a) => a.addEventListener('click', () => !editor.ativo && mostra(+a.dataset.i)));
  const ro = new ResizeObserver(escala); ro.observe(tela);
  return { destruir() { ro.disconnect(); } };
}

/* ================= LAB: bichinhos com física ================= */
function lab() {
  let caixa = null, cv = null, cx = null, corpos = [], vivo = false, arr = null, w = 0, h = 0, dpr = 1;
  const imgs = {}; const nomes = ['fada-rosa', 'fada-unicornio', 'sol-amarelo', 'sol-rosa', 'morcego', 'estrela-1', 'estrela-2', 'estrela-3', 'brilho-azul'];
  nomes.forEach((n) => { const i = new Image(); i.src = `media/logo/${n}.webp`; imgs[n] = i; });
  const tam = { 'fada-rosa': .2, 'fada-unicornio': .24, 'sol-amarelo': .13, 'sol-rosa': .18, morcego: .2, 'estrela-1': .08, 'estrela-2': .08, 'estrela-3': .08, 'brilho-azul': .09 };
  const novo = (n, x, y) => { const m = MAPA.el[n]; const base = Math.min(w, 900) * tam[n]; const s = base / Math.max(m[2], m[3]); const bw = m[2] * s, bh = m[3] * s;
    return { n, x, y, vx: (Math.random() - .5) * 300, vy: 0, a: (Math.random() - .5), va: 0, w: bw, h: bh, r: Math.max(bw, bh) * .42 }; };
  function ligar() {
    caixa = $('.caixa'); if (!caixa) return; cv = $('canvas', caixa); cx = cv.getContext('2d');
    const medir = () => { dpr = Math.min(2, devicePixelRatio || 1); w = caixa.clientWidth; h = caixa.clientHeight; cv.width = w * dpr; cv.height = h * dpr; };
    medir(); new ResizeObserver(medir).observe(caixa);
    corpos = nomes.map((n, i) => novo(n, w * (.15 + (i % 5) * .17), -80 - i * 70));
    new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) laco(performance.now()); }, { threshold: .05 }).observe(caixa);
    const pos = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', (e) => { const [x, y] = pos(e); const c = [...corpos].reverse().find((c) => Math.hypot(c.x - x, c.y - y) < c.r); if (!c) { poeira.soltar(e.clientX, e.clientY, 10); return; } arr = { c, x, y, t: performance.now(), vx: 0, vy: 0 }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', (e) => { if (!arr) return; const [x, y] = pos(e); const agora = performance.now(), dt = Math.max(1, agora - arr.t) / 1000; arr.vx = (x - arr.x) / dt; arr.vy = (y - arr.y) / dt; arr.c.x = x; arr.c.y = y; arr.x = x; arr.y = y; arr.t = agora; });
    const solta = () => { if (!arr) return; arr.c.vx = clamp(arr.vx, -2500, 2500); arr.c.vy = clamp(arr.vy, -2500, 2500); arr.c.va = arr.vx / 400; arr = null; cv.style.cursor = ''; };
    cv.addEventListener('pointerup', solta); cv.addEventListener('pointercancel', solta);
    $('[data-pedido]').addEventListener('click', (e) => { const n = ['estrela-1', 'estrela-2', 'estrela-3', 'brilho-azul'][(Math.random() * 4) | 0]; corpos.push(novo(n, w * (.2 + Math.random() * .6), -60)); if (corpos.length > 40) corpos.splice(9, 1); const r = cv.getBoundingClientRect(); poeira.soltar(r.left + w / 2, r.top + 20, 16, 1.2); });
    $('[data-baguncar]').addEventListener('click', () => corpos.forEach((c) => { c.vy -= 900 + Math.random() * 700; c.vx += (Math.random() - .5) * 1400; c.va += (Math.random() - .5) * 8; }));
  }
  let antes = 0;
  function laco(agora) {
    if (!vivo || !cx) return;
    const dt = Math.min(.033, (agora - (antes || agora)) / 1000); antes = agora;
    const sub = 3, hdt = dt / sub;
    for (let s = 0; s < sub; s++) {
      for (const c of corpos) {
        if (arr && arr.c === c) continue;
        if (!RM) c.vy += 1900 * hdt;
        c.x += c.vx * hdt; c.y += c.vy * hdt; c.a += c.va * hdt; c.va *= .995;
        if (c.y + c.r > h) { c.y = h - c.r; c.vy *= -.42; c.vx *= .93; c.va = c.vx / 260; }
        if (c.x - c.r < 0) { c.x = c.r; c.vx *= -.55; } if (c.x + c.r > w) { c.x = w - c.r; c.vx *= -.55; }
      }
      for (let i = 0; i < corpos.length; i++) for (let j = i + 1; j < corpos.length; j++) {
        const a = corpos[i], b = corpos[j]; const dx = b.x - a.x, dy = b.y - a.y; const d = Math.hypot(dx, dy) || .01, m = a.r + b.r;
        if (d < m) { const nx = dx / d, ny = dy / d, o = (m - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const j2 = -1.35 * rv / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny; } }
      }
    }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h);
    for (const c of corpos) { const im = imgs[c.n]; if (!im.complete) continue; cx.save(); cx.translate(c.x, c.y); cx.rotate(c.a); cx.drawImage(im, -c.w / 2, -c.h / 2, c.w, c.h); cx.restore(); }
    requestAnimationFrame(laco);
  }
  return { ligar };
}

/* ================= CONTATO ================= */
function contato() {
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copiar]'); if (!b || editor.ativo) return;
    const email = C.contato.email;
    if (vazio(email)) { aviso('E-mail ainda não preenchido'); return; }
    try { await navigator.clipboard.writeText(email); aviso('E-mail copiado ✦ ' + email); } catch { aviso(email); }
    const r = b.getBoundingClientRect(); poeira.soltar(r.left + r.width / 2, r.top, 30, 1.8);
  });
  // botão magnético
  if (TOQUE || RM) return;
  addEventListener('pointermove', (e) => {
    const b = $('[data-copiar]'); if (!b) return; const r = b.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy);
    b.style.translate = d < 160 ? `${(dx * .25).toFixed(1)}px ${(dy * .3).toFixed(1)}px` : '0 0';
  }, { passive: true });
}

/* ================= INÍCIO ================= */
async function iniciar() {
  const [cont, mapa] = await Promise.all([
    fetch('content.json', { cache: 'no-cache' }).then((r) => r.json()),
    fetch('media/logo/mapa.json').then((r) => r.json()),
  ]);
  MAPA = mapa; C = cont;
  try { const r = localStorage.getItem(RASCUNHO); if (r) { C = JSON.parse(r); document.documentElement.classList.add('tem-rascunho'); } } catch {}

  if (!RM) { lenis = new Lenis({ lerp: .1, smoothWheel: true }); document.documentElement.classList.add('lenis'); (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now()); }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const h = a.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); lenis ? lenis.scrollTo(h, { duration: 1.4 }) : $(h).scrollIntoView(); } }));

  montarEntrada();
  render();
  letreiro(); pilha(); contato();
  const L = lab(); L.ligar();
  document.addEventListener('click', (e) => { const c = e.target.closest('[data-porta]'); if (c && !editor.ativo) abrirSala(c.dataset.porta, { clientX: e.clientX || innerWidth / 2, clientY: e.clientY || innerHeight / 2, currentTarget: c }); });
  rolagemEntrada();
  const imgs = $$('#logo img').map((i) => i.decode?.().catch(() => {}));
  await Promise.race([Promise.all([document.fonts?.ready, ...imgs]), new Promise((r) => setTimeout(r, 2500))]);
  animarEntrada();

  // modo edição
  const abrirEditor = async () => { if (editor.ativo) return; const m = await import('./editor.js'); m.ligar({ C: () => C, setC: (n) => (C = n), pegar, por, render: () => { render(); }, salvarRascunho, aviso, editor, RASCUNHO }); };
  if (location.hash === '#editar') abrirEditor();
  addEventListener('hashchange', () => location.hash === '#editar' && abrirEditor());
  addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); abrirEditor(); } });
  let cliques = 0, tc; document.addEventListener('click', (e) => { if (!e.target.closest('.rodape__morcego')) return; cliques++; clearTimeout(tc); tc = setTimeout(() => (cliques = 0), 900); if (cliques >= 3) { cliques = 0; abrirEditor(); } });
  window.__delulu = { get C() { return C; }, abrirSala, fecharSala };
}
iniciar();
