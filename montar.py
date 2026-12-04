"""montar.py — gera o index.html a partir do conteudo.json.
Para trocar textos, links ou imagens: edite conteudo.json e rode  python3 montar.py
"""
import json, html, pathlib
from PIL import Image

AQUI = pathlib.Path(__file__).parent
C = json.loads((AQUI / 'conteudo.json').read_text(encoding='utf-8'))
e = html.escape


def img(src, alt, cls='', eager=False):
    try:
        w, h = Image.open(AQUI / src).size
        dims = f' width="{w}" height="{h}"'
    except Exception:
        dims = ''
    return f'<img src="{e(src)}" alt="{e(alt)}" class="{cls}" loading="{"eager" if eager else "lazy"}" decoding="async"{dims}>'


hero = C['hero']
cartas_hero = [
    ('media/lecard-menina.webp', 'Outdoor LeCard'),
    ('media/radio-2.webp', 'Rádio Cidade'),
    ('media/foto-rembrandt.webp', 'Retrato em luz Rembrandt'),
    ('media/orion.webp', 'Identidade Orion'),
    ('media/grindr-capa.webp', 'Análise Grindr'),
    ('media/foto-photopets.webp', 'Ensaio Photopets'),
    ('media/coisas-naturais.webp', 'Coisas Naturais'),
]

partes = []

# ---------- herói (palco fixo) ----------
partes.append(f'''
<section class="heroi palco" id="topo" aria-label="Apresentação">
  <div class="palco__fixo heroi__fixo">
    <div class="heroi__cartas" aria-hidden="true">
      {''.join(f'<figure class="carta" data-k="{k}">{img(s, a, eager=k < 4)}</figure>' for k, (s, a) in enumerate(cartas_hero))}
    </div>
    <div class="heroi__texto">
      <p class="kicker heroi__kicker">{e(hero['kicker'])}</p>
      <h1 class="heroi__titulo"><span class="heroi__l1">{e(hero['linha1'])}</span> <span class="heroi__l2">{e(hero['linha2'])}</span></h1>
      <p class="heroi__apoio">{e(hero['apoio'])}</p>
    </div>
    <ul class="heroi__meta">{''.join(f'<li>{e(m)}</li>' for m in hero['meta'])}</ul>
  </div>
</section>''')

# ---------- letreiro ----------
itens = ''.join(f'<span class="letreiro__item">{e(t)}</span><span class="letreiro__sep" aria-hidden="true">✳</span>' for t in C['letreiro'])
partes.append(f'''
<div class="letreiro" aria-label="{e(' · '.join(C['letreiro']))}">
  <div class="letreiro__trilho" aria-hidden="true">{itens}{itens}{itens}</div>
</div>''')

# ---------- manifesto + números ----------
nums = ''.join(f'<li data-revela style="--d:{k}"><strong>{e(x["n"])}</strong><span>{e(x["t"])}</span></li>' for k, x in enumerate(C['numeros']))
partes.append(f'''
<section class="manifesto" id="labs" aria-label="Manifesto">
  <p class="kicker">The Delulu Labs</p>
  <p class="manifesto__texto" data-revela data-mascara>{e(C['manifesto'])}</p>
  <ul class="numeros">{nums}</ul>
</section>''')

# ---------- reel (palco horizontal) ----------
cases = C['cases']
cards = ''
for c in cases:
    cards += f'''
      <a class="reel__card" href="#case-{c['id']}" style="--cor:{c['cor']}">
        <div class="reel__img">{img(c['capa'], c['nome'])}</div>
        <div class="reel__info">
          <span class="reel__num">{c['num']}</span>
          <span class="reel__nome">{e(c['nome'])}</span>
          <span class="reel__tipo">{e(c['tipo'])} · {c['ano']}</span>
        </div>
      </a>'''
partes.append(f'''
<section class="reel palco" id="trabalhos" aria-label="Trabalhos selecionados" style="--n:{len(cases)}">
  <div class="palco__fixo reel__fixo">
    <header class="reel__topo">
      <h2 class="reel__titulo">Trabalhos <em>selecionados</em></h2>
      <p class="reel__contador"><span class="reel__atual">01</span> / {len(cases):02d}</p>
    </header>
    <div class="reel__trilho">{cards}
      <a class="reel__card reel__card--fim" href="#fotografia"><span>+ Fotografia</span><em>role para os cases</em></a>
    </div>
    <div class="reel__barra" aria-hidden="true"><span></span></div>
  </div>
</section>''')

# ---------- cases ----------
for k, c in enumerate(cases):
    meta = ''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in c['meta'])
    blocos = ''.join(f'<div class="bloco" data-revela><h4>{e(a)}</h4><p>{e(b)}</p></div>' for a, b in c['blocos'])
    gal = ''.join(f'<figure class="gal gal--{g["forma"]}" data-revela>{img(g["src"], g["leg"])}<figcaption>{e(g["leg"])}</figcaption></figure>' for g in c['galeria'])
    escuro = ' case--escuro' if k % 2 else ''
    partes.append(f'''
<article class="case{escuro}" id="case-{c['id']}" style="--cor:{c['cor']}">
  <header class="case__topo">
    <p class="case__indice"><span>{c['num']}</span> {e(c['tipo'])} · {c['ano']}</p>
    <h3 class="case__titulo" data-revela data-mascara>{e(c['titulo'])}</h3>
    <p class="case__nome">{e(c['nome'])}</p>
  </header>
  <figure class="case__capa" data-janela>{img(c['capa'], c['nome'] + ' · imagem principal')}</figure>
  <div class="case__corpo">
    <dl class="case__meta">{meta}</dl>
    <div class="case__blocos">{blocos}</div>
  </div>
  <div class="case__galeria">{gal}</div>
</article>''')

