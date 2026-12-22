// Đóng gói mẫu tham chiếu của các bộ mở (~/nguon-ui, mục lục nguon-ui/muc-luc.json) vào public/nguon/ cho trang xem.
// Không commit kết quả. Máy chưa có ~/nguon-ui thì trang vẫn mở, các bộ này chỉ có tên và link.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { homedir } from "node:os"
import { dirname, join } from "node:path"
import { pathToFileURL } from "node:url"

const goc = join(homedir(), "nguon-ui")
const ra = new URL("../public/nguon/", import.meta.url)
const json = (f) =>
  JSON.parse(readFileSync(new URL("../../nguon-ui/" + f, import.meta.url), "utf8"))
const doc = (f) => readFileSync(join(goc, f), "utf8").replaceAll("\r\n", "\n")
const muc = json("muc-luc.json")

rmSync(ra, { recursive: true, force: true })
mkdirSync(ra, { recursive: true })
if (!existsSync(goc)) {
  console.log(
    "Chưa có ~/nguon-ui: bỏ qua phần xem thử của các bộ tham chiếu (node ../nguon-ui/tai.mjs)",
  )
  process.exit()
}

// Nhiều ví dụ trong một trang tài liệu: ghép lại, tên ví dụ nằm trong chú thích.
const ghep = (ds) =>
  ds.map(([ten, ma]) => `<!-- § ${ten.replaceAll("--", "-")} -->\n${ma.trim()}`).join("\n\n")
const deCuoi = (chu, tu) =>
  [...chu.slice(0, tu).matchAll(/^#{2,4} (.+)$/gm)].at(-1)?.[1].replace(/[~`]/g, "").trim() ??
  "Ví dụ"

const MAU_BS = ["Primary", "Secondary", "Success", "Danger", "Warning", "Info", "Light", "Dark"]
const thuocTinh = (s, k) => s.match(new RegExp(`${k}="([^"]*)"`))?.[1]
// Ô giữ chỗ và đường dẫn trong mẫu của Bootstrap là mã Astro, đổi sang HTML thường.
const htmlBs = (s) =>
  s
    .replace(/<Placeholder\b([^>]*?)\/?>/g, (_, t) => {
      const chu = /text=\{false\}/.test(t)
        ? ""
        : (thuocTinh(t, "text") ?? `${thuocTinh(t, "width")}x${thuocTinh(t, "height")}`)
      return `<svg class="${thuocTinh(t, "class") ?? ""}" width="${thuocTinh(t, "width") ?? "100%"}" height="${thuocTinh(t, "height") ?? "180"}" role="img" aria-label="${chu || "Ảnh giữ chỗ"}" preserveAspectRatio="xMidYMid slice"><rect width="100%" height="100%" fill="${thuocTinh(t, "background") ?? "#868e96"}"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="${thuocTinh(t, "color") ?? "#dee2e6"}">${chu}</text></svg>`
    })
    .replace(/\{getVersionedDocsPath\([^)]*\)\}/g, '"#"')
    .replace(/\$?\{getVersionedDocsPath\([^)]*\)\}/g, "#")
    .replace(/\{new Date\(\)\.getFullYear\(\)\}/g, "2026")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
