import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    https: false,
    allowedHosts: ['.ngrok-free.dev', 'localhost', '127.0.0.1', 'willow-tuskless-crustily.ngrok-free.dev'],
    proxy: {
      '/api': {
        // Use VITE_API_URL when running dev if provided, otherwise fallback to localhost
        target: process.env.VITE_API_URL || 'http://localhost:5001',
        changeOrigin: true
      }
    }
  }
})

