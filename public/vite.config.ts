import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig} from 'vite';

const projectDir = import.meta.dirname;

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-portfolio-image-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;

          const distDir = path.resolve(projectDir, 'dist');
          const assetCopies = [
            // Portfolio thumbnails and posters are stored outside Vite's
            // default public/ folder, so copy them to their requested URLs.
            {
              source: path.resolve(projectDir, 'assets'),
              destination: path.resolve(distDir, 'assets'),
            },
            // Keep root-relative studio-image URLs available in production.
            {
              source: path.resolve(projectDir, 'src/assets'),
              destination: path.resolve(distDir, 'src/assets'),
            },
          ];

          for (const {source, destination} of assetCopies) {
            if (fs.existsSync(source)) {
              fs.cpSync(source, destination, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': projectDir,
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
