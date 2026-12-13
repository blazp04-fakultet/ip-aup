import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { starkoVitePlugin } from '@starko-one/sdk/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    ...(process.env.STARKO_API_KEY ? [starkoVitePlugin({ apiKey: process.env.STARKO_API_KEY })] : []),
  ],
})
