import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) {
            return 'vendor-react';
          }
          if (id.includes('src/data/terminalVideos.json')) {
            return 'data-terminal-videos';
          }
          if (id.includes('src/data/toolBriefs.js')) {
            return 'data-tool-briefs';
          }
          if (id.includes('src/data/tools.json')) {
            return 'data-tools';
          }
          return undefined;
        },
      },
    },
  },
});
