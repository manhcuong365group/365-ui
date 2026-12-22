import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { join } from "node:path"
import { defineConfig } from "vite"
import { MAU, MAU_SAC, theoMau } from "../library/catalog.mjs"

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

const trang = (f) => fileURLToPath(new URL(f, import.meta.url))
export default defineConfig({
  plugins: [mau365],
  resolve: {
    alias: { "@365/ui": join(goc, "src/index.ts") },
    dedupe: ["react", "react-dom", "lucide-react"],
  },
  // Chỉ nghe trên máy này, không mở ra mạng.
  server: { host: "127.0.0.1", port: 3651, strictPort: true, fs: { allow: [goc] } },
  preview: { host: "127.0.0.1", port: 3651, strictPort: true },
  build: { rolldownOptions: { input: [trang("index.html"), trang("xem365.html")] } },
})
