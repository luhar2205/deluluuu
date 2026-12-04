// The Delulu Labs — movimento
// Peças: herói em palco (título que resolve + folhas que viram filmstrip), letreiro guiado pela
// velocidade, reel horizontal em palco fixo, janelas que abrem nas capas, linha que cabe no rodapé.
// Personalidade: equilibrada (Lenis 0.09, curva .16,1,.3,1, entradas de 0.8–1 s).
import { iniciar, conduzir, atravessar, aoQuadro, range, lerp, clamp, ease, reduzido } from './js/motor.js';
import { revelar } from './js/revela.js';
import { mascarar, caber } from './js/texto.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement;
if (reduzido) raiz.classList.add('reduzido');

const lenis = iniciar();
window.__lenis = lenis; // usado só nos testes automáticos

// âncoras com rolagem suave
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (ev) => {
  const alvo = a.getAttribute('href');
  if (alvo.length < 2 || !$(alvo)) return;
  ev.preventDefault();
  lenis ? lenis.scrollTo(alvo, { offset: 0, duration: 1.4 }) : $(alvo).scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth' });
}));

// ---------- cortina de entrada ----------
const cortina = $('.cortina');
const num = $('.cortina__num');
const carregou = Promise.race([
  Promise.all([document.fonts?.ready, ...$$('.carta img').slice(0, 4).map((i) => i.decode?.().catch(() => {}))]),
  new Promise((r) => setTimeout(r, 2200)),
]);
let alvoCont = 0, cont = 0;
carregou.then(() => (alvoCont = 100));
setTimeout(() => (alvoCont = Math.max(alvoCont, 72)), 250);
const pararCont = aoQuadro((dt) => {
  cont = Math.min(alvoCont, cont + dt * (reduzido ? 1000 : 160));
  num.textContent = Math.round(cont);
  if (cont >= 100) {
    pararCont();
    setTimeout(() => { cortina.classList.add('foi'); raiz.classList.add('pronto'); }, reduzido ? 0 : 160);
  }
});

// ---------- máscaras de palavras (fora dos palcos) ----------
$$('[data-mascara]').forEach(mascarar);
revelar();

// ---------- herói: folhas espalhadas viram um filmstrip ----------
const heroi = $('.heroi');
const cartas = $$('.carta', heroi);
const textoHeroi = $('.heroi__texto');
const meta = $('.heroi__meta');
// posição inicial (fração da tela a partir do centro), giro e escala — como provas soltas numa mesa
const inicio = [
  [-0.4, -0.28, -8, 0.86], [0.4, -0.3, 6, 0.8], [-0.43, 0.24, 5, 0.9], [0.42, 0.26, -7, 0.88],
  [-0.15, 0.42, -3, 0.74], [0.16, -0.44, 4, 0.72], [0.05, 0.47, 2, 0.7],
];
function pintarHeroi(p) {
  const w = innerWidth, h = innerHeight;
  const cw = cartas[0].offsetWidth;
  const u = ease.inOut(range(p, 0.06, 0.55));
  const corre = ease.inOut(range(p, 0.52, 1)) * (cw * 1.08 * 4.2);
  cartas.forEach((c, k) => {
    const [sx, sy, rot, s] = inicio[k];
    const ex = (k - 3) * cw * 1.08 - corre;
    const x = lerp(sx * w, ex, u);
    const y = lerp(sy * h, 0, u);
    const r = lerp(rot, 0, u);
    const esc = lerp(s, 1.08, u);
    c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${esc.toFixed(3)})`;
  });
  const t = range(p, 0.18, 0.46);
  textoHeroi.style.opacity = (1 - t).toFixed(3);
  textoHeroi.style.transform = `translate3d(0, ${(-t * 80).toFixed(1)}px, 0) scale(${(1 + t * 0.05).toFixed(3)})`;
  meta.style.opacity = (1 - range(p, 0.05, 0.2)).toFixed(3);
}
if (reduzido) pintarHeroi(0); else conduzir(heroi, pintarHeroi);
addEventListener('resize', () => !reduzido && pintarHeroi(0));

// ---------- letreiro guiado pela velocidade ----------
const trilhoLet = $('.letreiro__trilho');
if (trilhoLet && !reduzido) {
  let x = 0, dir = -1, vel = 0;
  aoQuadro((dt) => {
    const v = lenis ? lenis.velocity : 0;
    if (Math.abs(v) > 0.4) dir = v > 0 ? -1 : 1;
    vel += (Math.min(Math.abs(v) * 14, 900) - vel) * (1 - Math.exp(-6 * dt));
    x += dir * (60 + vel) * dt;
    const terco = trilhoLet.scrollWidth / 3;
    if (x <= -terco) x += terco;
    if (x > 0) x -= terco;
    trilhoLet.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
  });
}

// ---------- reel horizontal ----------
const reel = $('.reel');
const trilho = $('.reel__trilho', reel);
const reelCards = $$('.reel__card:not(.reel__card--fim)', reel);
const atual = $('.reel__atual', reel);
const barra = $('.reel__barra span', reel);
function pintarReel(p) {
  const dist = Math.max(0, trilho.scrollWidth - innerWidth);
  const u = ease.smooth(range(p, 0.04, 0.96));
  trilho.style.transform = `translate3d(${(-u * dist).toFixed(1)}px,0,0)`;
  barra.style.transform = `scaleX(${u.toFixed(4)})`;
  let melhor = 0, menor = 1e9;
  const meio = innerWidth / 2;
  reelCards.forEach((c, k) => {
    const r = c.getBoundingClientRect();
    const d = (r.left + r.width / 2 - meio) / innerWidth;
    const img = c.querySelector('img');
    img.style.transform = `translate3d(${(-8 - d * 10).toFixed(2)}%,0,0)`;
    if (Math.abs(d) < menor) { menor = Math.abs(d); melhor = k; }
  });
  atual.textContent = String(melhor + 1).padStart(2, '0');
}
if (reduzido) {
  reel.style.height = 'auto';
  $('.reel__fixo', reel).style.cssText = 'position:relative;height:auto;padding:110px 0;overflow:auto';
} else conduzir(reel, pintarReel);

// ---------- capas dos cases: a janela abre e a imagem desliza ----------
$$('[data-janela]').forEach((fig) => {
  const img = fig.querySelector('img');
  if (reduzido) return;
  atravessar(fig, (p) => {
    const abre = ease.out(range(p, 0.02, 0.42));
    const lado = (1 - abre) * 9;
    fig.style.clipPath = `inset(${(lado * 0.6).toFixed(2)}% ${lado.toFixed(2)}% round ${(1 - abre) * 18}px)`;
    img.style.transform = `translate3d(0, ${((p - 0.5) * -5).toFixed(2)}%, 0) scale(1.06)`;
  });
});

// ---------- rodapé: a marca ocupa a largura toda ----------
caber($('.rodape__linha'));
