import {cria, PECAS, PALETAS, PRONTAS, AMB} from './cena.js';
import {GRUPOS} from './pecas.js';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], som = n => window.DDsom?.(n);
const tela = $('#c3d'), Z = '5527999627826';
let M; try { M = cria(tela); } catch (e) { document.body.classList.add('sem3d'); throw e; }
const hist = [], fut = []; const marca = () => { hist.push(M.le()); if (hist.length > 40) hist.shift(); fut.length = 0; botoes(); };
const botoes = () => { $('[data-m=volta]').disabled = !hist.length; $('[data-m=vai]').disabled = !fut.length; };
const guarda = () => { try { localStorage.setItem('dd-montagem', M.le()); } catch {} conta(); };
const conta = () => { const n = M.st.itens.length; $('#qtd').textContent = n ? `${n} ${n === 1 ? 'peça' : 'peças'}` : 'vazio'; $('#vazio').hidden = n > 0; };
/* listas */
$('#ab-prontas').innerHTML = PRONTAS.map(p => `<button class="pronta" data-pronta="${p.id}"><img src="../i/3d-${p.id}-p.webp" alt="" width="360" height="270" loading="lazy"><b>${p.n}</b><small>${p.t}</small></button>`).join('');
$('#ab-pecas').innerHTML = GRUPOS.map(g => `<div class="grupo"><h3>${g}</h3><div class="tira">${Object.entries(PECAS).filter(([, p]) => p.g === g).map(([id, p]) => `<button class="peca" data-peca="${id}"><img src="../i/p/${id}.webp" alt="" width="180" height="180" loading="lazy"><span>${p.n}</span></button>`).join('')}</div></div>`).join('');
const bolas = c => c.map(x => `<i style="background:${x}"></i>`).join('');
$('#ab-cores').innerHTML = `<div class="grupo"><h3>onde vai ser</h3><div class="escolhe">${Object.entries(AMB).map(([k, a]) => `<button data-amb="${k}">${a.n}</button>`).join('')}</div></div><div class="grupo"><h3>cores da festa</h3><div class="pals">${PALETAS.map((p, i) => `<button data-pal="${i}"><span class="bolas">${bolas(p.slice(1))}</span>${p[0]}</button>`).join('')}</div></div>`;
const ativos = () => { $$('[data-pal]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.pal === M.st.pal)); $$('[data-amb]').forEach(b => b.setAttribute('aria-pressed', b.dataset.amb === M.st.amb)); };
const aba = n => { $$('[role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.aba === n)); $$('[role=tabpanel]').forEach(p => p.hidden = p.id !== 'ab-' + n); };
/* barra da peça escolhida */
function barra(it) { const b = $('#barra'); b.hidden = !it; document.body.classList.toggle('comsel', !!it); if (!it) return; $('#bnome').textContent = PECAS[it.id].n; const cs = [...new Set([...M.st.cores, '#F8BAC8', '#FDDD69', '#B9E7F3', '#CAA869', '#7C8A5C', '#FFFFFF'])]; $('#bcores').innerHTML = cs.map(c => `<button data-cor="${c}" style="background:${c}" aria-label="cor ${c}" aria-pressed="${(it.c || M.st.cores[0]).toLowerCase() === c.toLowerCase()}"></button>`).join(''); $('#bnum').hidden = !it.txt; if (it.txt) $('#num').value = it.txt; }
M.on((q, v) => { if (q === 'sel') { barra(v); if (v) { som('clique'); } } if (q === 'antes') marca(); if (q === 'solta') { som('pop'); guarda(); $('#dica').hidden = true; } if (q === 'perdeu') $('#perdeu').hidden = false; });
const muda = (f, s = 'clique') => { if (!M.sel) return; marca(); f(M.sel); M.todos(); guarda(); som(s); };
const A = {
  gira: () => muda(i => i.r = (i.r + 22.5) % 360), maior: () => muda(i => i.s = Math.min(1.8, i.s * 1.1)), menor: () => muda(i => i.s = Math.max(.4, i.s / 1.1)),
  dobra: () => { if (!M.sel) return; marca(); const {id, x, z, r, s, c, txt} = M.sel; M.add(id, {x: Math.min(4.3, x + .5), z: Math.min(2.9, z + .15), r, s, c, txt}); guarda(); som('pop'); },
  tira: () => { marca(); M.tira(); guarda(); som('passa'); }, solta: () => M.escolhe(null),
  volta: () => { if (!hist.length) return; fut.push(M.le()); M.abre(hist.pop()); ativos(); guarda(); botoes(); som('passa'); }, vai: () => { if (!fut.length) return; hist.push(M.le()); M.abre(fut.pop()); ativos(); guarda(); botoes(); som('passa'); },
  zera: () => { if (!M.st.itens.length) return; marca(); M.limpa(); guarda(); som('passa'); aba('pecas'); },
  foto: () => { const a = document.createElement('a'); a.href = M.foto(1600, 1200); a.download = 'minha-festa-decor-dreams.jpg'; a.click(); som('brilho'); },
  manda: () => { $('#fim').showModal(); $('#fimg').src = M.foto(1000, 750); $('#flista').textContent = lista().map(([n, q]) => q > 1 ? `${q} ${n}` : n).join(', '); som('abre'); }, fecha: () => $('#fim').close(),
  frente: () => { M.cam.position.set(.7, 1.7, 7.1); M.ctl.update(); M.pede(); },
};
const lista = () => { const m = new Map(); M.st.itens.forEach(i => { const n = PECAS[i.id].n + (i.txt ? ` ${i.txt}` : ''); m.set(n, (m.get(n) || 0) + 1); }); return [...m]; };
const link = () => location.origin + location.pathname + '#m=' + encodeURIComponent(M.le());
document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.m) A[d.m](); else if (d.aba) { aba(d.aba); som('clique'); }
  else if (d.pronta) { marca(); M.pronta(d.pronta); ativos(); guarda(); som('abre'); $('#palco3').scrollIntoView({block: 'start', behavior: 'smooth'}); }
  else if (d.peca) { marca(); const r = () => (Math.random() - .5); M.add(d.peca, PECAS[d.peca].g === 'fundo' ? {x: r() * .6} : PECAS[d.peca].pousa ? {x: r() * 1.2, z: .7} : {x: r() * 2, z: .5 + r() * .6}); guarda(); som('pop'); $('#dica').hidden = false; }
  else if (d.pal) { marca(); M.paleta(+d.pal); ativos(); guarda(); barra(M.sel); som('brilho'); }
  else if (d.amb) { marca(); M.ambiente(d.amb); ativos(); guarda(); som('passa'); }
  else if (d.cor) { muda(i => { i.c = d.cor; M.malha(i); }); barra(M.sel); } });
$('#num').addEventListener('input', e => { const v = e.target.value.replace(/\D/g, '').slice(0, 2); e.target.value = v; if (v && M.sel?.txt) { M.sel.txt = v; M.malha(M.sel); M.todos(); guarda(); } });
$('#zap3').addEventListener('click', () => { const t = `Oi, Franciana! Montei uma ideia de festa no site.\n\nCores: ${PALETAS[M.st.pal][0]}\nLugar: ${AMB[M.st.amb].n}\nPeças: ${lista().map(([n, q]) => q > 1 ? `${q} ${n}` : n).join(', ')}\n\nPra ver em 3D: ${link()}`; window.DDpedido?.({origem: 'montador', montagem: M.le(), cores: PALETAS[M.st.pal][0]}); open(`https://wa.me/${Z}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); });
addEventListener('keydown', e => { if (!M.sel || /INPUT|TEXTAREA/.test(e.target.tagName) || $('#fim').open) return; const p = {ArrowLeft: ['x', -.1], ArrowRight: ['x', .1], ArrowUp: ['z', -.1], ArrowDown: ['z', .1]}[e.key]; if (p) { e.preventDefault(); muda(i => i[p[0]] += p[1], ''); } else if (e.key === 'Delete' || e.key === 'Backspace') A.tira(); else if (e.key === 'r') A.gira(); else if (e.key === 'Escape') A.solta(); });
/* começo: link de alguém, o que ela já tinha montado, ou uma montagem pronta */
const h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search).get('p'); let ok = false;
if (h.get('m')) ok = M.abre(h.get('m')); if (!ok && !q) try { const s = localStorage.getItem('dd-montagem'); if (s) ok = M.abre(s); } catch {}
if (!ok) M.pronta(q || 'madeira'); ativos(); conta(); botoes(); aba('prontas'); document.body.classList.add('pronto3'); window.DDM = M;
