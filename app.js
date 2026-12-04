// the delulu labs — v3
// Tudo que é texto vem do content.json. Modo edição: #editar, Ctrl+Shift+E ou 3 cliques no morceguinho do rodapé.
import Lenis from './vendor/lenis.mjs';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOQUE = matchMedia('(hover: none)').matches;
const RASCUNHO = 'delulu-rascunho-v3';
const CORES = ['#00FF01', '#C8B8FF', '#FF9ED8', '#FFE45C', '#9EE6FF'];

let C = {}, MAPA = null, lenis = null;
const editor = { ativo: false, marcar: () => {} };

/* ---------- conteúdo ---------- */
const pegar = (p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
function por(p, v) { const ks = p.split('.'); const ult = ks.pop(); const o = ks.reduce((o, k) => o[k], C); o[ult] = v; }
const vazio = (s) => !s || String(s).trim().startsWith('[');
const t = (p, tag = 'span', cls = '') => { const v = pegar(p) ?? ''; return `<${tag} data-k="${p}" class="${cls}${vazio(v) ? ' vazio' : ''}">${esc(v)}</${tag}>`; };
const im = (p, alt = '', extra = '') => { const v = pegar(p); return v && !vazio(v) ? `<img src="${esc(v)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-img="${p}" ${extra}>` : `<div class="ph" data-img="${p}"><span>${esc(alt || 'imagem')}</span></div>`; };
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
      cx.globalAlpha = 1 - k * k; cx.fillStyle = p.c; estrela(p.x, p.y, p.r * (1 - k * .7), p.a);
    }
    if (ps.length) requestAnimationFrame(laco); else { rodando = false; cx.clearRect(0, 0, w, h); }
  }
  function add(p) { if (RM) return; ps.push(p); if (ps.length > 260) ps.shift(); if (!rodando) { rodando = true; requestAnimationFrame(laco); } }
  return {
    soltar(x, y, n = 14, f = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (1.5 + Math.random() * 4) * f; add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, g: .08, r: 3 + Math.random() * 6, a: Math.random() * 3, va: (Math.random() - .5) * .2, c: CORES[(Math.random() * CORES.length) | 0], n: performance.now(), vida: 600 + Math.random() * 600 }); } },
    rastro(x, y, c) { add({ x: x + (Math.random() - .5) * 10, y: y + (Math.random() - .5) * 10, vx: (Math.random() - .5) * .8, vy: Math.random() * .6, g: .02, r: 2 + Math.random() * 4.5, a: Math.random() * 3, va: .05, c: c || CORES[(Math.random() * CORES.length) | 0], n: performance.now(), vida: 500 + Math.random() * 500 }); },
  };
})();

/* ================= LOGO: PALCO ================= */
const PROF = { nome: .25, bicho: 1, estrela: .6 };
function montarPalco() {
  const palco = $('#palco');
  palco.innerHTML = MAPA.el.map((e) => `<div class="pc" data-id="${e.id}" data-tipo="${e.tipo}" style="left:${e.x}%;top:${e.y}%;width:${e.w}%;height:${e.h}%;z-index:${e.tipo === 'nome' ? 1 : 2}"><img src="media/logo/${e.id}.webp" alt="" draggable="false"></div>`).join('');
  return palco;
}

