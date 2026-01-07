import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.json')) {
            return 'data/[name].[hash][extname]';
          }
          return 'assets/[name].[hash][extname]';
        },
      },
    },
  },
  base: '/nickkool-JSFE2025Q3/rss-puzzle/',
  server: {
    fs: {
      allow: ['..'],
    },
  },
  define: {
    __DEV__: JSON.stringify(false),
  },
});
