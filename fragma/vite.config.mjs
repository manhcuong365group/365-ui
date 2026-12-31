import { existsSync, readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"
import { defineConfig } from "vite"
import { MAU, MAU_SAC, theoMau } from "../library/catalog.mjs"
import { ANH } from "../nguon-ui/y-tuong.mjs"
import { KHO_MAU } from "../nguon-ui/mau-that.mjs"

const goc = fileURLToPath(new URL("..", import.meta.url))
const css = (file) =>
  readFileSync(join(goc, file), "utf8")
    .replace(/@import "\.\/([^"]+)";/g, (_, f) => css(f))
    .replace(/@source [^;]+;/g, "")
    .replace(/@theme\b/g, ":root")

// Mẫu 365 lấy thẳng từ library/catalog.mjs: xem thử chạy đúng đoạn mã sẽ được chép.
// Mẫu có hotline hoặc Zalo thì mỗi thương hiệu một bản.
const coHotline = (m) => /__(HOTLINE|ZALO)__/.test(m.code)
const DAU = "/@mau365/"
const mau365 = {
  name: "mau-365",
  resolveId(id) {
    if (id === "virtual:ma-365" || id === "virtual:css-365") return "\0" + id
    if (id.startsWith(DAU)) return id
  },
  load(id) {
    if (id === "\0virtual:css-365") {
      for (const f of readdirSync(goc)) if (f.endsWith(".css")) this.addWatchFile(join(goc, f))
      const files = readdirSync(goc).filter((f) => f.endsWith(".css"))
      const tap = Object.fromEntries(files.map((f) => [f, css(f)]))
      tap["tailwind-mini.css"] = css("library/tailwind-mini.css")
      return "export default " + JSON.stringify(tap)
    }
    if (id === "\0virtual:ma-365") {
      const khoa = MAU.flatMap((m) =>
        coHotline(m)
          ? MAU_SAC.filter((c) => c.phamVi === m.phamVi).map((c) => m.id + "/" + c.id)
          : [m.id],
      )
      return (
        "export default {" +
        khoa
          .map(
            (k) => JSON.stringify(k) + ": () => import(" + JSON.stringify(DAU + k + ".tsx") + ")",
          )
          .join(",\n") +
        "}"
      )
    }
    if (id.startsWith(DAU)) {
      const [idMau, idMauSac] = id.slice(DAU.length, -4).split("/")
      const m = MAU.find((x) => x.id === idMau)
      return theoMau(m.code, MAU_SAC.find((c) => c.id === idMauSac) ?? MAU_SAC[0])
    }
  },
}

// Tên, giấy phép, commit và số mẫu của các bộ mở, lấy từ nguon-ui/ (dùng chung với lệnh tim-mau).
const BO = {
  flowbite: "Flowbite",
  hyperui: "HyperUI",
  daisyui: "daisyUI",
  "shadcn-ui": "shadcn/ui",
  tabler: "Tabler",
  bootstrap: "Bootstrap",
  radix: "Radix",
  headlessui: "Headless UI",
  "react-spectrum": "React Spectrum",
  tailwindcss: "Tailwind CSS",
}
const nguonMo = {
  name: "nguon-mo",
  resolveId: (id) => (id === "virtual:nguon" ? "\0" + id : undefined),
  load(id) {
    if (id !== "\0virtual:nguon") return
    const doc = (f) => JSON.parse(readFileSync(join(goc, "nguon-ui", f), "utf8"))
    const nguon = doc("nguon.json")
    const muc = doc("muc-luc.json")
    const bo = Object.entries(BO).map(([id, ten]) => {
      const { repo, commit, giayPhep, banQuyen } = nguon.find((n) => n.ten === id)
      const so = muc.filter((m) => m.nguon === id).length
      return { id, ten, so, repo, commit, giayPhep, banQuyen }
    })
    return "export const BO = " + JSON.stringify(bo)
  },
}

// Khung xem thử là nguồn kín (origin null), nên tệp mẫu phải cho phép đọc chéo. Chỉ mở thư mục /nguon/.
const choDoc = (s) => {
  s.middlewares.use((req, res, next) => {
    if (req.url.startsWith("/nguon/")) res.setHeader("Access-Control-Allow-Origin", "*")
    next()
  })
}
const docCheo = { name: "doc-cheo", configureServer: choDoc, configurePreviewServer: choDoc }

// Ảnh chụp của mục Ý tưởng nằm ngoài git và không vào bản dựng. Máy không có thư mục này thì trang chỉ hiện link.
const choAnh = (s) => {
  s.middlewares.use("/anh-y-tuong/", (req, res) => {
    const ten = req.url.match(/^\/([\w-]+\.webp)$/)?.[1]
    const f = ten && join(ANH, ten)
    if (!f || !existsSync(f)) {
      res.statusCode = 404
      return res.end()
    }
    res.setHeader("Content-Type", "image/webp")
    res.end(readFileSync(f))
  })
  // Sổ duyệt và ảnh màn thật: dữ liệu nội bộ, chỉ đọc trên máy này.
  s.middlewares.use("/kho-mau-ui/", (req, res) => {
    const ten = req.url.match(/^\/(so-duyet\.json|anh\/(?:that|365)\/[\w-]+\.webp)$/)?.[1]
    const f = ten && join(KHO_MAU, ten)
    if (!f || !existsSync(f)) {
      res.statusCode = 404
      return res.end()
    }
    res.setHeader("Content-Type", f.endsWith("json") ? "application/json" : "image/webp")
    res.end(readFileSync(f))
  })
}
const anhYTuong = { name: "anh-y-tuong", configureServer: choAnh, configurePreviewServer: choAnh }

const CONG = Number(process.env.CONG) || 3651
const trang = (f) => fileURLToPath(new URL(f, import.meta.url))
export default defineConfig({
  plugins: [mau365, nguonMo, docCheo, anhYTuong],
  resolve: {
    alias: { "@365/ui": join(goc, "src/index.ts") },
    dedupe: ["react", "react-dom", "lucide-react"],
  },
  // Chỉ nghe trên máy này, không mở ra mạng.
  server: { host: "127.0.0.1", port: CONG, strictPort: true, fs: { allow: [goc] } },
  preview: { host: "127.0.0.1", port: CONG, strictPort: true },
  // CONG, RA: xem hoặc thử bản riêng khi cổng 3651 đang có người dùng.
  build: {
    outDir: process.env.RA || "dist",
    emptyOutDir: true,
    rolldownOptions: { input: [trang("index.html"), trang("xem365.html")] },
  },
})
