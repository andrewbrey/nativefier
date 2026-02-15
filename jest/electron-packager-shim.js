// CJS shim for @electron/packager v19 (ESM-only) to work with Jest's module system.
// Jest can't require() ESM modules, so we use an esbuild-bundled CJS version.
// Note: Integration tests using the full packager may fail due to dynamic import()
// limitations in Jest. The actual runtime build works fine on Node 24.
// Regenerate bundle with: bash jest/generate-bundles.sh
module.exports = require('./electron-packager-bundle.cjs');
