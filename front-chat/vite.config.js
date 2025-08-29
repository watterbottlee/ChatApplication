import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    host: true, // Allows binding to external IPs
    port: 5173, // Optional: Specify port if needed
    allowedHosts: ['096dfa3cb317.ngrok-free.app']
  },

})
