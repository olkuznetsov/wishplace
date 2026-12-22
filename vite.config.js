import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        // Pages answers /404.html with a redirect to a 404: in the offline list it would fail
        // the whole install, and visitors would never get another update
        globIgnores: ['**/node_modules/**/*', '404.html'],
      },
      includeAssets: ['favicon.png', 'apple-touch-icon.png', 'icon.svg'],
      manifest: {
        name: 'Wishplace',
        short_name: 'Wishplace',
        description: 'Your places wishlist — save, share & discover spots with friends',
        theme_color: '#090B14',
        background_color: '#090B14',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  server: {
    host: true, // exposes on local network so phones can connect
    port: parseInt(process.env.PORT || '5174'),
  },
})
