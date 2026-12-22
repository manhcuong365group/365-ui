import { createServer } from "vite"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"
import assert from "node:assert/strict"

const origin = "https://fragmaui.io.vn"
const template = await readFile("dist/index.html", "utf8")
const urls = new Set()
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
async function page(path, title, description, body) {
  assert.match(path, /^\/(?:[a-z0-9-]+\/)*$/)
  const url = origin + path
  assert(!urls.has(url), url)
  urls.add(url)
  const head = template
    .replace(/<title>.*?<\/title>/, () => "<title>" + escape(title) + "</title>")
    .replace(
      /<meta\s+name="description"[^>]*>/,
      () => '<meta name="description" content="' + escape(description) + '">',
    )
    .replace(/<link rel="canonical"[^>]*>/, () => '<link rel="canonical" href="' + url + '">')
    .replace(
      /<meta\s+property="og:(title|description|url)"[^>]*>/g,
      (_, k) =>
        '<meta property="og:' + k + '" content="' + escape({ title, description, url }[k]) + '">',
    )
  const html = head.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    () => '<div id="root"><div class="app">' + body + "</div></div>",
  )
  assert(html.includes('<link rel="canonical" href="' + url + '"'), path)
  assert(html.includes('<meta name="description" content="' + escape(description) + '"'), path)
  assert(html.includes("<h1>"), path)
  assert(html.includes('<meta property="og:url" content="' + url + '"'), path)
  assert(
    html.includes('<meta property="og:description" content="' + escape(description) + '"'),
    path,
  )
  await mkdir("dist" + path, { recursive: true })
  await writeFile("dist" + path + "index.html", html)
}
// Render the same descriptions, information pages and navigation as the client.
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
})
try {
  const { pages, pagePath, piecePath, InfoPage, PiecePage, Footer } =
    await server.ssrLoadModule("/src/Site.tsx")
  const { pieces, parts, kinds } = await server.ssrLoadModule("/src/catalog.ts")
  const footer = render(h(Footer, { vi: false }))
  const groups = Object.keys(parts)
    .map(
      (id) =>
        "<section><h2>" +
        escape(parts[id].en) +
        "</h2><ul>" +
        pieces
          .filter((p) => p.part === id)
          .map((p) => '<li><a href="' + piecePath(p.slug) + '">' + escape(p.name) + "</a></li>")
          .join("") +
        "</ul></section>",
    )
    .join("")
  await page(
    "/",
    "Fragma UI — Interactive React Components & AI Prompts",
    "Explore Fragma UI (FragmaUI), a library of interactive React components. Try live demos for mobile and desktop, then copy TypeScript code or AI prompts.",
    '<main class="wrap readingPage"><h1>Fragma UI</h1><p>Explore ' +
      pieces.length +
      " React components. Enable JavaScript for interactive previews, source code and AI prompts.</p>" +
      groups +
      "</main>" +
      footer,
  )
  for (const [name, [title]] of Object.entries(pages)) {
    const content = render(h(InfoPage, { name, vi: false }))
    const intro = {
      about:
        "Meet Pham Hoang Bao Minh, creator of Fragma UI, and explore the interactive React component library.",
      guide: "Find a component, try different preview sizes and copy React code or an AI prompt.",
      privacy:
        "How Fragma UI uses browser storage, hosting, GitHub and external services when you browse and save components.",
      terms: "Terms for using Fragma UI code, interactive examples and third-party assets.",
      license: "Read the MIT license for original Fragma UI code and find third-party notices.",
      changelog:
        "See recent Fragma UI releases, including animated backgrounds, navigation, themes and filters.",
    }[name]
    await page(
      pagePath(name),
      name === "about" ? title : title + " | Fragma UI",
      intro || title,
      content + footer,
    )
  }
  for (const piece of pieces) {
    const title = piece.name + " — React " + kinds[piece.kind].en + " | Fragma UI"
    const description =
      piece.name + ". " + piece.behavior + " Preview and copy React code or an AI prompt."
    await page(
      piecePath(piece.slug),
      title,
      description,
      render(h(PiecePage, { piece, vi: false })) + footer,
    )
  }
  assert.equal(urls.size, pieces.length + Object.keys(pages).length + 1)
  const entries = [...urls].map((url) => "  <url><loc>" + url + "</loc></url>")
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join("\n") +
    "\n</urlset>\n"
  await writeFile("dist/sitemap.xml", xml)
  await writeFile("public/sitemap.xml", xml)
  console.log(urls.size + " canonical HTML pages and sitemap entries")
} finally {
  await server.close()
}
