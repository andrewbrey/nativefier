// CJS shim for yargs v18 (ESM-only) to work with Jest's module system.
// Jest can't require() ESM modules, so we use an esbuild-bundled CJS version.
// Regenerate bundle with: bash jest/generate-bundles.sh
const yargsModule = require('./yargs-bundle.cjs');
const yargsFn = yargsModule.default || yargsModule;
module.exports = { __esModule: true, default: yargsFn };
