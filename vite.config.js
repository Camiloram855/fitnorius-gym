import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  define: {
    'import.meta.env.USE_IMAGE_CDN': JSON.stringify(process.env.VERCEL === '1'),
  },
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  resolve: {
    alias: {
      '@': '/src',
    }
  }
})
