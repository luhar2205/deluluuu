# The Delulu Labs — portfólio

Site estático (HTML, CSS, JS, WebP). Não precisa de build.

## Trocar textos, links e imagens
1. Edite `conteudo.json` (e-mail, Instagram, TikTok estão marcados com PREENCHER).
2. Rode `python3 montar.py` (precisa de Python 3 + Pillow) para gerar o `index.html` de novo.

## Ver no computador
`python3 -m http.server 8080` dentro desta pasta e abra http://localhost:8080

## Publicar
GitHub Pages: suba os arquivos de dentro da pasta num repositório → Settings → Pages → branch main, pasta /.
Netlify: arraste a pasta em app.netlify.com/drop.

Fontes: Bricolage Grotesque, Instrument Sans e Newsreader (Google Fonts, OFL), servidas pelo próprio site.
Rolagem suave: Lenis (MIT).
