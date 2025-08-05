import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Карта с панелью',
        short_name: 'Карта',
        start_url: '.',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#1976d2',
        description: 'Мини-PWA с картой и дропдаун панелью',
        icons: [
          {
            src: '/icons/react-icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/react-icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
});
