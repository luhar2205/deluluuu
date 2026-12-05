// editor.js — modo edição do Delulu Labs.
// Abre com #editar no endereço, Ctrl+Shift+E ou três cliques no morceguinho do rodapé.
// Tudo que você muda fica salvo como rascunho NESTE navegador. Para publicar: "Baixar content.json"
// e substituir o arquivo content.json no GitHub (Add file → Upload files).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CAMPOS_IMAGEM = ['src', 'capa', 'foto', 'antes', 'depois', 'video'];
// ---------- publicar direto no GitHub (sem baixar JSON) ----------
const TOKEN = 'delulu-gh-token', AUTO = 'delulu-gh-auto';
const DONO = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : 'luhar2205';
const REPO = location.hostname.endsWith('.github.io') ? (location.pathname.split('/')[1] || 'deluluuu') : 'deluluuu';
const b64 = (txt) => btoa(unescape(encodeURIComponent(txt)));
async function gh(caminho, metodo = 'GET', corpo) {
  const tk = localStorage.getItem(TOKEN); if (!tk) throw new Error('sem token');
  const r = await fetch(`https://api.github.com/repos/${DONO}/${REPO}/contents/${caminho}`, { method: metodo, headers: { Authorization: `Bearer ${tk}`, Accept: 'application/vnd.github+json' }, body: corpo ? JSON.stringify(corpo) : undefined, cache: 'no-store' });
  if (!r.ok && !(metodo === 'GET' && r.status === 404)) throw new Error(`GitHub respondeu ${r.status}`);
  return r.status === 404 ? null : r.json();
}
async function subirArquivo(caminho, base64, msg) { const atual = await gh(caminho + '?ref=main'); return gh(caminho, 'PUT', { message: msg, content: base64, branch: 'main', ...(atual?.sha ? { sha: atual.sha } : {}) }); }
const arqBase64 = (blob) => new Promise((ok, erro) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.onerror = erro; fr.readAsDataURL(blob); });
const NOMES = { musica: 'Música (YouTube, Spotify ou Apple Music)', fotos: 'Fotografia publicitária', insta: 'Instagram', orcamento: 'Perguntas do orçamento', contato: 'Contato (whats, e-mail, redes)', portao: 'Tela de entrada', hero: 'Logo (cantos)', keynote: 'Apresentação', letreiro: 'Letreiro', servicos: 'Serviços', eventos: 'Eventos', pacotes: 'Pacotes', trabalhos: 'Trabalhos', processo: 'Como funciona', trofeus: 'Troféus', sobre: 'Sobre você', depoimentos: 'Depoimentos', fora: 'Fora das câmeras', faculdade: 'Faculdade', faq: 'Dúvidas', fecho: 'Contato (título)', fada: 'Fadinha guia', meta: 'Título da aba', rodape: 'Rodapé' };

