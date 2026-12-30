import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import devApi from './server/dev-api.js'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  // Alamat relatif, jadi hasil build bisa ditaruh di domain utama maupun subfolder
  base: './',
  appType: 'mpa',
  plugins: [react(), tailwindcss(), devApi()],
  build: {
    rollupOptions: {
      input: {
        main: path('./index.html'),
        admin: path('./admin/index.html'),
        demoLandingPage: path('./demo/landing-page/index.html'),
        demoCoffeeShop: path('./demo/coffee-shop/index.html'),
        demoGlobalDinamika: path('./demo/global-dinamika/index.html'),
        demoPabrikGula: path('./demo/pabrik-gula/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    // Akun lokal disimpan di .data, jangan sampai bisa dibuka dari browser
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.data/**'] },
    watch: { ignored: ['**/.data/**', '**/public/data/**'] },
  },
})
