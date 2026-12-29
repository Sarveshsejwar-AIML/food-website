import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work from any GitHub Pages sub-path.
export default defineConfig({
  base: './',
  server: { proxy: { '/api': 'http://localhost:4000' } },
  plugins: [react()],
});
