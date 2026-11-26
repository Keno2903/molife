import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const pages = ['index.html', 'impressum/index.html', 'datenschutz/index.html', '404.html']

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: pages.map((page) => fileURLToPath(new URL(page, import.meta.url))),
    },
  },
})
