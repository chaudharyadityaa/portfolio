import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D hero scene is lazy-loaded and only fetched on large screens.
    chunkSizeWarningLimit: 1200,
  },
})