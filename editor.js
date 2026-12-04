// editor.js — modo edição do Delulu Labs.
// Abre com #editar no endereço, Ctrl+Shift+E ou três cliques no morceguinho do rodapé.
// Tudo que você muda fica salvo como rascunho NESTE navegador. Para publicar: "Baixar content.json"
// e substituir o arquivo content.json no GitHub (Add file → Upload files).
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CAMPOS_IMAGEM = ['src', 'capa', 'foto', 'antes', 'depois', 'video'];
const NOMES = { contato: 'Contato (whats, e-mail, redes)', portao: 'Tela de entrada', hero: 'Logo (cantos)', keynote: 'Apresentação', letreiro: 'Letreiro', servicos: 'Serviços', eventos: 'Eventos', pacotes: 'Pacotes', trabalhos: 'Trabalhos', processo: 'Como funciona', trofeus: 'Troféus', sobre: 'Sobre você', depoimentos: 'Depoimentos', fora: 'Fora das câmeras', faculdade: 'Faculdade', faq: 'Dúvidas', fecho: 'Contato (título)', fada: 'Fadinha guia', meta: 'Título da aba', rodape: 'Rodapé' };

export function ligar(api) {
  const { editor } = api;
  editor.ativo = true;
  document.body.classList.add('editando');
  let renderT;
  const salvar = (rerender = true) => {
    api.salvarRascunho(); status('rascunho salvo neste navegador');
    if (rerender) { clearTimeout(renderT); renderT = setTimeout(() => api.render(), 350); }
  };

  /* ---------- barra ---------- */
  const barra = document.createElement('div');
  barra.className = 'ed-barra';
  barra.innerHTML = `<span class="ed-titulo">✎ modo edição</span><span class="ed-status">clique em qualquer texto pra editar</span>
    <button type="button" data-ed="dados">Listas e dados</button>
    <button type="button" class="verde" data-ed="baixar">Baixar content.json</button>
    <button type="button" data-ed="copiar">Copiar JSON</button>
    <label>Importar<input type="file" accept="application/json,.json" hidden data-ed="importar"></label>
    <button type="button" data-ed="descartar">Descartar rascunho</button>
    <button type="button" data-ed="sair">Sair</button>`;
  document.body.append(barra);
  const status = (m) => ($('.ed-status', barra).textContent = m);

  barra.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-ed]'); if (!b) return;
    const acao = b.dataset.ed;
    if (acao === 'dados') abrirPainel();
    if (acao === 'baixar') {
      const blob = new Blob([JSON.stringify(api.C(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'content.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      api.aviso('Agora sobe esse content.json no GitHub no lugar do antigo');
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
  // links e botões não navegam enquanto edita
  document.addEventListener('click', (e) => { if (!editor.ativo) return; const a = e.target.closest('a[href], [data-copiar], .aba'); if (a && !a.closest('.ed-barra, .ed-painel') && e.target.closest('[data-k]')) e.preventDefault(); }, true);
  marcar();

  /* ---------- imagens ---------- */
  function escolherImagem(caminho) {
    abrirPainel(`<h3>Trocar imagem</h3>
      <p>Melhor jeito: sobe a foto na pasta <b>media/</b> do GitHub e escreve o caminho aqui (ex.: <code>media/ensaio-01.webp</code>). Também dá pra escolher um arquivo do computador: ele fica embutido no content.json (deixa o arquivo pesado, use pouco).</p>
      <label>Caminho ou link<input type="text" data-cam value="${esc(api.pegar(caminho)?.startsWith?.('data:') ? '(imagem embutida)' : api.pegar(caminho) || '')}"></label>
      <label>Ou escolher do computador<input type="file" accept="image/*" data-arq></label>
      <button type="button" data-tirar class="ed-add">Deixar vazio (vira espaço reservado)</button>`);
    const p = $('.ed-painel');
    $('[data-cam]', p).addEventListener('change', (e) => { api.por(caminho, e.target.value.trim()); salvar(); });
    $('[data-tirar]', p).addEventListener('click', () => { api.por(caminho, ''); salvar(); fecharPainel(); });
    $('[data-arq]', p).addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; api.por(caminho, await comprimir(f)); salvar(); fecharPainel(); api.aviso('Imagem trocada'); });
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
    p.addEventListener('change', async (e) => { const i = e.target.closest('[data-arquivo]'); if (!i) return; const f = i.files[0]; if (!f) return; api.por(i.dataset.arquivo, await comprimir(f)); salvar(); desenhar(); });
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
      ${ehImg && nome !== 'video' ? `<input type="file" accept="image/*" data-arquivo="${cam}">` : ''}</label>`;
  }

  status(document.documentElement.classList.contains('tem-rascunho') ? 'rascunho local carregado' : 'clique em qualquer texto pra editar');
  api.aviso('Modo edição ligado ✎');
}
