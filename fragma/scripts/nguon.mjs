// Đóng gói mẫu tham chiếu của các bộ mở (~/nguon-ui, mục lục nguon-ui/muc-luc.json) vào public/nguon/ cho trang xem.
// Không commit kết quả. Máy chưa có ~/nguon-ui thì trang vẫn mở, các bộ này chỉ có tên và link.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { homedir } from "node:os"
import { dirname, join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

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

// Biểu đồ và lịch của Flowbite: HTML và JS nằm trong trang tài liệu, thư viện ghi đúng địa chỉ trang gốc dùng.
const CDN = "https://cdn.jsdelivr.net/npm/"
const THU_VIEN = {
  charts: CDN + "apexcharts@3.46.0/dist/apexcharts.min.js",
  datatables: CDN + "simple-datatables@9.0.3",
  datepicker: CDN + "flowbite-datepicker@2.0.0/dist/js/datepicker-full.min.js",
}
const theJs = (url) => (url ? `<script src="${url}"></script>\n` : "")
function viDuFlowbite(s) {
  return [...s.matchAll(/\{\{< example([\s\S]*?)>\}\}\n([\s\S]*?)\{\{< \/example >\}\}/g)]
    .filter((m) => !m[2].includes("{{<"))
    .map((m) => {
      const js = m[1].match(/javascript=`([\s\S]*?)`/)?.[1]
      const loai = /script_module=true/.test(m[1]) ? ' type="module"' : ""
      return {
        id: m[1].match(/agentic="([^"]+)"/)?.[1],
        ten: deCuoi(s, m.index),
        ma: m[2].trim() + (js ? `\n<script${loai}>\n${js.trim()}\n</script>` : ""),
      }
    })
}
// Trả { ma: mã để chép, vi?: lý do chưa xem thử được }.
const LAY = {
  hyperui: (s) => ({
    ma: s
      .match(/<body[^>]*>([\s\S]*)<\/body>/)[1]
      .replace(/^ {4}/gm, "")
      .trim(),
  }),
  flowbite(s, file) {
    const loai = file.match(/(charts|datepicker|datatables|wysiwyg)/)?.[1]
    const dau = theJs(THU_VIEN[loai])
    if (file.endsWith(".html")) {
      if (loai !== "charts") return { ma: dau + s }
      const id = file.match(/agentic\/(.+)\.html/)[1]
      const v = viDuFlowbite(doc("flowbite/content/plugins/charts.md")).find((x) => x.id === id)
      return v ? { ma: dau + v.ma } : { ma: s, vi: "Trang gốc không kèm mã vẽ biểu đồ này." }
    }
    const ds = viDuFlowbite(s)
    if (!ds.length) return { ma: s, vi: "Trang tài liệu này không có ví dụ HTML." }
    return { ma: dau + ghep(ds.map((v) => [v.ten, v.ma])) }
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
  tailwindcss: (ma) => ({
    ma,
    vi: "Tailwind CSS là công cụ và bảng class, repo không có mẫu giao diện để xem.",
  }),
}

const goi = {}
for (const e of muc) {
  if (e.nguon === "fragma-ui") continue
  const s = doc(e.nguon + "/" + e.file)
  ;(goi[e.nguon] ??= {})[e.file] = LAY[e.nguon]?.(s, e.file) ?? { ma: s }
}

// Bộ React và Tabler: dựng riêng, trang chỉ tải khi mở mẫu.
const CHUA_CAI = "Máy này chưa cài thư viện của bộ này (npm ci trong fragma) nên chưa xem thử được."
const cua = (bo) => muc.filter((m) => m.nguon === bo).map((m) => m.file)
const gan = (bo, kq, kieu) => {
  for (const [file, m] of Object.entries(goi[bo])) {
    const x = kq?.[file]
    if (!x || x.vi) m.vi = x?.vi ?? CHUA_CAI
    else {
      Object.assign(m, kieu === "js" ? { js: 1 } : { trang: x.trang })
      if (x.qua) m.qua = x.qua
      if (x.boQua?.length) m.bo = x.boQua.length
    }
  }
}
const coCai = existsSync(new URL("../node_modules/radix-ui", import.meta.url))
const [react, tabler] = coCai
  ? await Promise.all([
      import("./nguon-react.mjs").then((m) => m.dungReact(muc)),
      import("./nguon-tabler.mjs").then((m) => m.dungTabler(cua("tabler"))),
      import("./nguon-react.mjs").then((m) => m.dungThuVien()),
    ])
  : []
for (const bo of ["shadcn-ui", "radix", "headlessui", "react-spectrum"])
  gan(bo, react?.kho[bo], "js")
gan("tabler", tabler)
if (!coCai)
  for (const m of Object.values({ ...goi.flowbite, ...goi.hyperui }))
    if (/<script src="https/.test(m.ma)) m.vi = CHUA_CAI

// CSS: HyperUI và Bootstrap có sẵn bản dựng trong repo; Flowbite và daisyUI dựng bằng Tailwind trên máy.
const boMang = (s) => s.replace(/@import\s*(url\()?["']?https?:[^;]*;/g, "")
const ghi = (f, s) => writeFileSync(new URL(f, ra), s)
ghi("hyperui.css", boMang(doc("hyperui/public/component.css")))
ghi("bootstrap.css", doc("bootstrap/dist/css/bootstrap.min.css").replace(/\/\*# source.*/, ""))
ghi("bootstrap.js", doc("bootstrap/dist/js/bootstrap.bundle.min.js").replace(/\/\/# source.*/, ""))

const tw = [
  process.env.TAILWIND_GOI,
  fileURLToPath(new URL("../node_modules/tailwindcss", import.meta.url)),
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
  // Lịch của Flowbite giữ class trong thư viện JS.
  const lich = new URL(
    "../node_modules/flowbite-datepicker/dist/js/datepicker-full.js",
    import.meta.url,
  )
  if (bo === "flowbite" && existsSync(lich))
    for (const c of readFileSync(lich, "utf8").split(/[\s"'`<>=]+/)) tu.add(c)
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
