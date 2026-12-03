import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/data/portfolio.js'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html) {
        const meta = {
          TITLE: profile.name + ' | Portfolio',
          DESCRIPTION: profile.seo,
          AUTHOR: profile.name,
          IMAGE: new URL(profile.portraits[1], profile.siteUrl).href,
          URL: profile.siteUrl,
        }
        return html.replace(/__META_(\w+)__/g, (_, key) =>
          meta[key].replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;'))
      },
    },
  ],
})
