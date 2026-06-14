import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: false,
      gzipSize: true,
      brotliSize: true
    })
  ],

  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },

  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1000,

    rollupOptions: {
      output: {
        manualChunks(id) {
          // React core
          if (id.includes('react') || id.includes('react-dom')) {
            return 'react-vendor';
          }

          // Router separado
          if (id.includes('react-router')) {
            return 'router';
          }

          // UI kit separado (MUY IMPORTANTE en tu caso)
          if (id.includes('@blinkdotnew/ui')) {
            return 'ui-kit';
          }

          // node_modules resto
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        }
      }
    }
  },

  optimizeDeps: {
    include: ['react', 'react-dom']
  },

  server: {
    port: 5173,
    strictPort: false,
    host: true,
    allowedHosts: true,
  }
});