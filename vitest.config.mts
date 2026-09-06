import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

/** Only the pure modules run here (src/**\/logic, src/lib, src/ui/theme.test.ts). */
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'node', include: ['src/**/*.test.ts'], reporters: 'dot' },
});
