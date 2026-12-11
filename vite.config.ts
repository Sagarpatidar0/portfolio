import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: '127.0.0.1' },
  build: {
    // three.js is one large chunk by nature; it is loaded lazily, after first paint.
    chunkSizeWarningLimit: 1000,
  },
})
