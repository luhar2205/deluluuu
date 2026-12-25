#!/bin/bash
# refaz o site inteiro: páginas + programa do montador. Precisa de node, python3 com Pillow e "npm i three esbuild"
cd "$(dirname "$0")" && node construir.mjs && npx esbuild --bundle --minify --format=esm --loader:.json=json montar.js --outfile=../montar/montar.js
