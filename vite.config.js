import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Proxy all /api requests to your backend
      '/api': {
        target: 'https://929jzzg8-8000.inc1.devtunnels.ms',
        changeOrigin: true,
        secure: false, // if backend uses self-signed cert
      },
    },
  },
})

