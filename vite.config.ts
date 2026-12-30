import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { port: 5188, host: '127.0.0.1' },
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  test: { include: ['testy/**/*.test.ts'], coverage: { provider: 'v8', include: ['jadro/**'], reportsDirectory: 'pokrytie', reporter: ['text', 'json-summary'], thresholds: { lines: 100, functions: 100, branches: 100, statements: 100 } } },
} as Parameters<typeof defineConfig>[0]);
