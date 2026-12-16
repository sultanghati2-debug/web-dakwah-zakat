import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('react') || id.includes('scheduler') || id.includes('remix-run')) {
            return 'react-vendor';
          }
          if (id.includes('lucide-react')) {
            return 'ui-icons';
          }
          if (id.includes('axios')) {
            return 'http-client';
          }
          return 'vendor';
        },
      },
    },
  },
});
