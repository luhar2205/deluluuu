# the delulu labs — site (v4)

Site estático (HTML, CSS e JS puro). Publicado pelo GitHub Pages: https://luhar2205.github.io/deluluuu/

## Editar sem mexer em código
1. Abre `https://luhar2205.github.io/deluluuu/#editar` (ou aperta Ctrl+Shift+E, ou clica 3 vezes no morceguinho do rodapé).
2. Clica em qualquer texto e escreve por cima. Clica numa imagem ou num espaço tracejado pra trocar.
3. Em **Listas e dados** você adiciona/tira serviços, fotos, trabalhos, vídeos dos reels, cases, sites, perguntas e preenche **whatsapp, e-mail, instagram e tiktok**.
4. Tudo fica salvo como rascunho só no seu navegador. Pra publicar: **Baixar content.json** → no GitHub, *Add file → Upload files* → solta o arquivo (substitui o antigo) → *Commit*.

## Fotos e vídeos
- Sobe os arquivos na pasta `media/` (webp ou jpg até ~1600 px; vídeos mp4 verticais leves, até ~8 MB).
- No editor, escreve o caminho, ex.: `media/casamento-01.webp`. Nos reels, o campo `video` aceita `media/reel-casamento.mp4` e `capa` aceita uma imagem.
- Tudo que começa com `[` aparece tracejado no site: é espaço reservado esperando conteúdo.

## WhatsApp
Preenche `contato.whatsapp` só com números (DDD + número). Todos os botões passam a abrir o WhatsApp com mensagem pronta (cada serviço tem a sua em `msg`).

## Logo
As camadas vieram do PSD original (`media/logo/`), posição em `media/logo/mapa.json`.
Fontes: Bricolage Grotesque, Geist e Geist Mono (OFL), servidas pelo próprio site.

## Som e fadinha
- Os efeitos sonoros estão em `media/sons/` (Freesound, licença CC0, créditos em `media/sons/CREDITOS.md`). A trilha de fundo é `media/sons/trilha.mp3`: troca pelo arquivo que quiser com o mesmo nome.
- A voz da fadinha usa a voz em português do próprio aparelho (muda um pouco entre iPhone, Android e computador).
- As falas da fadinha e as opções do menu "o que você quer negociar?" ficam em **Listas e dados → Fadinha guia**.
