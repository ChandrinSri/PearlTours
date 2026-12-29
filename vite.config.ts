import { defineConfig, type Plugin, type Connect } from 'vite'

const htmlEntries = ['index.html', 'experiences.html', 'about.html', 'contact.html', 'tours.html', 'tours/eco.html', 'tours/natures-treasures.html', 'tours/south-coast.html', 'tours/beach-2.html', 'tours/cultural.html', 'tours/kandy-highlands.html', 'tours/wellness-1.html', 'tours/adventure.html', 'tours/buddhism-1.html', 'tours/wedding-1.html', 'tours/agro-1.html', 'tours/art-1.html', 'tours/mice-1.html', 'tours/shopping-1.html', 'tours/festival-1.html', 'tours/festival-2.html']

// Mirror the production rewrite rules while developing and previewing locally.
// Map only actual HTML entry points: assets and unknown paths are not rewritten.
function cleanPageUrls(): Plugin {
  const cleanPaths = new Map(htmlEntries.map(file => [
    file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, ''),
    '/' + file,
  ]))
  const legacyPaths = new Map(Array.from(cleanPaths, ([clean, file]) => [file, clean]))

  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()
    const url = new URL(req.url, 'http://localhost')
    const clean = legacyPaths.get(url.pathname)
      ?? (url.pathname.endsWith('/') && url.pathname !== '/' && cleanPaths.has(url.pathname.slice(0, -1))
        ? url.pathname.slice(0, -1) : undefined)
    if (clean !== undefined) {
      res.statusCode = 302
      res.setHeader('Location', clean + url.search)
      res.end()
      return
    }
    const file = cleanPaths.get(url.pathname)
    if (file) req.url = file + url.search
    next()
  }

  return {
    name: 'pearl-clean-page-urls',
    configureServer(server) { server.middlewares.use(middleware) },
    configurePreviewServer(server) { server.middlewares.use(middleware) },
  }
}

// Apply the same browser icons to every HTML entry, including nested tours.
function pearlFavicons(): Plugin {
  return {
    name: 'pearl-favicons',
    transformIndexHtml: {
      order: 'pre',
      handler() {
        return [
          { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'icon', type: 'image/png', href: '/favicon.png', sizes: '224x224' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg', sizes: 'any' }, injectTo: 'head' },
          { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' }, injectTo: 'head' },
        ]
      },
    },
  }
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [cleanPageUrls(), pearlFavicons()],
  build: {
    rollupOptions: {
      input: htmlEntries,
    },
  },
})
