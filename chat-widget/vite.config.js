import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'nerd-chat-widget.js',
        assetFileNames: 'nerd-chat-widget.[ext]'
      }
    }
  },
  // For demo page development
  server: {
    port: 5173,
    host: true
  }
})
