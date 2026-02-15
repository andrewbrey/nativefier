// CJS shim for @electron/get v4 (ESM-only) to work with Jest's module system.
// Jest can't require() ESM modules, so we use an esbuild-bundled CJS version.
// Regenerate bundle with: bash jest/generate-bundles.sh
module.exports = require('./electron-get-bundle.cjs');
