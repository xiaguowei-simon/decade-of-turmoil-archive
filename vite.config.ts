import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const basePath = process.env.VITE_BASE || './';

export default defineConfig({
  base: basePath,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'icons-vendor';
            return 'react-vendor';
          }
          if (id.includes('/src/data/events') || id.includes('\\src\\data\\events')) return 'data-events';
          if (id.includes('/src/data/people') || id.includes('\\src\\data\\people')) return 'data-people';
          if (id.includes('/src/data/topics') || id.includes('\\src\\data\\topics')) return 'data-topics';
          if (id.includes('/src/data/concepts') || id.includes('\\src\\data\\concepts')) return 'data-concepts';
          if (id.includes('/src/data/sources') || id.includes('\\src\\data\\sources')) return 'data-sources';
          if (id.includes('/src/data/') || id.includes('\\src\\data\\')) return 'data-modules';
          return undefined;
        }
      }
    }
  }
});
