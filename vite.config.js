import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cmsProxyPort, portfolioPlugin } from './scripts/portfolio-vite.js'

export default defineConfig({
  plugins: [react(), portfolioPlugin()],
  preview: {
    proxy: {}, // Vite otherwise inherits the dev-only Decap proxy.
  },
  server: {
    host: '127.0.0.1',
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem,key,pfx,p12}', '**/.git/**', '**/CONTENT_DATA.md', '**/private/**'],
    },
    proxy: {
      '/admin/local-api/': {
        target: 'http://127.0.0.1:' + cmsProxyPort,
        rewrite: path => path.replace(/^\/admin\/local-api/, ''),
        changeOrigin: true,
      },
    },
  },
})
