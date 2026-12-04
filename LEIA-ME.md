# The Delulu Labs — portfólio

Site estático (HTML, CSS e JS puros). Não precisa instalar nada nem compilar.

## Editar sem depender de ninguém
1. Abra o site com `#editar` no fim do endereço (ex.: `https://luhar2205.github.io/deluluuu/#editar`),
   ou aperte **Ctrl + Shift + E**, ou dê **três cliques no morceguinho** do rodapé.
2. Clique em qualquer texto para escrever por cima. Clique em qualquer imagem (ou espaço reservado) para trocar.
3. **Listas e dados**: adicionar/remover fotos, logos, campanhas, sites (com o link do site vivo), cases;
   e-mail, WhatsApp, Instagram, TikTok, vídeo de apresentação.
4. Tudo fica salvo como rascunho no seu navegador. Para publicar de verdade:
   **Baixar content.json** → no GitHub, *Add file → Upload files* → solte o `content.json` → *Commit*.
5. Fotos novas: suba em `media/` no GitHub e use o caminho (ex.: `media/ensaio-01.webp`).
   Dá pra escolher do computador também, mas aí a foto fica dentro do content.json (pesa).

Textos que começam com `[preencher` aparecem tracejados: são espaços reservados.

## Estrutura
- `content.json` — todo o texto, links e imagens
- `app.js` — animações e montagem das seções · `editor.js` — modo edição
- `media/logo/` — o logo separado em camadas (base + fadas, sóis, estrelas, morcego) e `mapa.json` com as posições

Fontes: Unbounded, Geist e Geist Mono (Google Fonts, OFL), servidas pelo próprio site. Rolagem suave: Lenis (MIT).
