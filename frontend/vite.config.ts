import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [tailwindcss(), vue()],
  resolve: {
    alias: {
      '@components': '/src/components',
      '@composables': '/src/composables',
      '@data': '/src/data',
      '@functions': '/src/functions',
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      usePolling: true,
    },
    proxy: {
      '/api': 'http://backend:3000',
      '/ws': {
        target: 'ws://backend:3000',
        ws: true,
      },
    },
  },
});
