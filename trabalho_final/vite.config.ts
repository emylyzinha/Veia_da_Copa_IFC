import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // encaminha as chamadas /api para o backend Express em desenvolvimento
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
})
