/* A porta. Com o código da Franciana abre o montador. O código ou o link da cliente abre só o projeto dela, só pra ver. */
const $ = s => document.querySelector(s), D = window.DD || {}, V = new URL(import.meta.url).search;
const ler = k => { try { return localStorage.getItem(k); } catch { return null; } }, por = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const limpo = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('decor-dreams:' + s)))].map(b => b.toString(16).padStart(2, '0')).join('');
/* 'dona', 'ver:ID do projeto', 'espera' (código certo, projeto ainda não pronto), 'nao' ou 'rede' (não deu pra conferir) */
async function vale(c) {
  c = limpo(c); if (c.length < 6) return 'nao'; if ((D.casa || []).includes(await sha(c))) return 'dona'; if (!D.api) return 'nao';
  try { const a = new AbortController(), t = setTimeout(() => a.abort(), 30000), r = await (await fetch(D.api, {method: 'POST', signal: a.signal, body: JSON.stringify({acao: 'acesso', codigo: c})})).json(); clearTimeout(t); return !r.ok ? 'nao' : r.papel === 'dona' ? 'dona' : /^[a-f0-9]{32}$/.test(r.pj || '') ? 'ver:' + r.pj : 'espera'; } catch { return 'rede'; }
}
const diz = t => { $('#paviso').textContent = t || ''; };
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches, espera = ms => new Promise(r => setTimeout(r, ms));
const campo = v => { $('#pform').hidden = !v; $('#pja').setAttribute('aria-expanded', !!v); $('#porta').classList.toggle('entre', !!v); };
/* a festa entra em foco e a porta abre enquanto o 3D carrega */
const abre = async passeio => { if (passeio && !calma) { scrollTo({top: 0}); $('#porta').classList.add('abriu'); await espera(1500); } document.body.classList.remove('fechado', 'vendo'); $('#porta').hidden = $('#porque').hidden = true; await import('./montar.js' + V); };
const fecha = t => { document.body.classList.remove('vendo'); document.body.classList.add('fechado'); $('#porta').hidden = $('#porque').hidden = false; if (t) campo(true); diz(t); };
const ESPERA = 'Seu código está certo. O seu projeto aparece aqui assim que eu terminar de montar.';
/* true quando entrou */
const entra = async (r, c, passeio) => { if (r === 'dona') { por('dd-cod', limpo(c)); await abre(passeio); return true; } if (r.startsWith('ver:')) { por('dd-cod', limpo(c)); history.replaceState(null, '', location.pathname + '#pj=' + r.slice(4)); await abre(passeio); return true; } return false; };
window.DDporta = fecha;
const h = new URLSearchParams(location.hash.slice(1)), k = h.get('c');
$('#pja').addEventListener('click', () => { const v = $('#pform').hidden; campo(v); diz(); if (v) $('#pcod').focus(); });
$('#pform').addEventListener('submit', async e => { e.preventDefault(); const b = $('#pform .bt'), c = $('#pcod').value; b.disabled = true; diz('conferindo'); const r = await vale(c); b.disabled = false; diz(); if (await entra(r, c, true)) return; diz(r === 'espera' ? ESPERA : r === 'rede' ? 'Não consegui conferir agora. Vê a internet e tenta de novo.' : 'Esse código não abriu. Confere as letras ou me chama no WhatsApp.'); $('#pcod').focus(); });
if (k) { history.replaceState(null, '', location.pathname + location.search); $('#pcod').value = k; }
if (/^[a-f0-9]{32}$/.test(h.get('pj') || '')) abre();
else { const c = k || ler('dd-cod'); if (!c) fecha(); else { const r = await vale(c); if (!await entra(r, c)) { if (r === 'nao') por('dd-cod', null); fecha(r === 'espera' ? ESPERA : r === 'rede' ? 'Não consegui conferir seu código agora. Vê a internet e toca em entrar.' : 'Esse código não vale mais. Me chama no WhatsApp que eu vejo pra você.'); $('#pcod').value = c; } } }
