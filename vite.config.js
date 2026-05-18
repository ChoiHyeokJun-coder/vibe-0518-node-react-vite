import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/vibe-0518-node-react-vite/',
  server: {
    port: 5173
  }
})
