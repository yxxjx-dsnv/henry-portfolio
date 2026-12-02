import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';

const commitHash = (() => {
  try {
    return execSync('git rev-parse --short HEAD').toString().trim();
  } catch {
    return 'unknown';
  }
})();

// Rapier's compat build carries its 3 MB physics wasm inside the JS as base64 (4.1 MB, 1.7 MB
// gzipped, decoded on the main thread). Point its init at the real .wasm file instead: 1.2 MB
// gzipped, compiled while it downloads. Pinned to the 0.21 build: if the inline string ever
// moves, the build fails here rather than quietly shipping the blob again.
const rapierWasmFile = {
  name: 'rapier-wasm-file',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!id.replace(/\\/g, '/').endsWith('@dimforge/rapier3d-compat/dist/rapier.mjs')) return;
    const out = code.replace(/[\w$]+\.toByteArray\("AGFzbQ[A-Za-z0-9+/=]*"\)\.buffer/, '__rapierWasm');
    if (out === code) throw new Error('rapier-wasm-file: inline wasm not found in rapier.mjs');
    return { code: `import __rapierWasm from './rapier_wasm3d_bg.wasm?url';\n${out}`, map: null };
  },
};

export default defineConfig({
  base: '/',
  plugins: [react(), rapierWasmFile],
  define: {
    __COMMIT_HASH__: JSON.stringify(commitHash),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    css: false,
  },
});
