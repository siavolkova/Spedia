import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Relative base so the build works in any folder (GitHub Pages, the portfolio site)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
