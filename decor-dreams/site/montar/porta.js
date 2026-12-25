/* A porta do montador. Só carrega o 3D pra quem tem o código da Franciana, um código que ela liberou, ou o link de um projeto que ela mandou. */
const $ = s => document.querySelector(s), D = window.DD || {}, V = new URL(import.meta.url).search;
const ler = k => { try { return localStorage.getItem(k); } catch { return null; } }, por = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const limpo = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('decor-dreams:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
/* 'sim', 'nao' ou 'rede' (não deu pra conferir) */
async function vale(c) {
  c = limpo(c); if (c.length < 6) return 'nao'; if ((D.casa || []).includes(await sha(c))) return 'sim'; if (!D.api) return 'nao';
  try { const a = new AbortController(), t = setTimeout(() => a.abort(), 30000), r = await (await fetch(D.api, {method: 'POST', signal: a.signal, body: JSON.stringify({acao: 'acesso', codigo: c})})).json(); clearTimeout(t); return r.ok ? 'sim' : 'nao'; } catch { return 'rede'; }
}
const diz = t => { $('#paviso').textContent = t || ''; };
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches, espera = ms => new Promise(r => setTimeout(r, ms));
const campo = v => { $('#pform').hidden = !v; $('#pja').setAttribute('aria-expanded', !!v); $('#porta').classList.toggle('entre', !!v); };
/* a festa entra em foco e a porta abre enquanto o 3D carrega */
const abre = async passeio => { if (passeio && !calma) { $('#porta').classList.add('abriu'); await espera(1500); } document.body.classList.remove('fechado', 'vendo'); $('#porta').hidden = true; await import('./montar.js' + V); };
const fecha = t => { document.body.classList.remove('vendo'); document.body.classList.add('fechado'); $('#porta').hidden = false; if (t) campo(true); diz(t); };
window.DDporta = fecha;
const h = new URLSearchParams(location.hash.slice(1)), k = h.get('c'), quer = new URLSearchParams(location.search).get('p');
if (/^[a-z]+(-[a-z]+)?$/.test(quer || '')) { const i = $('#pfoto'), s = i.src; i.onerror = () => { i.onerror = null; i.src = s; }; i.src = `../i/3d-${quer}.webp`; }
$('#pja').addEventListener('click', () => { const v = $('#pform').hidden; campo(v); diz(); if (v) $('#pcod').focus(); });
$('#pform').addEventListener('submit', async e => { e.preventDefault(); const b = $('#pform .bt'), c = $('#pcod').value; b.disabled = true; diz('conferindo'); const r = await vale(c); b.disabled = false; if (r === 'sim') { por('dd-cod', limpo(c)); diz(); return abre(true); } diz(r === 'rede' ? 'Não consegui conferir agora. Vê a internet e tenta de novo.' : 'Esse código não abriu. Confere as letras ou me chama no WhatsApp.'); $('#pcod').focus(); });
if (k) { history.replaceState(null, '', location.pathname + location.search); $('#pcod').value = k; }
if (h.get('pj') || (h.get('j') && h.get('m'))) abre();
else { const c = k || ler('dd-cod'); if (!c) fecha(); else { const r = await vale(c); if (r === 'sim') { por('dd-cod', limpo(c)); abre(); } else { if (r === 'nao') por('dd-cod', null); fecha(r === 'rede' ? 'Não consegui conferir seu código agora. Vê a internet e toca em entrar.' : 'Esse código não vale mais. Me chama no WhatsApp que eu vejo pra você.'); $('#pcod').value = c; } } }