# ---------- fotografia ----------
F = C['fotografia']
fotos = ''.join(f'''<figure class="foto foto--{f['forma']}" data-revela>
      <div class="foto__img">{img(f['src'], f['nome'] + ': ' + f['leg'])}</div>
      <figcaption><strong>{e(f['nome'])}</strong> {e(f['leg'])}</figcaption></figure>''' for f in F['fotos'])
partes.append(f'''
<section class="fotografia" id="fotografia" aria-label="Fotografia">
  <header class="fotografia__topo">
    <p class="kicker">{e(F['kicker'])}</p>
    <h2 class="fotografia__titulo" data-revela data-mascara>{e(F['titulo'])}</h2>
    <p class="fotografia__apoio" data-revela>{e(F['apoio'])}</p>
  </header>
  <div class="fotografia__grade">{fotos}</div>
</section>''')

# ---------- sobre ----------
S = C['sobre']
partes.append(f'''
<section class="sobre" id="sobre" aria-label="Sobre">
  <figure class="sobre__foto">{img(S['foto'], 'Harley Luiz, retrato')}</figure>
  <div class="sobre__texto">
    <p class="kicker">{e(S['kicker'])}</p>
    <h2 class="sobre__titulo" data-revela data-mascara>{e(S['titulo'])}</h2>
    {''.join(f'<p class="sobre__p" data-revela>{e(t)}</p>' for t in S['texto'])}
    <div class="sobre__colunas">
      <div><h4>O que eu faço</h4><ul class="lista">{''.join(f'<li data-revela>{e(x)}</li>' for x in S['faco'])}</ul></div>
      <div><h4>Reconhecimento</h4><ul class="lista lista--ano">{''.join(f'<li data-revela><span>{e(a)}</span>{e(b)}</li>' for a, b in S['reconhecimento'])}</ul></div>
    </div>
  </div>
</section>''')

# ---------- fecho + rodapé ----------
K = C['contato']
redes = [(n, u) for n, u in [('Instagram', K['instagram']), ('TikTok', K['tiktok']), ('LinkedIn', K['linkedin'])] if u]
Fc = C['fecho']
partes.append(f'''
<section class="fecho" id="contato" aria-label="Contato">
  <h2 class="fecho__titulo" data-revela data-mascara>{e(Fc['titulo'])}</h2>
  <p class="fecho__apoio" data-revela>{e(Fc['apoio'])}</p>
  <div class="fecho__acoes" data-revela>
    <a class="botao" href="mailto:{e(K['email'])}">{e(Fc['botao'])} <span aria-hidden="true">→</span></a>
    {''.join(f'<a class="link" href="{e(u)}" target="_blank" rel="noopener">{n}</a>' for n, u in redes)}
  </div>
</section>
<footer class="rodape">
  <p class="rodape__marca" aria-label="The Delulu Labs"><span class="rodape__linha">DELULU LABS</span></p>
  <div class="rodape__pe"><span>{e(C['rodape'])}</span><a href="#topo" class="link">Voltar ao topo ↑</a></div>
</footer>''')

nav = '''
<header class="nav">
  <a class="nav__marca" href="#topo">The Delulu Labs</a>
  <nav aria-label="Seções"><a href="#trabalhos">Trabalhos</a><a href="#fotografia">Fotografia</a><a href="#sobre">Sobre</a><a href="#contato">Contato</a></nav>
  <span class="nav__status"><i aria-hidden="true"></i>Aberto a projetos</span>
</header>
<div class="cortina" aria-hidden="true"><span class="cortina__marca">delulu<em>labs</em></span><span class="cortina__num">0</span></div>'''

doc = f'''<!doctype html>
<html lang="pt-BR">
<head>
<script>document.documentElement.classList.add('js')</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(C['titulo'])}</title>
<meta name="description" content="{e(C['descricao'])}">
<meta property="og:title" content="{e(C['titulo'])}">
<meta property="og:description" content="{e(C['descricao'])}">
<meta property="og:image" content="media/lecard-menina.webp">
<meta name="theme-color" content="#111010">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 64 64%27%3E%3Crect width=%2764%27 height=%2764%27 rx=%2714%27 fill=%27%23E8265E%27/%3E%3Ctext x=%2732%27 y=%2745%27 font-size=%2738%27 font-family=%27Arial Black,Arial%27 font-weight=%27900%27 text-anchor=%27middle%27 fill=%27%23fff%27%3Ed%3C/text%3E%3C/svg%3E">
<link rel="preload" href="fonts/bricolage-grotesque-latin-standard-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="vendor/lenis.css">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<a class="pular" href="#trabalhos">Pular para os trabalhos</a>
{nav}
<main id="conteudo">{''.join(partes)}
</main>
<script type="module" src="app.js"></script>
</body>
</html>
'''
(AQUI / 'index.html').write_text(doc, encoding='utf-8')
print('index.html gerado,', len(doc) // 1024, 'KB')
