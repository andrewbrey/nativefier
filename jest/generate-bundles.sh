#!/bin/bash
# Generates CJS bundles for ESM-only packages so Jest can load them.
# Run after npm install or when updating these packages.
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
BANNER='var __import_meta_url = typeof __filename !== "undefined" ? require("url").pathToFileURL(__filename).href : undefined;
var __import_meta_dirname = typeof __dirname !== "undefined" ? __dirname : undefined;
var __import_meta_filename = typeof __filename !== "undefined" ? __filename : undefined;'

cd "$PROJECT_DIR"

echo "Bundling yargs..."
npx esbuild node_modules/yargs/index.mjs \
  --bundle --format=cjs --platform=node \
  --outfile=jest/yargs-bundle.cjs \
  --define:import.meta.url=__import_meta_url \
  --banner:js="$BANNER"

echo "Bundling @electron/get..."
npx esbuild node_modules/@electron/get/dist/index.js \
  --bundle --format=cjs --platform=node \
  --outfile=jest/electron-get-bundle.cjs \
  --define:import.meta.url=__import_meta_url \
  --banner:js="$BANNER"

echo "Bundling @electron/packager..."
npx esbuild node_modules/@electron/packager/dist/index.js \
  --bundle --format=cjs --platform=node \
  --outfile=jest/electron-packager-bundle.cjs \
  --define:import.meta.url=__import_meta_url \
  --define:import.meta.dirname=__import_meta_dirname \
  --define:import.meta.filename=__import_meta_filename \
  --banner:js="$BANNER"

echo "Done. CJS bundles generated in jest/"
