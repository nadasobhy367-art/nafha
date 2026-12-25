import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps asset paths relative so the build works on a GitHub Pages
// project site (user.github.io/repo/) and on any static host at the root.
export default defineConfig({
  base: './',
  plugins: [react()],
})
