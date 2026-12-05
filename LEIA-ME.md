# the delulu labs — site (v6)

Site estático (HTML, CSS e JS puro), publicado pelo GitHub Pages: https://luhar2205.github.io/deluluuu/

## Editar e publicar na hora (sem baixar arquivo)
1. Abre `https://luhar2205.github.io/deluluuu/#editar` (ou Ctrl+Shift+E, ou 3 cliques no morceguinho do rodapé).
2. Clica em **Conectar GitHub** (uma vez só, neste navegador) e segue os 4 passos pra colar o token.
3. Edita direto na página: clica nos textos, clica nas fotos/vídeos pra trocar. Em **Listas e dados** ficam whatsapp, redes, música, pacotes, troféus, fotos, falas da fada etc.
4. Clica **Publicar no site ✦** — ou marca **publicar sozinho** e ele publica alguns segundos depois de cada mudança. O site atualiza pra todo mundo em ~1 minuto.
5. Fotos e vídeos escolhidos do computador sobem sozinhos pra `media/enviados/` (vídeo até 40 MB; o ideal é bem menos).

## Música
Em **Listas e dados → Música**, cola o link da música do Spotify (`open.spotify.com/track/…`) ou do Apple Music. Ela aparece no menu de vidro (botão ☰ lá em cima).

## Fada madrinha
- Ela se chama Lulu. Falas, ordem (`sequencias`) e pra onde ela aponta (`alvos`): **Listas e dados → Fadinha guia**.
- Feed do Instagram automático: conecta o perfil num serviço de feed (ex.: Behold.so), copia a URL do feed JSON e cola em **Instagram → perfis → feed**.
- Voz: lista das falas em `media/voz/FALAS.md`. Gera no VoiceStudio/ElevenLabs, sobe os mp3 e preenche `audios`. Sem áudio, ela usa a voz do aparelho.
- Atenção: os pesos padrão do VoiceStudio (OmniVoice) são de uso não comercial (CC-BY-NC). Pra usar no site de trabalho, escolhe no Model Manager um modelo com licença comercial, ou usa ElevenLabs.

## Orçamento → WhatsApp (+ planilha/CRM opcional)
O botão "quero saber o valor" abre um passo a passo que monta a mensagem e abre o WhatsApp.
Pra cada pedido também cair numa planilha do Google:
1. Abre a planilha **Delulu · pedidos** → **Extensões → Apps Script** → apaga tudo e cola:
```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const pl = SpreadsheetApp.getActiveSpreadsheet();
  const pedidos = pl.getSheets()[0];
  if (d.tipo === 'briefing') {
    const aba = pl.getSheetByName('briefings') || pl.insertSheet('briefings');
    if (aba.getLastRow() === 0) aba.appendRow(['código', 'quando', 'nome', 'marca', 'o que faz', 'personalidade', 'cores', 'evitar cores', 'referências', 'não quer parecer', 'aplicações', 'mais']);
    aba.appendRow([d.codigo, new Date(d.quando), d.nome, d.marca, d.sobre, d.personalidade, d.cores, d.cores_evitar, d.referencias, d.evitar, d.aplicacoes, d.extra]);
    // marca "briefing recebido" (coluna L) na linha do pedido com o mesmo código
    const cods = pedidos.getRange(1, 1, pedidos.getLastRow(), 1).getValues().flat();
    const i = cods.indexOf(d.codigo);
    if (d.codigo && i > -1) pedidos.getRange(i + 1, 12).setValue('sim');
    return ContentService.createTextOutput('ok');
  }
  // código | nome | @ ou whats | serviço | data do evento | cidade | valor | status | último contato | canal | detalhes | briefing recebido
  const detalhes = ['evento', 'convite', 'marca', 'ramo', 'situacao', 'perfil', 'produto', 'horario', 'horas', 'locais', 'prazo', 'obs']
    .filter((k) => d[k]).map((k) => d[k]).join(' · ');
  const precisaBriefing = /logo/.test(d.servico || '') ? 'não' : '-';
  pedidos.appendRow([d.codigo, d.nome || '', d.perfil || '', d.servico || '', d.data || '', d.cidade || '', '',
    'novo', new Date(d.quando), d.canal || '', detalhes, precisaBriefing]);
  return ContentService.createTextOutput('ok');
}
```
2. **Implantar → Nova implantação → App da Web**. Executar como: **eu**. Quem pode acessar: **qualquer pessoa**. Copia a URL que termina em `/exec`.
3. Cola a URL em **Listas e dados → Contato → crm_webhook**.

## Sons
Efeitos em `media/sons/` (Freesound, CC0, créditos em `media/sons/CREDITOS.md`). Trilha de fundo: `media/sons/trilha.mp3`.

## Logo
Camadas do PSD original em `media/logo/` (contorno refeito igual ao PNG oficial), posições em `media/logo/mapa.json`.
Fontes: Bricolage Grotesque e Geist Mono (OFL), servidas pelo próprio site.
