import {FALAS} from './falas.js';
const v = new URLSearchParams(location.search).get('v') || 'cliente', W = 1080, H = 1920, c = document.getElementById('c'), x = c.getContext('2d'), POS = {...await (await fetch('cap/1pos.json')).json(), ...await (await fetch('cap/2pos.json')).json()};
let TP = null; try { TP = await (await fetch(`tempos_${v}.json`)).json(); } catch {}
const F = FALAS[v].map((f, i) => ({fala: f[0], t: f[1], d: TP?.[i] ?? f[2]})); let a = 0; F.forEach(f => { f.a = a; a += f.d; }); export const DUR = a;
const cl = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t)), io = t => { t = cl(t); return t * t * (3 - 2 * t); }, ex = t => { t = cl(t); return 1 - Math.pow(1 - t, 4); }, mola = (t, w = 13, z = .55) => { if (t <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t)); }, mix = (a, b, k) => a + (b - a) * k;
const C = {caf: '#5A4334', mar: '#F7F0E7', are: '#E7D8BD', lin: '#BDA186', cha: '#CAA869', ros: '#F8BAC8', ama: '#FDDD69', azu: '#B9E7F3'};
const im = {}, IM = n => { if (!im[n]) { const i = new Image(); i.src = `cap/${n}.jpg`; im[n] = i.decode().then(() => im[n] = i, () => console.log('falta', n)); } return im[n]; };
const SV = n => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = n + '.svg'; }), LOGO = await SV('horizontal'), LCL = await SV('horizontal-claro'); await document.fonts.load('80px R'); await document.fonts.load('700 80px R');
export const SONS = []; const som = (t, k) => SONS.push([+t.toFixed(3), k]);
/* ---- cenas: fundo, telas [quando, imagem, modo], câmera [quando, x, y, zoom], toques [quando, x, y] */
const P = n => POS[n], cen = [];
const R = r => [r[0] + r[2] / 2, r[1] + r[3] / 2];
if (v === 'cliente') cen.push(
 {bg: C.are, montagem: 1}, {bg: C.lin, tela: Array.from({length: 10}, (_, i) => [.9 + i * .16, 's_h' + i, 0]), cam: [[0, 195, 422, 1]], pre: 's_hero'},
 {bg: C.mar, tela: [[0, 's_tipos']], cam: [[0, 195, 422, 1], [.5, 195, 330, 1.18], [2.4, 195, 560, 1.18]]},
 {bg: C.cha, rolo: 's_gal', cam: [[0, 195, 422, 1.08]]},
 {bg: C.ros, tela: [[0, 'm0'], [1.7, 'm1'], [2.9, 'm2']], cam: [[0, 195, 422, 1], [2.9, 195, 300, 1.35]], toque: [[1.6, ...P('m_aba')], [2.85, ...P('m_pal')]], ab: 1},
 {bg: C.ama, arrasta: 1, cam: [[0, 195, 422, 1], [.3, 175, 290, 1.42]]},
 {bg: C.azu, tela: [[0, 'd22'], [1.5, 'm4']], cam: [[0, 195, 422, 1], [2.5, 195, 560, 1.2]], toque: [[1.4, ...P('m_env')], [3.3, ...P('m_zap')]]},
 {bg: C.are, tela: [[0, 'q0'], [1, 'q1'], [1.65, 'q2'], [2.3, 'q3'], [2.95, 'q4'], [3.5, 'q5']], cam: [[0, 195, 400, 1.06]], toque: [[.92, ...P('q_a')]]},
 {bg: C.lin, tela: [[0, 'q5'], [.5, 'q7']], cam: [[0, 195, 422, 1], [.9, 195, 520, 1.22]], toque: [[2.4, ...P('q_zap')]]}, {bg: C.mar, fim: 'Conta a sua festa'});