/** Đọc `code={…}` từ vị trí sau dấu {: gộp các chuỗi mẫu, không chạy mã. */
function docCode(s, i) {
  let ma = "",
    sau = 1,
    truoc = i
  for (; i < s.length && sau; i++) {
    if (s[i] === "`") {
      let j = i + 1
      while (s[j] !== "`" || s[j - 1] === "\\") j++
      let chu = s.slice(i + 1, j).replaceAll("\\`", "`")
      if (/getData\('theme-colors'\)\.map\([^`]*$/.test(s.slice(truoc, i)))
        chu = MAU_BS.map((m) =>
          chu
            .replaceAll("${themeColor.name}", m.toLowerCase())
            .replaceAll("${themeColor.title}", m),
        ).join("\n")
      ma += htmlBs(chu) + "\n"
      i = truoc = j
    } else if (s[i] === "{") sau++
    else if (s[i] === "}") sau--
  }
  return { ma: ma.includes("${") ? "" : ma, het: i }
}
function docsBs(s) {
  const ds = []
  for (const m of s.matchAll(/<Example\b[^`]*?code=\{/g)) {
    const { ma } = docCode(s, m.index + m[0].length)
    if (ma.trim()) ds.push([deCuoi(s, m.index), ma])
  }
  return ds.length ? ghep(ds) : undefined
}
function viDuBs(s, file) {
  const [, dau, than] = s.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  let ma = "",
    cuoi = 0
  for (const m of than.matchAll(/<Example\b[^`]*?code=\{/g)) {
    if (m.index < cuoi) continue
    const c = docCode(than, m.index + m[0].length)
    ma += than.slice(cuoi, m.index) + `<div class="bd-example m-0 border-0">${c.ma}</div>`
    cuoi = than.indexOf("/>", c.het) + 2
  }
  ma = htmlBs(ma + than.slice(cuoi)).replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/g, "")
  if (/\{[a-z[(`]/i.test(ma.replace(/<(style|script)[\s\S]*?<\/\1>/g, ""))) return
  const css = [...(dau.match(/extra_css = \[([^\]]*)\]/)?.[1] ?? "").matchAll(/'([^']+)'/g)]
    .map((m) => join(dirname(file), m[1]))
    .filter((f) => existsSync(join(goc, f)))
    .map(doc)
  const lop = dau.match(/body_class = '([^']*)'/)?.[1]
  return (
    (css.length ? `<style>\n${css.join("\n")}</style>\n` : "") +
    (lop ? `<div class="${lop}">\n${ma.trim()}\n</div>` : ma.trim())
  )
}

const CAN_BIEU_DO = "Mẫu này cần thư viện biểu đồ tải từ ngoài nên chưa xem thử được."
const REACT = "Mẫu React của bộ này cần thư viện riêng, trang chưa cài, nên chưa xem thử được."
// Trả { ma: mã để chép, vi?: lý do chưa xem thử được }.
const LAY = {
  hyperui(s) {
    const ma = s
      .match(/<body[^>]*>([\s\S]*)<\/body>/)[1]
      .replace(/^ {4}/gm, "")
      .trim()
    return /<script[^>]+src="https?:/.test(ma) ? { ma, vi: CAN_BIEU_DO } : { ma }
  },
  flowbite(s, file) {
    if (/datepicker\/inline/.test(file))
      return { ma: s, vi: "Mẫu này cần thư viện lịch của Flowbite nên chưa xem thử được." }
    if (file.endsWith(".html")) return /chart/.test(file) ? { ma: s, vi: CAN_BIEU_DO } : { ma: s }
    const ds = [...s.matchAll(/\{\{< example[^>]*>\}\}\n([\s\S]*?)\{\{< \/example >\}\}/g)].filter(
      (m) => !m[1].includes("{{<"),
    )
    if (!ds.length || /plugins\/(charts|datatables|wysiwyg)/.test(file))
      return { ma: s, vi: "Trang tài liệu này cần thư viện ngoài nên chỉ xem được mã." }
    return { ma: ghep(ds.map((m) => [deCuoi(s, m.index), m[1]])) }
  },
  daisyui(s) {
    const ds = [...s.matchAll(/```html\n([\s\S]*?)```/g)].map((m) => [
      deCuoi(s, m.index),
      m[1].replaceAll("$$", ""),
    ])
    return ds.length ? { ma: ghep(ds) } : { ma: s, vi: "Trang này không có ví dụ HTML." }
  },
  bootstrap(s, file) {
    const ma = file.endsWith(".astro") ? viDuBs(s, file) : docsBs(s)
    return ma ? { ma } : { ma: s, vi: "Ví dụ này sinh từ mã Astro nên chỉ xem được mã." }
  },
  tabler: (ma) => ({
    ma,
    vi: "Repo của Tabler chỉ có SCSS, máy chưa có công cụ dựng, nên chưa xem thử được.",
  }),
  tailwindcss: (ma) => ({
    ma,
    vi: "Tailwind CSS là công cụ và bảng class, repo không có mẫu giao diện để xem.",
  }),
}

const goi = {}
for (const e of muc) {
  if (e.nguon === "fragma-ui") continue
  const s = doc(e.nguon + "/" + e.file)
  ;(goi[e.nguon] ??= {})[e.file] = LAY[e.nguon]?.(s, e.file) ?? { ma: s, vi: REACT }
}

// CSS: HyperUI và Bootstrap có sẵn bản dựng trong repo; Flowbite và daisyUI dựng bằng Tailwind trên máy.
const boMang = (s) => s.replace(/@import\s*(url\()?["']?https?:[^;]*;/g, "")
const ghi = (f, s) => writeFileSync(new URL(f, ra), s)
ghi("hyperui.css", boMang(doc("hyperui/public/component.css")))
ghi("bootstrap.css", doc("bootstrap/dist/css/bootstrap.min.css").replace(/\/\*# source.*/, ""))
ghi("bootstrap.js", doc("bootstrap/dist/js/bootstrap.bundle.min.js").replace(/\/\/# source.*/, ""))

const tw = [
  process.env.TAILWIND_GOI,
  join(process.env.APPDATA ?? "", "npm/node_modules/tailwindcss"),
].find((d) => d && existsSync(join(d, "dist/lib.mjs")))
const can = createRequire(import.meta.url)
async function dungCss(bo, css, plugin) {
  const { compile } = await import(pathToFileURL(join(tw, "dist/lib.mjs")))
  const { build } = await compile(css, {
    base: goc,
    loadStylesheet: async (id) => {
      const path = id === "tailwindcss" ? join(tw, "index.css") : join(goc, id)
      return { path, base: dirname(path), content: boMang(readFileSync(path, "utf8")) }
    },
    loadModule: async (id) => ({ path: id, base: goc, module: plugin }),
  })
  const tu = new Set(Object.values(goi[bo]).flatMap((m) => (m.vi ? [] : m.ma.split(/[\s"'`<>=]+/))))
  ghi(bo + ".css", build([...tu]))
}
if (tw) {
  // plugin.js của Flowbite là CommonJS, cần thêm một hàm nhỏ đổi SVG thành data URI.
  const mod = { exports: {} }
  const nap = (id) =>
    id === "mini-svg-data-uri"
      ? (svg) => "data:image/svg+xml," + encodeURIComponent(svg)
      : can(join(tw, "dist", id.split("/")[1].replace("defaultTheme", "default-theme") + ".js"))
  new Function("module", "exports", "require", doc("flowbite/plugin.js"))(mod, mod.exports, nap)
  await Promise.all([
    dungCss(
      "flowbite",
      '@import "tailwindcss"; @import "flowbite/src/themes/themes.css"; @plugin "flowbite"; @custom-variant dark (&:where(.dark, .dark *));',
      mod.exports.default ?? mod.exports,
    ),
    import(pathToFileURL(join(goc, "daisyui/packages/bundle/daisyui.mjs"))).then((m) =>
      dungCss("daisyui", '@import "tailwindcss"; @plugin "daisyui";', m.default),
    ),
  ])
} else
  for (const bo of ["flowbite", "daisyui"])
    for (const m of Object.values(goi[bo]))
      m.vi ??= "Máy này chưa có Tailwind để dựng CSS nên chưa xem thử được."

for (const [bo, mau] of Object.entries(goi)) {
  ghi(bo + ".json", JSON.stringify(mau))
  const ds = Object.values(mau)
  console.log(
    `${bo.padEnd(15)} ${String(ds.length).padStart(4)} mẫu, xem thử ${ds.filter((m) => !m.vi).length}`,
  )
}
