#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")"

# Check the entry points before replacing a previous build.
for file in index.html style.css main.js assets/dusk.webp assets/Inter.ttf; do
  if [[ ! -s "$file" ]]; then
    echo "Missing or empty site file: $file" >&2
    exit 1
  fi
done

# Publish only browser files, keeping repository metadata out of the site.
rm -rf -- dist
mkdir dist
cp -R index.html style.css main.js assets dist/
echo "Built the BMW i3 tour in dist/"