export function ligar(api) {
  const { editor } = api;
  editor.ativo = true;
  document.body.classList.add('editando');
  let renderT;
  const salvar = (rerender = true) => {
    api.salvarRascunho(); status(localStorage.getItem(AUTO) === '1' ? 'publicando em instantes…' : 'salvo aqui. clica em Publicar no site');
    if (localStorage.getItem(AUTO) === '1' && localStorage.getItem(TOKEN)) { clearTimeout(pubT); pubT = setTimeout(publicar, 4000); }
    if (rerender) { clearTimeout(renderT); renderT = setTimeout(() => api.render(), 350); }
  };

  /* ---------- barra ---------- */
  const barra = document.createElement('div');
  barra.className = 'ed-barra';
  barra.innerHTML = `<span class="ed-titulo">✎ modo edição</span><span class="ed-status">clique em qualquer texto pra editar</span>
    <button type="button" data-ed="fotos">📷 Fotos</button>
    <button type="button" data-ed="dados">Listas e dados</button>
    <button type="button" class="verde" data-ed="publicar">Publicar no site ✦</button>
    <label title="Publica sozinho alguns segundos depois de cada mudança"><input type="checkbox" data-ed="auto"> publicar sozinho</label>
    <button type="button" data-ed="token">Conectar GitHub</button>
    <button type="button" data-ed="baixar">Baixar backup</button>
    <label>Importar<input type="file" accept="application/json,.json" hidden data-ed="importar"></label>
    <button type="button" data-ed="descartar">Descartar rascunho</button>
    <button type="button" data-ed="sair">Sair</button>`;
  document.body.append(barra);
  const status = (m) => ($('.ed-status', barra).textContent = m);
  const autoBox = $('[data-ed="auto"]', barra); autoBox.checked = localStorage.getItem(AUTO) === '1';
  autoBox.addEventListener('change', () => { localStorage.setItem(AUTO, autoBox.checked ? '1' : '0'); if (autoBox.checked && !localStorage.getItem(TOKEN)) pedirToken(); });
  let pubT = null, publicando = false;
  async function publicar() {
    if (!localStorage.getItem(TOKEN)) { pedirToken(); return; }
    if (publicando) { clearTimeout(pubT); pubT = setTimeout(publicar, 1500); return; }
    publicando = true; status('publicando…');
    try {
      // pega a versão mais nova do GitHub e põe só as tuas mudanças por cima (não apaga o que mudou por fora)
      const atualGh = await gh('content.json?ref=main');
      const remoto = atualGh ? JSON.parse(decodeURIComponent(escape(atob(atualGh.content.replace(/\n/g, ''))))) : api.C();
      const final = api.mesclar(remoto, api.base(), api.C());
      await gh('content.json', 'PUT', { message: 'Atualiza conteúdo pelo modo edição', content: b64(JSON.stringify(final, null, 2)), branch: 'main', ...(atualGh?.sha ? { sha: atualGh.sha } : {}) });
      api.setC(final); api.setBase(structuredClone(final)); api.render();
      localStorage.removeItem(api.RASCUNHO); status('publicado ✓ o site atualiza em ~1 minuto'); api.aviso('publicado no site ✦'); }
    catch (e) { status('não publicou: ' + e.message); api.aviso('não deu pra publicar. confere o token do GitHub'); }
    publicando = false;
  }
  function pedirToken() {
    abrirPainel(`<h3>Conectar ao GitHub</h3>
      <p>Uma vez só, neste navegador. Assim tudo que você muda vai direto pro site, sem baixar arquivo.</p>
      <ol style="padding-left:18px;display:grid;gap:6px;font-size:14px"><li>Abre <b>github.com/settings/personal-access-tokens/new</b></li><li>Nome: <i>delulu site</i>. Em <b>Repository access</b> escolhe <b>Only select repositories → ${REPO}</b></li><li>Em <b>Permissions → Contents</b> marca <b>Read and write</b></li><li>Gera e cola o token aqui embaixo</li></ol>
      <label>Token<input type="text" data-tk placeholder="github_pat_…" autocomplete="off"></label>
      <button type="button" class="ed-add" data-salvar-tk>Salvar e testar</button>
      <p style="font-size:13px;color:#6B6A66">O token fica guardado só neste navegador. Não usa em computador dos outros.</p>`);
    const p = $('.ed-painel');
    $('[data-salvar-tk]', p).addEventListener('click', async () => { const v = $('[data-tk]', p).value.trim(); if (!v) return; localStorage.setItem(TOKEN, v); try { await gh('content.json?ref=main'); api.aviso('GitHub conectado ✦'); status('conectado ao GitHub'); fecharPainel(); } catch (e) { localStorage.removeItem(TOKEN); api.aviso('token não funcionou: ' + e.message); } });
  }

  barra.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-ed]'); if (!b) return;
    const acao = b.dataset.ed;
    if (acao === 'dados') abrirPainel();
    if (acao === 'fotos') todasFotos();
    if (acao === 'publicar') publicar();
    if (acao === 'token') pedirToken();
    if (acao === 'baixar') {
      const blob = new Blob([JSON.stringify(api.C(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'content.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      api.aviso('backup baixado');
    }
    if (acao === 'copiar') { try { await navigator.clipboard.writeText(JSON.stringify(api.C(), null, 2)); api.aviso('JSON copiado'); } catch { api.aviso('Não deu pra copiar'); } }
    if (acao === 'descartar') {
      if (b.dataset.certeza) { localStorage.removeItem(api.RASCUNHO); location.hash = ''; location.reload(); }
      else { b.dataset.certeza = 1; b.textContent = 'Clica de novo pra confirmar'; setTimeout(() => { delete b.dataset.certeza; b.textContent = 'Descartar rascunho'; }, 3000); }
    }
    if (acao === 'sair') { history.replaceState(null, '', location.pathname); location.reload(); }
  });
  $('[data-ed="importar"]', barra).addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { const novo = JSON.parse(await f.text()); api.setC(novo); salvar(); api.aviso('content.json importado'); } catch { api.aviso('Esse arquivo não é um JSON válido'); }
  });

  /* ---------- textos direto na página ---------- */
  function marcar() {
    $$('[data-k]').forEach((el) => {
      if (el.dataset.edOk) return; el.dataset.edOk = 1;
      try { el.contentEditable = 'plaintext-only'; } catch { el.contentEditable = 'true'; }
      if (el.contentEditable !== 'plaintext-only') el.contentEditable = 'true';
      el.spellcheck = true;
      el.addEventListener('input', () => { api.por(el.dataset.k, el.innerText.replace(/\s+/g, ' ').trim()); el.classList.toggle('vazio', el.innerText.trim().startsWith('[')); salvar(false); });
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
      el.addEventListener('blur', () => salvar(true));
    });
    $$('[data-img]').forEach((el) => {
      if (el.dataset.edImg) return; el.dataset.edImg = 1;
      el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); escolherImagem(el.dataset.img); }, true);
    });
  }
  editor.marcar = marcar;
  const troca = document.createElement('button'); troca.type = 'button'; troca.className = 'ed-troca'; troca.textContent = '📷 trocar'; troca.hidden = true; document.body.append(troca);
  let alvoImg = null;
  document.addEventListener('pointerover', (e) => { if (!editor.ativo) return; const el = e.target.closest?.('[data-img]'); if (!el || el.closest('.ed-painel')) return; alvoImg = el; const r = el.getBoundingClientRect(); Object.assign(troca.style, { left: Math.max(8, r.left + 8) + 'px', top: Math.max(8, r.top + 8) + 'px' }); troca.hidden = false; });
  addEventListener('scroll', () => { troca.hidden = true; }, { passive: true });
  troca.addEventListener('click', () => { if (alvoImg) escolherImagem(alvoImg.dataset.img); troca.hidden = true; });
  document.addEventListener('dragover', (e) => { if (editor.ativo && e.target.closest?.('[data-img]')) { e.preventDefault(); e.target.closest('[data-img]').classList.add('ed-sobre'); } });
  document.addEventListener('dragleave', (e) => e.target.closest?.('[data-img]')?.classList.remove('ed-sobre'));
  document.addEventListener('drop', async (e) => { const el = e.target.closest?.('[data-img]'); if (!editor.ativo || !el || el.closest('.ed-painel')) return; e.preventDefault(); el.classList.remove('ed-sobre'); const f = e.dataTransfer.files[0]; if (f) await usarArquivo(el.dataset.img, f); });
  // links e botões não navegam enquanto edita
  document.addEventListener('click', (e) => { if (!editor.ativo) return; const a = e.target.closest('a[href], [data-copiar], .aba'); if (a && !a.closest('.ed-barra, .ed-painel') && e.target.closest('[data-k]')) e.preventDefault(); }, true);
  marcar();

  /* ---------- imagens ---------- */
  function escolherImagem(caminho) {
    const atual = api.pegar(caminho) || ''; const vid = /\.(mp4|webm|mov)$/i.test(atual);
    abrirPainel(`<h3>Trocar foto${caminho.endsWith('video') ? ' / vídeo' : ''}</h3>
      <div class="ed-solta" data-solta tabindex="0">${atual && !atual.startsWith('[') ? (vid ? `<video src="${esc(atual)}" muted autoplay loop playsinline></video>` : `<img src="${esc(atual)}" alt="">`) : '<span>sem foto ainda</span>'}<b>toca aqui ou arrasta a foto/vídeo</b></div>
      <input type="file" accept="image/*,video/mp4,video/webm,video/quicktime" data-arq hidden>
      <details><summary style="cursor:pointer;font-size:14px">usar um link em vez de arquivo</summary><label>link ou caminho<input type="text" data-cam value="${esc(atual.startsWith('data:') ? '' : atual)}"></label></details>
      <button type="button" data-tirar class="ed-add">tirar a foto (vira espaço reservado)</button>`);
    const p = $('.ed-painel'), zona = $('[data-solta]', p), arq = $('[data-arq]', p);
    zona.addEventListener('click', () => arq.click()); zona.addEventListener('keydown', (e) => { if (e.key === 'Enter') arq.click(); });
    zona.addEventListener('dragover', (e) => { e.preventDefault(); zona.classList.add('sobre'); }); zona.addEventListener('dragleave', () => zona.classList.remove('sobre'));
    zona.addEventListener('drop', async (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { await usarArquivo(caminho, f); fecharPainel(); } });
    $('[data-cam]', p).addEventListener('change', (e) => { api.por(caminho, e.target.value.trim()); salvar(); });
    $('[data-tirar]', p).addEventListener('click', () => { api.por(caminho, ''); salvar(); fecharPainel(); });
    arq.addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; await usarArquivo(caminho, f); fecharPainel(); });
  }
  // todas as fotos do site num lugar só
  function todasFotos() {
    const lista = [];
    const andar = (v, cam) => { if (Array.isArray(v)) v.forEach((x, i) => andar(x, `${cam}.${i}`)); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => andar(x, cam ? `${cam}.${k}` : k));
      else if (typeof v === 'string') { const ult = cam.split('.').slice(-1)[0], pen = cam.split('.').slice(-2)[0]; if (CAMPOS_IMAGEM.includes(ult) || ['imagens', 'posts'].includes(pen) || /\.(webp|jpe?g|png|gif|mp4|webm)$/i.test(v)) if (!cam.startsWith('fada.audios')) lista.push({ cam, v }); } };
    andar(api.C(), '');
    abrirPainel(`<h3>Todas as fotos e vídeos</h3><p>Toca numa pra trocar. Dá pra arrastar um arquivo em cima também.</p>
      <div class="ed-fotos">${lista.map((x) => `<button type="button" data-foto="${esc(x.cam)}" title="${esc(x.cam)}">${x.v && !x.v.startsWith('[') ? (/\.(mp4|webm|mov)$/i.test(x.v) ? `<video src="${esc(x.v)}" muted></video>` : `<img src="${esc(x.v)}" alt="" loading="lazy">`) : '<span>vazio</span>'}<small>${esc(x.cam.replace(/\.(\d+)/g, ' $1').replace(/\./g, ' › '))}</small></button>`).join('')}</div>`);
    const p = $('.ed-painel');
    p.addEventListener('click', (e) => { const b = e.target.closest('[data-foto]'); if (b) escolherImagem(b.dataset.foto); });
    p.addEventListener('dragover', (e) => { if (e.target.closest('[data-foto]')) e.preventDefault(); });
    p.addEventListener('drop', async (e) => { const b = e.target.closest('[data-foto]'); if (!b) return; e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) { await usarArquivo(b.dataset.foto, f); todasFotos(); } });
  }
  async function usarArquivo(caminho, f) {
    const video = f.type.startsWith('video/');
    if (!localStorage.getItem(TOKEN)) { if (video) { api.aviso('pra vídeo, conecta o GitHub primeiro'); pedirToken(); return; } api.por(caminho, await comprimir(f)); salvar(); api.aviso('imagem trocada'); return; }
    if (video && f.size > 40e6) { api.aviso('vídeo grande demais (máx. 40 MB). comprime antes'); return; }
    status('enviando arquivo…'); api.aviso(video ? 'enviando vídeo… pode demorar um pouquinho' : 'enviando foto…');
    try {
      const blob = video ? f : await (await fetch(await comprimir(f))).blob();
      const nome = `media/enviados/${Date.now().toString(36)}-${f.name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.${video ? f.name.split('.').pop().toLowerCase() : 'webp'}`;
      await subirArquivo(nome, await arqBase64(blob), 'Envia arquivo pelo modo edição');
      api.previa(nome, URL.createObjectURL(blob)); api.por(caminho, nome); salvar(); api.aviso('arquivo no site ✦');
    } catch (e) { api.aviso('não deu pra enviar: ' + e.message); status('erro ao enviar'); }
  }
  async function comprimir(f) {
    const bmp = await createImageBitmap(f); const s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
    cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    return cv.toDataURL('image/webp', .82);
  }

  /* ---------- painel de listas e dados ---------- */
  function fecharPainel() { $('.ed-painel')?.remove(); }
  function abrirPainel(html) {
    fecharPainel();
    const p = document.createElement('div'); p.className = 'ed-painel';
    p.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="etq">painel</span><button type="button" class="ed-add" data-fechar style="margin:0">fechar ✕</button></div>` + (html || menu());
    document.body.append(p);
    p.addEventListener('click', (e) => { if (e.target.closest('[data-fechar]')) fecharPainel(); const s = e.target.closest('[data-secao]'); if (s) abrirSecao(s.dataset.secao); });
  }
  function menu() {
    return `<h3>O que você quer editar?</h3><p>Textos que aparecem na página você edita clicando neles. Aqui ficam as listas (adicionar foto, projeto, site…) e os dados escondidos (e-mail, links).</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${Object.keys(api.C()).map((k) => `<button type="button" class="ed-add" style="margin:0" data-secao="${k}">${NOMES[k] || k}</button>`).join('')}
      <button type="button" class="ed-add" style="margin:0" data-secao="__json">JSON completo</button></div>`;
  }
  function abrirSecao(chave) {
    if (chave === '__json') {
      abrirPainel(`<h3>JSON completo</h3><p>Para quem quer mexer em tudo de uma vez. Se quebrar o formato, aparece um aviso e nada é salvo.</p><textarea style="width:100%;min-height:50vh;font:12px/1.4 var(--mono);border:2px solid #111;border-radius:12px;padding:10px" data-json>${esc(JSON.stringify(api.C(), null, 2))}</textarea><button type="button" class="ed-add" data-aplicar>Aplicar</button>`);
      $('[data-aplicar]').addEventListener('click', () => { try { api.setC(JSON.parse($('[data-json]').value)); salvar(); api.aviso('Aplicado'); } catch { api.aviso('JSON com erro, confere vírgulas e aspas'); } });
      return;
    }
    abrirPainel(`<h3>${NOMES[chave] || chave}</h3><div data-form></div><button type="button" class="ed-add" data-voltar>← voltar</button>`);
    const p = $('.ed-painel');
    $('[data-voltar]', p).addEventListener('click', () => abrirPainel());
    const desenhar = () => { $('[data-form]', p).innerHTML = campo(chave, api.pegar(chave)); };
    desenhar();
    p.addEventListener('input', (e) => { const i = e.target.closest('[data-cam]'); if (!i || i.type === 'file') return; api.por(i.dataset.cam, i.value); salvar(); });
    p.addEventListener('change', async (e) => { const i = e.target.closest('[data-arquivo]'); if (!i) return; const f = i.files[0]; if (!f) return; await usarArquivo(i.dataset.arquivo, f); desenhar(); });
    p.addEventListener('click', (e) => {
      const b = e.target.closest('[data-op]'); if (!b) return;
      const lista = api.pegar(b.dataset.lista); const i = +b.dataset.i;
      if (b.dataset.op === 'add') { const modelo = lista[lista.length - 1]; lista.push(modelo == null ? '' : limpar(modelo)); }
      if (b.dataset.op === 'del' && lista.length > 1) lista.splice(i, 1);
      if (b.dataset.op === 'up' && i > 0) [lista[i - 1], lista[i]] = [lista[i], lista[i - 1]];
      if (b.dataset.op === 'down' && i < lista.length - 1) [lista[i + 1], lista[i]] = [lista[i], lista[i + 1]];
      salvar(); desenhar();
    });
  }
  // cópia "em branco" de um item, com dicas do que preencher
  function limpar(v) {
    if (typeof v === 'string') return v.startsWith('#') ? v : '[preencher]';
    if (Array.isArray(v)) return v.map(limpar);
    if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = CAMPOS_IMAGEM.includes(k) || k === 'url' || k === 'link' ? '' : k === 'id' ? 'item-' + Date.now().toString(36) : limpar(x); return o; }
    return v;
  }
  function campo(cam, v, rotulo) {
    const nome = rotulo ?? cam.split('.').pop();
    if (Array.isArray(v)) {
      return `<fieldset style="border:2px solid #111;border-radius:14px;padding:10px;display:grid;gap:10px"><legend class="etq">${esc(nome)} · ${v.length} itens</legend>
        ${v.map((x, i) => `<div style="border-top:1.5px dashed #999;padding-top:8px;display:grid;gap:8px">
          <div style="display:flex;gap:4px;justify-content:flex-end"><span class="etq" style="margin-right:auto">item ${i + 1}</span>
          <button type="button" class="ed-add" style="margin:0;min-height:30px" data-op="up" data-lista="${cam}" data-i="${i}">↑</button>
          <button type="button" class="ed-add" style="margin:0;min-height:30px" data-op="down" data-lista="${cam}" data-i="${i}">↓</button>
          <button type="button" class="ed-add" style="margin:0;min-height:30px" data-op="del" data-lista="${cam}" data-i="${i}">remover</button></div>
          ${campo(`${cam}.${i}`, x, '')}</div>`).join('')}
        <button type="button" class="ed-add" data-op="add" data-lista="${cam}">+ adicionar</button></fieldset>`;
    }
    if (v && typeof v === 'object') return Object.entries(v).map(([k, x]) => campo(`${cam}.${k}`, x)).join('');
    const ehImg = CAMPOS_IMAGEM.includes(nome);
    const valor = typeof v === 'string' && v.startsWith('data:') ? '' : v;
    const longo = typeof v === 'string' && v.length > 70;
    return `<label>${esc(nome)}${ehImg && v?.startsWith?.('data:') ? ' (imagem embutida)' : ''}
      ${longo ? `<textarea data-cam="${cam}" rows="3" style="font:400 15px/1.4 var(--txt);padding:10px 12px;border:2px solid #111;border-radius:12px">${esc(valor)}</textarea>` : `<input type="text" data-cam="${cam}" value="${esc(valor)}">`}
      ${ehImg ? `<input type="file" accept="${nome === 'video' ? 'video/*' : 'image/*,video/*'}" data-arquivo="${cam}">` : ''}</label>`;
  }

  status(localStorage.getItem(TOKEN) ? 'conectado ao GitHub. edita e publica' : 'clique em qualquer texto pra editar');
  api.aviso('Modo edição ligado ✎');
}
