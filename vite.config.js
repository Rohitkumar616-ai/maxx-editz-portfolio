import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: [
        '**/projects/**',
        '**/public/videos/**',
        '**/public/refrences/**',
        '**/*.mp4',
        '**/*.mov',
        '**/*.webm',
      ],
    },
  },
})
