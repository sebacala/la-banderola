import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages el sitio vive en /la-banderola/; en local y en Figma Make, en /.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/la-banderola/' : '/',
  plugins: [react()],
})
