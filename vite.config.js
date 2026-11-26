import { defineConfig } from 'vite'
import cafe from './src/cafes/active.js'
function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}
export default defineConfig({
  plugins: [
    {
      name: 'cafe-metadata',
      transformIndexHtml(html) {
        return html
          .replaceAll('__CAFE_LANG__', escapeHtml(cafe.lang))
          .replace('<!-- cafe-title -->', escapeHtml(cafe.meta.title))
          .replace('__CAFE_DESCRIPTION__', escapeHtml(cafe.meta.description))
          .replace('__CAFE_ICON__', escapeHtml(cafe.images.logo))
          .replace('__CAFE_COLOR__', escapeHtml(cafe.themeColor))
      },
    },
  ],
})
