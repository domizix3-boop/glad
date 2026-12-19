import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    // fontes e imagens sempre como ficheiros (melhor cache)
    assetsInlineLimit: 0,
  },
});
