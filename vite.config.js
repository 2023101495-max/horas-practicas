import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Permite instalar la app. Solo se guardan sus archivos, no tus datos.
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Practihoras',
        short_name: 'Practihoras',
        description: 'Registra tus horas de prácticas',
        lang: 'es',
        start_url: '/',
        display: 'standalone',
        background_color: '#f5f2fe',
        theme_color: '#f5f2fe',
        icons: [
          { src: 'icono-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icono-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icono-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
    }),
  ],
  build: {
    rolldownOptions: {
      // Separa la librería de Supabase para que ningún archivo sea demasiado grande
      output: { codeSplitting: { groups: [{ name: 'supabase', test: /node_modules[\\/]@supabase/ }] } },
    },
  },
})
