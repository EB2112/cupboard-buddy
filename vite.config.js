import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {}
  },
  resolve: {
    alias: {
      util: 'util/'
    }
  },
  server:{
    port:3000,
    host:true,
    allowedHosts: ["all", "7d14-94-140-9-190.ngrok-free.app"],
    proxy: {
            '/api': 'http://localhost:3001'
        }
  }
})
