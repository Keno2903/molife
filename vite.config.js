import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { htmlFile, routes } from './src/routes.js'
import { headTags } from './src/seo.js'

const root = import.meta.dirname
const routesByFile = new Map(routes.map((route) => [resolve(root, htmlFile(route)), route]))

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'molife-page-metadata',
      transformIndexHtml(_html, { filename }) {
        const route = routesByFile.get(filename)
        return route ? headTags(route) : []
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: [...routesByFile.keys()],
    },
  },
})