else cen.push(
 {bg: C.are, tela: [[0, 'p_hoje']], cam: [[0, 195, 422, 1]], sobe: 1}, {bg: C.lin, tela: [[0, 'p_hoje']], cam: [[0, 195, 422, 1], [2.2, 195, 230, 1.32]]},
 {bg: C.mar, tela: [[0, 'p_hoje']], cam: [[0, 195, 230, 1.32]], marca: P('p_n').map((r, i) => [i * 1.75 + .15, r])},
 {bg: C.ama, tela: [[0, 'p_ped']], cam: [[0, 195, 422, 1], [.6, 195, 600, 1.35]], toque: [[3, ...P('p_novo')]]},
 {bg: C.cha, tela: [[0, 'p_chamar2']], cam: [[0, 195, 422, 1], [.8, 195, P('p_zap')[1] - 60, 1.3]], toque: [[4.2, ...P('p_zap')]]},
 {bg: C.are, tela: [[0, 'p_hoje'], [3, 'o0']], cam: [[0, 195, 422, 1]], toque: [[2.8, ...P('p_orc')]]},
 {bg: C.lin, tela: [[0, 'o0'], [1.7, 'o1'], [3.7, 'o2']], cam: [[0, 195, 422, 1], [.6, 195, 400, 1.24]], toque: [[1.6, 195, 380], [3.6, ...P('o_ler')]]},
 {bg: C.mar, tela: [[0, 'o2'], [2.1, 'o3'], [4.2, 'o3b']], cam: [[0, 195, 580, 1.3], [2, 195, 422, 1.1]], toque: [[1.95, 330, 806]]},
 {bg: C.cha, tela: [[0, 'o5'], [1.8, 'o5b'], [3.3, 'o4']], cam: [[0, 195, 300, 1.25], [3.2, 195, 330, 1.22]], toque: [[1.7, 344, 335]]},
 {bg: C.are, tela: [[0, 'o6']], cam: [[0, 195, 422, 1], [.7, 195, 340, 1.28]]},
 {bg: C.lin, tela: [[0, 'o7']], cam: [[0, 195, 360, 1.2]], marca: P('o_pre').map((r, i) => [[1.5, 3.6, 6.1][i], r])},
 {bg: C.mar, tela: [[0, 'o7']], cam: [[0, 195, 422, 1]], toque: [[.9, 315, 806]], pdf: 1.5}, {bg: C.azu, tela: [[0, 'o8']], cam: [[0, 195, 422, 1], [.4, 195, 610, 1.25]], toque: [[2, ...P('o_mandar')]]},
 {bg: C.cha, tela: [[0, 'f0b'], [2.7, 'f1']], cam: [[0, 195, 422, 1], [.6, 195, 640, 1.2], [2.6, 195, 400, 1.15]], toque: [[2.5, ...P('f_fe')]]},
 {bg: C.are, tela: [[0, 'f2b']], cam: [[0, 195, 422, 1], [.6, 195, 560, 1.24]], toque: [[2.4, ...P('f_rec')]]},
 {bg: C.ama, tela: [[0, 'g0'], [1.9, 'g1'], [4.6, 'g2']], cam: [[0, 195, 422, 1.05]], toque: [[1.7, ...P('g_pec')], [4.4, ...P('g_cob')]]},
 {bg: C.ros, tela: [[0, 'g3']], cam: [[0, 195, 422, 1], [.5, 195, 320, 1.3]]}, {bg: C.mar, fim: 'Abre a tela hoje'});
