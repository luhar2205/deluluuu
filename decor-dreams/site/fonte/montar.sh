#!/bin/bash
# refaz o site inteiro. Precisa de node e python3 com Pillow.
cd "$(dirname "$0")" || exit 1
[ -e node_modules ] || npm i three esbuild
node construir.mjs
E="npx esbuild --bundle --minify --format=esm --loader:.json=json"
$E montar.js --outfile=../montar/montar.js
$E foto3d.js --outfile=../montar/foto.js
