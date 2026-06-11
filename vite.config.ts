import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://ke-netizen-oops.github.io/portfolio-site/
export default defineConfig({
  base: '/portfolio-site/',
  plugins: [react()],
});
