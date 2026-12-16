import { defineConfig } from 'tsup';

export default defineConfig({
    format: ['cjs', 'esm'],
    entry: ['./src/index.ts'],
    dts: true,
    minify: true,
    sourcemap: false,
    shims: true,
    skipNodeModulesBundle: true,
    clean: true,
});
