// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // ÖNEMLİ: repo adın (sonunda / olsun)
  base: '/ucl-draw/',
  // Pages için en kolayı: çıktıyı docs klasörüne al
  build: { outDir: 'docs' },
})
