import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function serveJeePdfsPlugin() {
  return {
    name: 'serve-jee-pdfs',
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        const decodedUrl = decodeURIComponent(req.url || '');
        if (decodedUrl.startsWith('/jee_main_pyqs/')) {
          const fileName = decodedUrl.replace('/jee_main_pyqs/', '');
          const filePath = path.join('C:\\Users\\VICTUS\\Downloads\\jee pyqs', fileName);
          if (fs.existsSync(filePath)) {
            res.writeHead(200, {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `inline; filename="${encodeURIComponent(fileName)}"`,
            });
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        if (decodedUrl.startsWith('/jee_adv_pyqs/')) {
          const fileName = decodedUrl.replace('/jee_adv_pyqs/', '');
          const filePath = path.join('C:\\Users\\VICTUS\\Downloads\\jee advanced pyqs', fileName);
          if (fs.existsSync(filePath)) {
            res.writeHead(200, {
              'Content-Type': 'application/pdf',
              'Content-Disposition': `inline; filename="${encodeURIComponent(fileName)}"`,
            });
            fs.createReadStream(filePath).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveJeePdfsPlugin()],
  build: {
    emptyOutDir: false,
    chunkSizeWarningLimit: 850,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          katex: ['katex'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 5175,
    strictPort: false,
    watch: {
      ignored: [
        '**/dist/**',
        '**/android/**',
        '**/scratch/**',
        '**/.git/**',
        '**/.system_generated/**',
        '**/public/chapter_questions/**',
      ],
    },
  },
});