/* carrega tudo antes */
const nomes = new Set(); cen.forEach(s => { s.tela?.forEach(t => nomes.add(t[1])); s.pre && nomes.add(s.pre); s.rolo && nomes.add(s.rolo); if (s.montagem) for (let i = 0; i < 53; i++) nomes.add('b' + String(i).padStart(2, '0')); if (s.arrasta) for (let i = 0; i < 23; i++) nomes.add('d' + String(i).padStart(2, '0')); if (s.pdf) for (let i = 1; i < 6; i++) nomes.add('pdf-' + i); }); await Promise.all([...nomes].map(IM));
F.forEach((f, i) => { som(f.a, i ? 'whoosh' : 'abre'); (cen[i].toque || []).forEach(t => t[0] < f.d && som(f.a + t[0], 'pop')); (cen[i].marca || []).forEach(m => m[0] < f.d && som(f.a + m[0], 'tick')); if (cen[i].montagem) for (let k = 0; k < 12; k++) som(f.a + .35 + k * .2, 'pop_soft'); if (cen[i].fim) som(f.a + .35, 'sparkle'); if (cen[i].pdf) som(f.a + cen[i].pdf, 'whoosh_up'); });
/* ---- desenho */
const rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect(X, Y, w, h, r); };
const painel = new Path2D(); { const l = 78, r = W - 78, y = 470, q = 260; painel.moveTo(l, H + 10); painel.lineTo(l, y + q); painel.arcTo(l, y, l + q, y, q); painel.lineTo(r - q, y); painel.arcTo(r, y, r, y + q, q); painel.lineTo(r, H + 10); painel.closePath(); }
const cam = (s, t) => { const K = s.cam; let e = [...K[0].slice(1)]; for (let i = 1; i < K.length; i++) { const k = io((t - K[i][0]) / .85); e = e.map((v, j) => mix(v, K[i][j + 1], k)); } return e; };
const telaDe = (s, t) => { if (s.arrasta) { const k = cl((t - 1.1) / 2.1); return [['d' + String(Math.round(k * 22)).padStart(2, '0'), 1]]; } const L = s.tela; let i = 0; while (i + 1 < L.length && t >= L[i + 1][0]) i++; const n = L[i], ant = i ? L[i - 1][1] : s.pre, k = n[2] === 0 ? 1 : ex((t - n[0]) / .2); if (s.pre && t < L[0][0]) return [[s.pre, 1]]; return ant && k < 1 && i ? [[ant, 1], [n[1], k]] : [[n[1], 1]]; };
function celular(s, t, ent) {
  const [fx, fy, z] = cam(s, t), k = 1.86 * z, X = W / 2 - fx * k, Y = 1236 - fy * k * .985 + (1 - ent) * 900 + Math.sin(t * 1.1) * 3, w = 390 * k, h = 844 * k;
  x.save(); x.shadowColor = '#3B2A2045'; x.shadowBlur = 60; x.shadowOffsetY = 26; x.fillStyle = '#3B2A20'; rr(X - 13 * z, Y - 13 * z, w + 26 * z, h + 26 * z, 66 * z); x.fill(); x.restore();
  x.save(); rr(X, Y, w, h, 54 * z); x.clip(); x.fillStyle = C.mar; x.fillRect(X, Y, w, h);
  if (s.rolo) { const g = im[s.rolo], hh = g.height / g.width * w, d = io(t / 3.1) * (hh - h); x.drawImage(g, X, Y - d, w, hh); }
  else for (const [n, al] of telaDe(s, t)) { x.globalAlpha = al; x.drawImage(im[n], X, Y + (1 - al) * 40, w, h); x.globalAlpha = 1; }
  if (s.marca) { let i = -1; s.marca.forEach((m, j) => { if (t >= m[0]) i = j; }); if (i >= 0) { const b = s.marca[i][1], a0 = i ? s.marca[i - 1][1] : b, q = mola(t - s.marca[i][0], 14, .75), e = b.map((v, j) => mix(a0[j], v, q)); x.fillStyle = '#3B2A2066'; x.beginPath(); x.rect(X, Y, w, h); x.roundRect(X + e[0] * k - 8, Y + e[1] * k - 8, e[2] * k + 16, e[3] * k + 16, 22 * k); x.fill('evenodd'); x.lineWidth = 9; x.strokeStyle = C.ama; rr(X + e[0] * k - 8, Y + e[1] * k - 8, e[2] * k + 16, e[3] * k + 16, 22 * k); x.stroke(); } }
  x.restore(); return [X, Y, k];
}
function dedo(s, t, [X, Y, k]) {
  let L = s.toque || []; if (s.arrasta) { const q = cl((t - 1.1) / 2.1), p = POS['d' + Math.round(q * 22)]; const e = mola(t - .4, 10, .8), o = 1 - ex((t - 3.6) / .3); if (t > .4) bola(mix(1300, X + p[0] * k, e), mix(1700, Y + p[1] * k, e), t > .95 && t < 3.3 ? .84 : 1, o); return; } if (!L.length) return;
  let i = 0; while (i + 1 < L.length && t > L[i][0] + .35) i++; const [q, px, py] = L[i], a = i ? L[i - 1] : [0, 520, 980], e = mola(t - (q - .75), 9.5, .82), bx = mix(a[1], px, e), by = mix(a[2], py, e), ap = Math.exp(-Math.pow((t - q) / .09, 2)), fim = L[L.length - 1][0]; if (t > q - .75 || i) bola(X + bx * k, Y + by * k, 1 - ap * .28, 1 - ex((t - fim - .55) / .3));
  const u = (t - q) / .55; if (u > 0 && u < 1) { x.lineWidth = 12 * (1 - u); x.strokeStyle = C.caf; x.globalAlpha = 1 - u; x.beginPath(); x.arc(X + px * k, Y + py * k, 44 + ex(u) * 120, 0, 7); x.stroke(); x.globalAlpha = 1; }
}
function bola(X, Y, s, o) { x.save(); x.globalAlpha = cl(o); x.shadowColor = '#3B2A2060'; x.shadowBlur = 26; x.shadowOffsetY = 12; x.fillStyle = C.caf; x.beginPath(); x.arc(X, Y, 46 * s, 0, 7); x.fill(); x.shadowColor = 'transparent'; x.lineWidth = 7; x.strokeStyle = C.mar; x.stroke(); x.restore(); }
function titulo(t, s, d, y0 = 250, tam = 100, cor = C.caf) {
  if (!t) return; let L, sz = tam; const q = () => { x.font = `${sz}px R`; x.letterSpacing = `${-sz * .012}px`; L = []; let l = ''; for (const w of t.split(' ')) { const n = l ? l + ' ' + w : w; if (x.measureText(n).width > 900 && l) { L.push(l); l = w; } else l = n; } L.push(l); }; q(); while (L.length > 2 && sz > 62) { sz -= 4; q(); }
  if (L.length === 2) { /* equilibra as duas linhas */ const ws = t.split(' '); let best = 1e9; for (let i = 1; i < ws.length; i++) { const a = ws.slice(0, i).join(' '), b = ws.slice(i).join(' '), m = Math.max(x.measureText(a).width, x.measureText(b).width); if (m < best && m <= 920) { best = m; L = [a, b]; } } }
  const lh = sz * 1.08, y = y0 + 40 - (L.length - 1) * lh / 2 + sz * .1; let n = 0; x.fillStyle = cor; x.textAlign = 'left'; L.forEach((l, i) => { let X = W / 2 - x.measureText(l).width / 2; const Y = y + i * lh; for (const w of l.split(' ')) { const k = mola(s - .08 - n * .055, 13, .72), o = cl((s - .08 - n * .055) / .12) * (1 - ex((s - d + .22) / .2)); x.save(); x.beginPath(); x.rect(0, Y - sz * 1.02, W, sz * 1.34); x.clip(); x.globalAlpha = o; x.fillText(w, X, Y + (1 - k) * sz * 1.1); x.restore(); X += x.measureText(w + ' ').width; n++; } });
}
const claroDe = b => ({[C.are]: '#F3E9D8', [C.lin]: '#D3BDA4', [C.mar]: '#EADDC8', [C.cha]: '#DDC395', [C.ros]: '#FCD8E0', [C.ama]: '#FFECA6', [C.azu]: '#DCF4FA'}[b] || C.mar);
function cena(i, t) {
  const s = cen[i], f = F[i], ent = i === 0 || s.sobe ? mola(t - .1, 9, .8) : mola(t + .12, 11, .82); x.fillStyle = s.bg; x.fillRect(0, 0, W, H);
  if (s.fim) return fim(s, t, f.d);
  /* arco e bola espiando no fundo */
  x.save(); x.fillStyle = claroDe(s.bg); x.translate(i % 2 ? -190 : W + 190, 360 + Math.sin(t * .6) * 14); x.scale(i % 2 ? 1 : -1, 1); x.beginPath(); x.arc(0, 420, 520, -Math.PI / 2, 0); x.lineTo(320, 420); x.arc(0, 420, 320, 0, -Math.PI / 2, true); x.fill(); x.restore();
  if (s.montagem) { const q = cl((t - .35) / 2.5), n = Math.min(48, Math.floor(q * 48.99)), u = t > 3 ? 49 + Math.min(1, Math.floor((t - 3) / .42)) : n; x.save(); x.clip(painel); const z = 1.02 + t * .018, g = im['b' + String(u).padStart(2, '0')]; const w = W * z, h = w * 1400 / 1080; x.drawImage(g, (W - w) / 2, 470 + (1450 - h) / 2 + 20 - 40, w, h); const y1 = 470 + (1450 - h) / 2 - 20 + h; if (y1 < H) { x.fillStyle = '#EFE6D8'; x.fillRect(0, y1 - 2, W, H - y1 + 4); } x.restore(); }
  else { x.save(); x.fillStyle = claroDe(s.bg); x.fill(painel); x.clip(painel); const p = celular(s, t, ent); if (s.pdf) folhas(t - s.pdf); dedo(s, t, p); x.restore(); }
  titulo(f.t, t, f.d);
}
function folhas(t) { if (t < 0) return; x.fillStyle = `rgba(59,42,32,${.45 * ex(t / .4)})`; x.fillRect(0, 0, W, H); for (let i = 4; i >= 0; i--) { const g = im['pdf-' + (i + 1)], e = mola(t - i * .09, 8.5, .78), w = 560, h = w * g.height / g.width, ab = io((t - 1.1) / .8), dx = (i - 2) * 150 * ab, a = (i - 2) * .075 * ab + (1 - e) * .3, tr = io((t - 2.6 - (4 - i) * 0) / .7) * (i === 2 ? 1 : 0); x.save(); x.translate(W / 2 + dx, 1230 + (1 - e) * 1300 + Math.abs(i - 2) * 26 * ab); x.rotate(a); x.shadowColor = '#3B2A2060'; x.shadowBlur = 40; x.shadowOffsetY = 16; x.drawImage(g, -w / 2, -h / 2, w, h); x.restore(); } const q = io((t - 2.5) / .6); if (q > 0) { const g = im['pdf-3'], w = 560 + 180 * q, h = w * g.height / g.width; x.save(); x.globalAlpha = q; x.shadowColor = '#3B2A2070'; x.shadowBlur = 60; x.drawImage(g, W / 2 - w / 2, 1230 - h / 2, w, h); x.restore(); } }
function fim(s, t, d) { const u = 760 / 2400, X = W / 2 - 1200 * u, Y = 480, P1 = new Path2D('M0 2000V400A400 400 0 0 1 800 400V2000Z'), P2 = new Path2D('M900 0A1500 1500 0 0 1 2400 1500V2000H1800V1500A900 900 0 0 0 900 600Z'); x.save(); x.translate(X, Y); x.scale(u, u); const a = mola(t - .1, 10, .62), b = mola(t - .28, 10, .62), g = mola(t - .5, 8, .7); x.save(); x.translate(0, 2000); x.scale(1, Math.max(.001, a)); x.translate(0, -2000); x.fillStyle = C.lin; x.fill(P1); x.restore(); x.save(); x.translate(2100, 2000); x.rotate((1 - b) * .9); x.scale(Math.max(.001, b), Math.max(.001, b)); x.translate(-2100, -2000); x.fillStyle = C.are; x.fill(P2); x.restore(); x.fillStyle = C.cha; x.beginPath(); x.arc(1300 + (1 - g) * 2600, 1600, 400, 0, 7); x.fill(); x.restore(); titulo(s.fim, t - .7, d + 2, 1290, 104); const o = ex((t - 1.3) / .5); x.globalAlpha = o; const lw = 460; x.drawImage(LOGO, W / 2 - lw / 2, 1470, lw, lw * LOGO.height / LOGO.width); x.globalAlpha = 1; }
export function frame(t) { let i = F.length - 1; while (i > 0 && t < F[i].a) i--; const u = t - F[i].a, tr = .5; cena(i, u); /* a próxima cena entra como uma bola que cresce */ const n = F[i + 1]; if (n && n.a - t < tr * .5) { const q = (t - (n.a - tr * .5)) / tr; bolha(i + 1, q, -(n.a - t)); } else if (i && u < tr * .5) { const q = u / tr + .5; x.clearRect(0, 0, W, H); cena(i - 1, F[i - 1].d + u); bolha(i, q, u); } }
function bolha(i, q, u) { const r = Math.pow(q, 2.1) * 2250; x.save(); x.beginPath(); x.arc(i % 2 ? 940 : 140, 1980 - q * 700, r, 0, 7); x.clip(); cena(i, u); x.restore(); }
window.DDV = {frame, DUR, SONS, F}; window.ok = 1; if (!new URLSearchParams(location.search).has('r')) { const t0 = performance.now(); (function l() { frame((performance.now() - t0) / 1000 % DUR); requestAnimationFrame(l); })(); }
