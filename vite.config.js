import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      colors: {
        primary: "#143c8a",
        secondary: "#0f2e66",
      },
    },
  },
  plugins: [react(),tailwindcss()],
})
