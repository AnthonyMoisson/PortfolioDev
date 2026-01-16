import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'
import { join } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-htaccess',
      closeBundle() {
        // Copier .htaccess dans dist après le build
        try {
          copyFileSync(
            join(__dirname, 'public/.htaccess'),
            join(__dirname, 'dist/.htaccess')
          )
        } catch (err) {
          console.warn('Could not copy .htaccess:', err)
        }
      },
    },
  ],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  publicDir: 'public',
})
