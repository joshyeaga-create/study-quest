import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

interface EpisodeManifestEntry {
  slug: string
  title: string
  description: string
  themeColor?: string
}

interface EpisodeManifest {
  defaultSlug: string
  episodes: EpisodeManifestEntry[]
}

const isSingleFile = process.env.SINGLE_FILE === 'true'
const basePath = isSingleFile ? './' : (process.env.VITE_BASE_PATH || './')

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function emitStandaloneEpisodePages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'emit-standalone-episode-pages',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir)
      const rootIndexPath = path.join(distRoot, 'index.html')
      if (!fs.existsSync(rootIndexPath)) return

      // Ensure GitHub Pages serves all static files without Jekyll processing
      fs.writeFileSync(path.join(distRoot, '.nojekyll'), '', 'utf8')

      const manifestPath = path.resolve(process.cwd(), 'src/episodes/manifest.json')
      if (!fs.existsSync(manifestPath)) return

      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as EpisodeManifest
      const rootHtml = fs.readFileSync(rootIndexPath, 'utf8')

      for (const ep of manifest.episodes) {
        if (!ep.slug || !/^[a-z0-9-]+$/.test(ep.slug)) continue
        let epHtml = rootHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(ep.title)}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${escapeHtmlAttr(ep.description)}" />`,
          )

        if (ep.themeColor) {
          epHtml = epHtml.replace(
            /<meta\s+name="theme-color"[\s\S]*?\/>/,
            `<meta name="theme-color" content="${escapeHtmlAttr(ep.themeColor)}" />`,
          )
        }

        // Inject standalone episode slug so the page boots directly into this subject
        epHtml = epHtml.replace(
          '</head>',
          `    <meta name="study-quest-episode" content="${escapeHtmlAttr(ep.slug)}" />\n  </head>`,
        )

        // When built with relative './' base, fix asset paths for 1-level-deep subfolders
        if (basePath === './') {
          epHtml = epHtml
            .replaceAll('src="./assets/', 'src="../assets/')
            .replaceAll('href="./assets/', 'href="../assets/')
        }

        const epDir = path.join(distRoot, ep.slug)
        fs.mkdirSync(epDir, { recursive: true })
        fs.writeFileSync(path.join(epDir, 'index.html'), epHtml, 'utf8')
      }
    },
  }
}

export default defineConfig({
  base: basePath,
  plugins: isSingleFile
    ? [
        react(),
        {
          name: 'strip-heavy-katex-fonts-in-singlefile',
          enforce: 'pre',
          resolveId(id) {
            if (id === 'katex/dist/katex.min.css') {
              return '\0virtual-katex-lite.css'
            }
            return null
          },
          load(id) {
            if (id === '\0virtual-katex-lite.css') {
              return '.katex { font-family: Georgia, "Times New Roman", serif; font-size: 1.05em; }'
            }
            return null
          },
        },
        viteSingleFile(),
      ]
    : [react(), emitStandaloneEpisodePages()],
  build: {
    outDir: isSingleFile ? 'dist-single' : 'dist',
    assetsInlineLimit: isSingleFile ? 100_000_000 : 4096,
    cssCodeSplit: !isSingleFile,
  },
})
