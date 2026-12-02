import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Build 100% estático (dist/) -> Cloudflare Pages. Sem servidor Node em produção.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
