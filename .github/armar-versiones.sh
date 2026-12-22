#!/usr/bin/env bash
# Arma las dos versiones del sitio para poder compararlas:
#  - la 1.0 (esta rama) en la dirección de siempre
#  - la 2.0 (carpeta version-2, que trae el workflow) en /2.0/
# Cuando se elija una, se borra este archivo y el workflow vuelve a armar una sola.
set -euo pipefail

raiz="$PWD"
npm run build

cd "$raiz/version-2"
npm ci --no-audit --no-fund
BASE_PATH="${BASE_PATH%/}/2.0" npx astro build --outDir "$raiz/dist/2.0"