function entrada() {
  const palco = $('#palco');
  const pc = (id) => $(`.pc[data-id="${id}"]`, palco);
  const anims = [];
  const A = (el, kf, o) => { if (!el) return; const a = el.animate(kf, { fill: 'backwards', ...o }); anims.push(a); return a; };
  const expo = 'cubic-bezier(.16,1,.3,1)', mola = 'cubic-bezier(.34,1.56,.64,1)';
  // grade do laboratório
  A($('.hero__grade .h'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 900, easing: expo, fill: 'both' });
  A($('.hero__grade .v'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 900, delay: 120, easing: expo, fill: 'both' });
  $$('.canto--1,.canto--2,.canto--3').forEach((c, i) => A(c, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 150 + i * 80, easing: expo, fill: 'both' }));
  // contador
  const b = $('.contador b'); const t0 = performance.now();
  (function conta() { const k = clamp((performance.now() - t0) / 2000, 0, 1); b.textContent = String(Math.round((1 - Math.pow(1 - k, 3)) * 100)).padStart(3, '0'); if (k < 1 && document.body.classList.contains('intro')) requestAnimationFrame(conta); })();
  // nome: escrito da esquerda pra direita
  A(pc('delulu'), [{ clipPath: 'inset(-5% 100% -5% -5%)', scale: 1.06 }, { clipPath: 'inset(-5% -5% -5% -5%)', scale: 1 }], { duration: 1100, delay: 350, easing: 'cubic-bezier(.65,0,.35,1)' });
  A(pc('the'), [{ translate: '0 -120%', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 800, delay: 1050, easing: mola });
  A(pc('labs'), [{ translate: '60% 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 800, delay: 1150, easing: mola });
  // bichos voando
  const voo = {
    'fada-verde': [{ translate: '-75vw 35vh', rotate: '-30deg', scale: .5, opacity: 1 }, { translate: '-32vw -18vh', rotate: '12deg', scale: .8, offset: .55 }, { translate: '0 0', rotate: '0deg', scale: 1, opacity: 1 }],
    'fada-rosa': [{ translate: '70vw -30vh', rotate: '35deg', scale: .5, opacity: 1 }, { translate: '28vw 12vh', rotate: '-10deg', scale: .85, offset: .5 }, { translate: '0 0', rotate: '0deg', scale: 1, opacity: 1 }],
    morcego: [{ translate: '-20vw 60vh', rotate: '40deg', scale: .3, opacity: 1 }, { translate: '10vw 6vh', rotate: '-15deg', scale: 1.1, offset: .6 }, { translate: '0 0', rotate: '0deg', scale: 1, opacity: 1 }],
  };
  Object.entries(voo).forEach(([id, kf], i) => A(pc(id), kf, { duration: 1500, delay: 650 + i * 160, easing: 'cubic-bezier(.3,.7,.2,1)' }));
  ['sol-amarelo', 'sol-roxo'].forEach((id, i) => A(pc(id), [{ scale: 0, rotate: '-200deg' }, { scale: 1, rotate: '0deg' }], { duration: 1000, delay: 1300 + i * 140, easing: mola }));
  $$('.pc[data-tipo="estrela"]', palco).forEach((e, i) => A(e, [{ scale: 0, rotate: '-90deg', opacity: 0 }, { scale: 1, rotate: '0deg', opacity: 1 }], { duration: 700, delay: 1250 + ((i * 97) % 900), easing: mola }));
  // rastro dos bichos durante o voo
  const voadores = Object.keys(voo).map(pc);
  (function rastro() {
    if (!document.body.classList.contains('intro')) return;
    voadores.forEach((el, i) => { const r = el.getBoundingClientRect(); if (r.width) faiscas.rastro(r.left + r.width * .5, r.top + r.height * .55, CORES[i + 1]); });
    requestAnimationFrame(rastro);
  })();

  let feito = false;
  const fim = () => {
    if (feito) return; feito = true;
    anims.forEach((a) => { try { a.finish(); } catch {} });
    document.body.classList.remove('intro');
    $('.contador').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
    $$('.hero__base > *').forEach((el, i) => el.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: i * 120, easing: expo, fill: 'forwards' }));
    lenis?.start();
    ocioso();
  };
  if (RM) { fim(); return; }
  lenis?.stop();
  setTimeout(fim, 2700);
  $('.pular-intro').addEventListener('click', fim);
  addEventListener('keydown', fim, { once: true });
}

// movimento contínuo do logo: flutuar, piscar, parallax pelo mouse
function ocioso() {
  const palco = $('#palco'); const pcs = $$('.pc', palco).map((el, i) => ({ el, tipo: el.dataset.tipo, id: el.dataset.id, f: i * 1.7 }));
  let mx = 0, my = 0, sx = 0, sy = 0, vivo = true;
  if (!TOQUE) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  new IntersectionObserver(([e]) => { vivo = e.isIntersecting; if (vivo) requestAnimationFrame(laco); }).observe($('.hero'));
  function laco(ms) {
    if (!vivo) return;
    const s = ms / 1000; sx += (mx - sx) * .06; sy += (my - sy) * .06;
    for (const p of pcs) {
      const d = PROF[p.tipo] * 26; let tx = -sx * d, ty = -sy * d, r = 0, sc = 1;
      if (RM) { p.el.style.transform = ''; continue; }
      if (p.tipo === 'bicho') { ty += Math.sin(s * 1.3 + p.f) * 7; r = Math.sin(s * .9 + p.f) * 3; }
      if (p.id.startsWith('sol')) r = s * 14 % 360;
      if (p.id === 'morcego') { sc = 1; ty += Math.sin(s * 2.2) * 9; }
      if (p.tipo === 'estrela') { sc = 1 + Math.sin(s * 2.4 + p.f) * .14; r = Math.sin(s + p.f) * 12; }
      if (p.tipo === 'nome') { ty += Math.sin(s * .8) * 2; }
      p.el.style.transform = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    }
    requestAnimationFrame(laco);
  }
  requestAnimationFrame(laco);
  // tocar nos bichos solta estrelinha
  palco.addEventListener('pointerenter', (e) => { if (e.target.dataset?.tipo === 'bicho') cutucar(e.target); }, true);
  palco.addEventListener('click', (e) => { const b = e.target.closest('.pc[data-tipo="bicho"]'); if (b) cutucar(b, 24); else faiscas.soltar(e.clientX, e.clientY, 12); });
  function cutucar(el, n = 12) {
    const r = el.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 2, n, 1.2);
    $('img', el).animate([{ scale: 1 }, { scale: 1.16, rotate: '-6deg' }, { scale: 1 }], { duration: 600, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  }
  // rastro do cursor só no hero
  if (!TOQUE) $('.hero').addEventListener('pointermove', (e) => { if (Math.random() < .35) faiscas.rastro(e.clientX, e.clientY); });
}

/* ================= RENDER ================= */
function render() {
  document.title = C.meta.titulo;
  $$('[data-k]').forEach((el) => { if (el.closest('main > section:not(.hero):not(.manifesto):not(.servicos)')) return; const v = pegar(el.dataset.k) ?? ''; if (document.activeElement !== el) el.textContent = v; el.classList.toggle('vazio', vazio(v)); });
  $('.manifesto__t').setAttribute('data-surge', ''); $('.manifesto__p').setAttribute('data-surge', ''); $('.manifesto__p').style.setProperty('--d', 3);

  // letreiro
  const um = C.letreiro.map((x, i) => `<span>${esc(x)}<img src="media/logo/${['estrela-03', 'estrela-07', 'sol-amarelo', 'estrela-09'][i % 4]}.webp" alt=""></span>`).join('');
  $('.letreiro__trilho').innerHTML = um + um + um;

  // serviços
  $('.sanfona').innerHTML = C.servicos.map((s, i) => `<div class="cartao${i === 0 ? ' aberto' : ''}${s.capa && !vazio(s.capa) ? ' tem-foto' : ''}" role="button" tabindex="0" data-servico="${s.id}" style="--cor:${esc(s.cor)}" data-surge>
      <div class="cartao__img${s.capa && !vazio(s.capa) ? '' : ' sem-foto'}" data-rotulo="[foto de capa]">${s.capa && !vazio(s.capa) ? `<img src="${esc(s.capa)}" alt="" loading="lazy" data-img="servicos.${i}.capa">` : `<span data-img="servicos.${i}.capa" style="position:absolute;inset:0"></span>`}</div>
      <span class="cartao__n">${String(i + 1).padStart(2, '0')}</span>
      ${t(`servicos.${i}.nome`, 'h3', 'cartao__nome')}
      ${t(`servicos.${i}.frase`, 'p', 'cartao__frase')}
      <span class="cartao__ver">ver tudo →</span></div>`).join('');
  $$('.cartao').forEach((c, i) => c.style.setProperty('--d', i));

  // storymaker
  const S = C.story;
  $('.story').innerHTML = `<div class="story__topo">
      <span class="etq"><span>02 — ${esc(S.etiqueta)}</span><span>fotos e vídeos ilimitados</span></span>
      <h2 data-surge>${tituloComMarca('story.titulo', 'celular')}</h2>
      ${t('story.texto', 'p', 'story__txt')}
      <div class="story__eventos" data-surge>${t('story.eventos_titulo', 'span', 'etq')}<ul class="chips">${S.eventos.map((e, i) => `<li>${t(`story.eventos.${i}`)}</li>`).join('')}</ul></div>
    </div>
    <div class="reels" tabindex="0" aria-roledescription="carrossel" aria-label="Vídeos de eventos">${S.reels.map((r, i) => `<div class="reel" data-i="${i}">${r.video && !vazio(r.video) ? `<video src="${esc(r.video)}" ${r.capa ? `poster="${esc(r.capa)}"` : ''} muted loop playsinline preload="none"></video>` : r.capa && !vazio(r.capa) ? `<img src="${esc(r.capa)}" alt="" loading="lazy" data-img="story.reels.${i}.capa">` : `<div class="ph" data-img="story.reels.${i}.capa"><span>[vídeo 9:16]</span></div>`}<div class="reel__ui"><i></i><i></i><i></i></div>${t(`story.reels.${i}.legenda`, 'span', 'reel__leg')}</div>`).join('')}</div>
    <div class="reels__ctrl"><button type="button" data-reel="-1" aria-label="Vídeo anterior">←</button><span class="etq">${esc(S.reels_titulo)}</span><button type="button" data-reel="1" aria-label="Próximo vídeo">→</button></div>
    <div class="pack">${S.pack.map((p, i) => `<div data-surge style="--d:${i}">${t(`story.pack.${i}.n`, 'b')}${t(`story.pack.${i}.t`)}</div>`).join('')}</div>
    <div class="kit">${t('story.kit_titulo', 'h3')}<ol>${S.kit.map((k, i) => `<li>${t(`story.kit.${i}.item`, 'b')}${t(`story.kit.${i}.pra`)}</li>`).join('')}</ol></div>
    <div class="story__fim"><a class="btn" data-whats data-msg="${esc(C.servicos.find((s) => s.id === 'storymaker')?.msg || '')}" href="#contato"><i></i>quero storymaker no meu evento</a></div>`;

  // trabalhos
  const T = C.trabalhos;
  $('.trabalhos').innerHTML = `<header class="cab"><span class="etq"><span>03 — trabalhos</span><span>${T.itens.length} peças</span></span>${t('trabalhos.titulo', 'h2')}${t('trabalhos.sub', 'p')}</header>
    <div class="filtros" role="group" aria-label="Filtrar trabalhos">${T.filtros.map((f, i) => `<button type="button" data-filtro="${f.id}" aria-pressed="${i === 0}">${esc(f.nome)}<sup>${f.id === 'tudo' ? T.itens.length : T.itens.filter((x) => x.tipo === f.id).length}</sup></button>`).join('')}</div>
    <div class="mosaico">${T.itens.map((x, i) => `<button type="button" class="peca" data-i="${i}" data-tipo="${x.tipo}" data-formato="${x.formato || 'quadrado'}" aria-label="Ver ${esc(x.titulo)}">${im(`trabalhos.itens.${i}.src`, x.titulo)}<span class="peca__leg">${esc(x.titulo)}</span></button>`).join('')}</div>`;

  // como funciona
  const cores = ['var(--lilas)', 'var(--verde)', 'var(--rosa)', 'var(--amarelo)'];
  $('.como').innerHTML = `<header class="cab"><span class="etq"><span>04 — processo</span><span>sem mistério</span></span>${t('processo.titulo', 'h2')}<p></p></header>
    <div class="passos">${C.processo.passos.map((p, i) => `<article class="passo" style="--i:${i};--c:${cores[i % 4]}"><span class="passo__n">${String(i + 1).padStart(2, '0')}</span>${t(`processo.passos.${i}.titulo`, 'h3')}${t(`processo.passos.${i}.texto`, 'p')}</article>`).join('')}</div>`;

  // sobre
  $('.sobre').innerHTML = `<figure data-surge><div class="sobre__foto">${im('sobre.foto', 'Harley Luiz')}</div><img class="sobre__fada" src="media/logo/fada-rosa.webp" alt=""><figcaption>${t('sobre.legenda')}</figcaption></figure>
    <div data-surge style="--d:2"><span class="etq" style="color:var(--cinza)">05 — quem tá por trás</span>${t('sobre.titulo', 'h2')}${t('sobre.texto', 'p')}<ul>${C.sobre.fatos.map((f, i) => `<li>${t(`sobre.fatos.${i}`)}</li>`).join('')}</ul></div>`;

  // depoimentos
  const tw = C.depoimentos.itens.map((d, i) => `<article class="tweet"><div class="tweet__quem"><div class="tweet__foto">${d.foto && !vazio(d.foto) ? `<img src="${esc(d.foto)}" alt="" data-img="depoimentos.itens.${i}.foto">` : `<span data-img="depoimentos.itens.${i}.foto" style="display:block;width:100%;height:100%"></span>`}</div><div>${t(`depoimentos.itens.${i}.nome`, 'b')}${t(`depoimentos.itens.${i}.arroba`, 'small')}</div></div>${t(`depoimentos.itens.${i}.texto`, 'p')}</article>`).join('');
  $('.depo').innerHTML = `<header class="cab"><span class="etq"><span>06 — depoimentos</span><span>passa o mouse pra parar</span></span>${t('depoimentos.titulo', 'h2')}${t('depoimentos.sub', 'p')}</header><div class="tweets">${tw}${tw.replace(/data-k="[^"]*"/g, '')}</div>`;

  // faculdade
  const F = C.faculdade;
  $('.facul').innerHTML = `<header class="cab"><span class="etq"><span>07 — da faculdade</span><span>publicidade e propaganda · UVV</span></span>${t('faculdade.titulo', 'h2')}${t('faculdade.texto', 'p')}</header>
    <div class="indice">${F.cases.map((c, i) => `<div class="caso" data-caso="${i}">
      <button type="button" class="caso__btn" aria-expanded="false" data-capa="${esc(c.capa)}"><span class="etq">${String(i + 1).padStart(2, '0')}</span><span>${t(`faculdade.cases.${i}.titulo`, 'span', 'caso__t')}<br>${t(`faculdade.cases.${i}.tag`, 'span', 'etq')}</span><span class="caso__mais" aria-hidden="true">+</span></button>
      <div class="caso__corpo"><div><div class="caso__info"><dl>
        <div><dt>o que foi</dt><dd>${t(`faculdade.cases.${i}.texto`)}</dd></div>
        <div><dt>resultado</dt><dd>${t(`faculdade.cases.${i}.resultado`)}</dd></div>
        <div><dt>quem fez</dt><dd>${t(`faculdade.cases.${i}.equipe`)}</dd></div></dl>
        <div class="caso__imgs">${[c.capa, ...(c.imagens || [])].filter((x) => x && !vazio(x)).map((src) => `<button type="button" data-luz-caso="${i}" data-src="${esc(src)}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('') || `<div class="ph" data-img="faculdade.cases.${i}.capa"><span>[imagens do projeto]</span></div>`}</div>
      </div></div></div></div>`).join('')}</div>
    <div class="sites">${t('faculdade.sites_titulo', 'h3')}<div class="navegador"><div class="navegador__barra" role="tablist">${F.sites.map((s, i) => `<button class="aba" role="tab" type="button" data-site="${i}" aria-selected="${i === 0}">${esc(s.nome)}</button>`).join('')}</div><div class="navegador__tela"></div><div class="navegador__rodape"><span class="etq" data-credito></span><a data-abrir target="_blank" rel="noopener">abrir site ↗</a></div></div></div>`;
  if (!$('.previa')) document.body.insertAdjacentHTML('beforeend', '<div class="previa" aria-hidden="true"><img alt=""></div>');

  // faq
  $('.faq').innerHTML = `<div><span class="etq" style="color:var(--cinza)">08 — dúvidas</span>${t('faq_titulo', 'h2')}</div><div>${C.faq.map((f, i) => `<details>${`<summary>${t(`faq.${i}.p`)}</summary>`}${t(`faq.${i}.r`, 'p')}</details>`).join('')}</div>`;

  // fecho
  $('.fecho').innerHTML = `<h2 data-k="fecho.titulo">${esc(C.fecho.titulo)}</h2>${t('fecho.texto', 'p')}
    <a class="btn" data-whats href="#contato"><i></i>${t('fecho.cta')}</a>
    <div class="fecho__mais"><button type="button" data-copiar>${t('fecho.email_rotulo')}</button>${!vazio(C.contato.instagram) ? `<a href="${esc(C.contato.instagram)}" target="_blank" rel="noopener">instagram ↗</a>` : ''}${!vazio(C.contato.tiktok) ? `<a href="${esc(C.contato.tiktok)}" target="_blank" rel="noopener">tiktok ↗</a>` : ''}</div>`;
  $$('[data-k]', $('.rodape')).forEach((el) => { el.textContent = pegar(el.dataset.k); });

  ligarWhats(); surgir(); site(0); reels.ligar(); editor.marcar();
}
// título com uma palavra marcada a marca-texto (mantém o texto editável inteiro)
function tituloComMarca(p, palavra) {
  const v = pegar(p) || ''; const i = v.toLowerCase().lastIndexOf(palavra);
  if (i < 0 || editor.ativo) return t(p);
  return `<span data-k-ver="${p}">${esc(v.slice(0, i))}<mark>${esc(v.slice(i, i + palavra.length))}</mark>${esc(v.slice(i + palavra.length))}</span>`;
}

function ligarWhats() {
  $$('[data-whats]').forEach((a) => {
    const url = whats(a.dataset.msg);
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else { a.href = '#contato'; a.removeAttribute('target'); }
  });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-whats]'); if (!a || editor.ativo) return;
  if (!whats()) { aviso('o número do whats ainda não foi preenchido'); }
  const r = a.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top + r.height / 2, 18, 1.3);
});

/* ---------- aparecer ao rolar ---------- */
const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
function surgir() { $$('[data-surge]:not(.visto), mark:not(.visto), .manifesto:not(.visto), .story h2').forEach((el) => obs.observe(el)); }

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
function abrirSala(id, ev, historico = true) {
  const i = C.servicos.findIndex((s) => s.id === id); if (i < 0) return; const s = C.servicos[i];
  const sala = $('#sala'); foco = document.activeElement;
  const x = ev?.clientX ?? innerWidth / 2, y = ev?.clientY ?? innerHeight / 2;
  sala.style.setProperty('--x', x + 'px'); sala.style.setProperty('--y', y + 'px');
  $('.sala__dentro', sala).innerHTML = `<div class="sala__topo"><span class="etq">${String(i + 1).padStart(2, '0')} / ${String(C.servicos.length).padStart(2, '0')} — serviço</span><button type="button" class="sala__fechar" data-fechar>fechar ✕</button></div>
    <div class="sala__grade"><div>
      <h2 id="sala-t" data-entra>${t(`servicos.${i}.nome`)}</h2>
      ${t(`servicos.${i}.frase`, 'p', 'sala__frase')}
      <h3 data-entra>pra quem é</h3><ul class="chips" data-entra>${s.para.map((p, j) => `<li>${t(`servicos.${i}.para.${j}`)}</li>`).join('')}</ul>
      <h3 data-entra>o que você recebe</h3><ol class="lista" data-entra>${s.recebe.map((p, j) => `<li>${t(`servicos.${i}.recebe.${j}`)}</li>`).join('')}</ol>
      <a class="btn" data-whats data-msg="${esc(s.msg)}" href="#contato" data-entra><i></i>pedir orçamento de ${esc(s.nome)}</a>
    </div><div class="sala__galeria">${s.galeria.map((g, j) => `<figure data-entra style="transition-delay:${120 + j * 70}ms">${g.src && !vazio(g.src) ? `<button type="button" data-luz-sala="${j}"><img src="${esc(g.src)}" alt="${esc(g.legenda)}" loading="lazy" data-img="servicos.${i}.galeria.${j}.src"></button>` : `<button type="button" tabindex="-1">${im(`servicos.${i}.galeria.${j}.src`, g.legenda)}</button>`}<figcaption>${t(`servicos.${i}.galeria.${j}.legenda`)}</figcaption></figure>`).join('')}</div></div>`;
  sala.hidden = false; sala.classList.remove('fechando'); sala.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => sala.classList.add('abrindo')));
  lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  salaAberta = id; ligarWhats(); editor.marcar();
  $('[data-fechar]', sala).focus({ preventScroll: true });
  if (historico) history.pushState({ sala: id }, '', '#' + id);
}
function fecharSala(historico = true) {
  if (!salaAberta) return; const sala = $('#sala');
  sala.classList.add('fechando'); sala.classList.remove('abrindo'); salaAberta = null;
  setTimeout(() => { sala.hidden = true; sala.classList.remove('fechando'); }, 520);
  lenis?.start(); document.documentElement.style.overflow = '';
  foco?.focus?.({ preventScroll: true });
  if (historico && history.state?.sala) history.back();
}
$('#sala').addEventListener('click', (e) => {
  if (e.target.closest('[data-fechar]')) fecharSala();
  const b = e.target.closest('[data-luz-sala]'); if (b && !editor.ativo) { const s = C.servicos.find((x) => x.id === salaAberta); const fotos = s.galeria.filter((g) => g.src && !vazio(g.src)); const alvo = s.galeria[+b.dataset.luzSala]; abrirLuz(fotos.map((g) => ({ src: g.src, leg: g.legenda })), fotos.indexOf(alvo)); }
});
addEventListener('popstate', () => { if (salaAberta) fecharSala(false); else { const id = location.hash.slice(1); if (C.servicos?.some((s) => s.id === id)) abrirSala(id, null, false); } });

/* ================= LIGHTBOX ================= */
let luzLista = [], luzI = 0;
function abrirLuz(lista, i) { if (!lista.length) return; luzLista = lista; luzI = Math.max(0, i); const l = $('#luz'); l.hidden = false; mostrarLuz(); $('.luz__x', l).focus(); lenis?.stop(); }
function mostrarLuz() { const l = $('#luz'), x = luzLista[luzI]; const img = $('img', l); img.src = x.src; img.alt = x.leg || ''; $('figcaption', l).textContent = `${x.leg || ''}  ·  ${luzI + 1}/${luzLista.length}`; img.animate([{ opacity: 0, scale: .97 }, { opacity: 1, scale: 1 }], { duration: 350, easing: 'cubic-bezier(.16,1,.3,1)' }); }
function fecharLuz() { $('#luz').hidden = true; if (!salaAberta) lenis?.start(); }
const passa = (d) => { luzI = (luzI + d + luzLista.length) % luzLista.length; mostrarLuz(); };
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
    $$('[data-filtro]').forEach((b) => b.setAttribute('aria-pressed', b === f));
    const pecas = $$('.peca'); const antes = new Map(pecas.map((p) => [p, p.getBoundingClientRect()]));
    pecas.forEach((p) => p.classList.toggle('escondida', f.dataset.filtro !== 'tudo' && p.dataset.tipo !== f.dataset.filtro));
    pecas.forEach((p) => { if (p.classList.contains('escondida')) return; const a = antes.get(p), d = p.getBoundingClientRect();
      if (!a.width) { p.animate([{ opacity: 0, scale: .9 }, { opacity: 1, scale: 1 }], { duration: 500, easing: 'cubic-bezier(.16,1,.3,1)' }); return; }
      p.animate([{ transform: `translate(${a.left - d.left}px,${a.top - d.top}px) scale(${a.width / d.width},${a.height / d.height})` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' }); });
    return;
  }
  const p = e.target.closest('.peca'); if (p && !editor.ativo) {
    const vis = $$('.peca:not(.escondida)').map((x) => C.trabalhos.itens[+x.dataset.i]).filter((x) => x.src && !vazio(x.src));
    const alvo = C.trabalhos.itens[+p.dataset.i]; if (!alvo.src || vazio(alvo.src)) { aviso('esse espaço ainda tá esperando foto'); return; }
    abrirLuz(vis.map((x) => ({ src: x.src, leg: x.titulo })), vis.indexOf(alvo));
  }
  const lc = e.target.closest('[data-luz-caso]'); if (lc && !editor.ativo) { const c = C.faculdade.cases[+lc.dataset.luzCaso]; const l = [c.capa, ...(c.imagens || [])].filter((x) => x && !vazio(x)); abrirLuz(l.map((src) => ({ src, leg: c.titulo })), l.indexOf(lc.dataset.src)); }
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
    if (r !== atual) { atual = r; cards.forEach((c, i) => { c.classList.toggle('atual', i === r); const v = $('video', c); if (v) { if (i === r && vivo) v.play().catch(() => {}); else v.pause(); } }); }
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
  const F = C.faculdade; const s = F.sites[i]; const tela = $('.navegador__tela'); if (!s || !tela) return;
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
  cv.addEventListener('pointerdown', (e) => { const [x, y] = pos(e); const c = [...corpos].reverse().find((c) => Math.hypot(c.x - x, c.y - y) < c.r); if (!c) { faiscas.soltar(e.clientX, e.clientY, 10); return; } arr = { c, x, y, t: performance.now(), vx: 0, vy: 0 }; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', (e) => { if (!arr) return; const [x, y] = pos(e); const agora = performance.now(), dt = Math.max(1, agora - arr.t) / 1000; arr.vx = (x - arr.x) / dt; arr.vy = (y - arr.y) / dt; arr.c.x = x; arr.c.y = y; arr.x = x; arr.y = y; arr.t = agora; });
  const solta = () => { if (!arr) return; arr.c.vx = clamp(arr.vx, -2500, 2500); arr.c.vy = clamp(arr.vy, -2500, 2500); arr.c.va = arr.vx / 400; arr = null; cv.style.cursor = ''; };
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
  const nav = $('.nav'), palco = $('#palco'), flutua = $('.flutua'), trilho = () => $('.letreiro__trilho');
  let x = 0, ultimo = performance.now();
  const links = $$('.nav__links a');
  function aoRolar() {
    const y = scrollY, H = innerHeight; $('.previa')?.classList.remove('mostra');
    nav.classList.toggle('cheio', y > H * .55);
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
$('.nav__menu').addEventListener('click', () => { const m = $('#menu-cel'); const ab = m.hidden; m.hidden = !ab; $('.nav__menu').setAttribute('aria-expanded', ab); $('.nav__menu').textContent = ab ? 'fechar' : 'menu'; ab ? lenis?.stop() : lenis?.start(); });
$('#menu-cel').addEventListener('click', (e) => { if (e.target.closest('a')) { $('#menu-cel').hidden = true; $('.nav__menu').textContent = 'menu'; $('.nav__menu').setAttribute('aria-expanded', false); lenis?.start(); } });
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-whats') && whats()) return; const alvo = a.getAttribute('href'); if (alvo.length < 2 || editor.ativo) return; const el = $(alvo); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }); });

/* ================= EDITOR ================= */
async function abrirEditor() {
  if (editor.ativo) return;
  const { ligar } = await import('./editor.js');
  ligar({ editor, C: () => C, setC: (n) => { C = n; }, pegar, por, render: () => { render(); }, salvarRascunho: () => localStorage.setItem(RASCUNHO, JSON.stringify(C)), RASCUNHO, aviso });
  render();
}
addEventListener('keydown', (e) => { if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') { e.preventDefault(); abrirEditor(); } });
let cliques = 0; $('.rodape__morcego').addEventListener('click', (e) => { cliques++; clearTimeout(cliques.t); setTimeout(() => (cliques = 0), 700); const r = e.currentTarget.getBoundingClientRect(); faiscas.soltar(r.left + r.width / 2, r.top, 8); if (cliques >= 3) { cliques = 0; abrirEditor(); } });

/* ================= INÍCIO ================= */
async function iniciar() {
  const [c, m] = await Promise.all([fetch('content.json', { cache: 'no-cache' }).then((r) => r.json()), fetch('media/logo/mapa.json').then((r) => r.json())]);
  C = c; MAPA = m;
  try { const r = localStorage.getItem(RASCUNHO); if (r && location.hash === '#editar') { C = JSON.parse(r); document.documentElement.classList.add('tem-rascunho'); } } catch {}
  if (!RM) { lenis = new Lenis({ lerp: .1, smoothWheel: true }); (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now()); window.__lenis = lenis; }
  montarPalco(); render(); rolagem(); caixaFisica();
  if (location.hash === '#editar') { document.body.classList.remove('intro'); entrada(); abrirEditor(); }
  else entrada();
  const id = location.hash.slice(1); if (C.servicos.some((s) => s.id === id)) setTimeout(() => abrirSala(id, null, false), 2900);
  addEventListener('resize', () => { const a = $('[data-site][aria-selected="true"]'); if (a) { clearTimeout(iniciar.r); iniciar.r = setTimeout(() => site(+a.dataset.site), 200); } });
  window.__delulu = { C: () => C, abrirSala, fecharSala };
}
iniciar().catch((e) => { console.error(e); document.body.classList.remove('intro'); });
