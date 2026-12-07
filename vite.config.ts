import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getViteCacheDir, gpGuideBackendPlugin } from './server/vitePlugin.mjs'

export default defineConfig({
  cacheDir: getViteCacheDir(),
  plugins: [react(), tailwindcss(), gpGuideBackendPlugin()],
  resolve: {
    alias: {
      '@': decodeURIComponent(new URL('./src', import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about/index.html',
        contact: 'contact/index.html',
        careers: 'careers/index.html',
        services: 'services/index.html',
        whyUs: 'why-us/index.html',
      },
    },
  },
})
