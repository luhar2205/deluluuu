#!/bin/bash
# refaz o gerador de PDF
cd "$(dirname "$0")" || exit 1
[ -e node_modules ] || npm i jspdf esbuild
npx esbuild pdf-src.js --bundle --minify --format=esm --external:html2canvas --external:dompurify --external:canvg --outfile=../pdf.js
