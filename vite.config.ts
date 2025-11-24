import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    modulePreload: {
      polyfill: true,
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src/'),
      'buffer': 'buffer',
      'process': 'process/browser',
      'events': 'events',
      'stream': 'stream-browserify',
      'crypto': 'crypto-browserify',
    }
  },
  optimizeDeps: {
    include: [
      'buffer',
      'process',
      'events',
      'stream-browserify',
      'crypto-browserify',
    ],
  },
})
