// Dựng bản xem thử cho bốn bộ React (shadcn/ui, Radix, Headless UI, React Spectrum) vào public/nguon/r.
// Mỗi mẫu là một tệp riêng, trang chỉ tải khi mở mẫu đó.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { homedir } from "node:os"
import { basename, dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import tailwind from "@tailwindcss/vite"
import { build } from "vite"

const sach = (p) => p.replaceAll("\\", "/")
const fragma = sach(fileURLToPath(new URL("..", import.meta.url)))
const goc = sach(join(homedir(), "nguon-ui"))
const tam = fragma + "node_modules/.nguon/"
const V4 = goc + "/shadcn-ui/apps/v4/"
const RS = goc + "/react-spectrum/"
const TRANG_RS = RS + "packages/dev/s2-docs/pages/react-aria/"
const THAY = fragma + "scripts/nguon/thay.tsx"
const doc = (f) => readFileSync(f, "utf8").replaceAll("\r\n", "\n")
const tep = (d) => (existsSync(d) ? readdirSync(d) : [])
const coGoi = (() => {
  const { resolve } = createRequire(fragma + "package.json")
  const nho = new Map()
  return (id) => {
    if (!nho.has(id)) {
      const ten = id.split("/").slice(0, id[0] === "@" ? 2 : 1)
      let co = existsSync(fragma + "node_modules/" + ten.join("/"))
      if (co && id !== ten.join("/"))
        try {
          resolve(id)
        } catch (e) {
          co = e.code !== "MODULE_NOT_FOUND" && e.code !== "ERR_PACKAGE_PATH_NOT_EXPORTED"
        }
      nho.set(id, co)
    }
    return nho.get(id)
  }
})()

const DUOI = ["", ".tsx", ".ts", ".jsx", ".js", "/index.tsx", "/index.ts"]
const timTep = (p) => DUOI.map((d) => p + d).find((f) => /\.\w+$/.test(f) && existsSync(f))

/** Đường dẫn riêng của từng repo, đổi sang tệp thật trong ~/nguon-ui. */
function doiDuong(id, tu) {
  const ny = tu.endsWith("?ny")
  if (id.startsWith("@/app/(create)/components/icon-placeholder")) return tam + "icon.tsx"
  const kieu = id.match(/^@\/(?:styles\/[\w-]+\/ui(?:-rtl)?|components\/ui)\/(.+)$/)
  if (kieu)
    return ny && timTep(V4 + "registry/new-york-v4/ui/" + kieu[1])
      ? timTep(V4 + "registry/new-york-v4/ui/" + kieu[1])
      : timTep(V4 + "registry/bases/radix/ui/" + kieu[1])
  if (id.startsWith("@/"))
    return timTep(V4 + id.slice(2).replace("registry/bases/base/", "registry/bases/radix/"))
  if (id.startsWith("vanilla-starter/")) return timTep(RS + "starters/docs/src/" + id.slice(16))
  if (id.startsWith("tailwind-starter/"))
    return timTep(RS + "starters/tailwind/src/" + id.slice(17))
  if (id.startsWith("@repo/test-data/"))
    return timTep(goc + "/radix/internal/test-data/" + id.slice(16))
  if (/^(next\/(link|image|font\/google)|storybook\/|@storybook\/)/.test(id)) return THAY
  if (id === "lucide-react" && tu.includes("/react-spectrum/")) return tam + "lucide.ts"
}

const laNguon = (p) => p.startsWith(goc) || p.startsWith(tam + "rs/")
const noi = {
  name: "nguon-react",
  enforce: "pre",
  async resolveId(id, tu) {
    if (!tu || id.startsWith("\0")) return
    const cho = sach(tu)
    if (!laNguon(cho)) return
    const f = doiDuong(id, cho)
    if (f) return f
    if (id[0] === ".") {
      // Ví dụ tách từ trang tài liệu của React Aria nằm ở thư mục tạm, đường dẫn tương đối tính từ trang gốc.
      if (cho.startsWith(tam + "rs/")) return timTep(TRANG_RS + id)
      return
    }
    if (id[0] === "/" || /^\w:/.test(id)) return
    return this.resolve(id, fragma + "index.html", { skipSelf: true })
  },
}

/** Ví dụ `tsx render` trong trang tài liệu React Aria: mỗi khối thành một tệp. */
function khoiRs(file) {
  const s = doc(RS + file)
  const ds = [],
    boQua = []
  for (const m of s.matchAll(/^```tsx render(.*)\n([\s\S]*?)^```/gm)) {
    const ten =
      [...s.slice(0, m.index).matchAll(/^#{2,4} (.+)$/gm)].at(-1)?.[1].replace(/[`~]/g, "") ??
      "Ví dụ"
    let ma = m[2].replaceAll("COMPONENT", "ListBox")
    const thieu = [...ma.matchAll(/^import [^;]*?from ['"]([^'"]+)['"]|^import ['"]([^'"]+)['"]/gm)]
      .map((x) => x[1] ?? x[2])
      .filter((i) =>
        i[0] === "." ? !timTep(TRANG_RS + i) : !doiDuong(i, tam + "rs/x") && !coGoi(i),
      )
    if (thieu.length) {
      boQua.push(ten + ": " + thieu.join(", "))
      continue
    }
    const jsx = ma.search(/^<(?![\s\S]*^(?:export )?(?:function|let|const) )/m)
    if (jsx >= 0)
      ma =
        ma.slice(0, jsx) +
        "export default () => (<>" +
        ma.slice(jsx).trim().replace(/;$/, "") +
        "</>)\n"
    else if (!/^export default/m.test(ma)) {
      const ham = [...ma.matchAll(/^(?:export )?function ([A-Z]\w*)/gm)]
      const chon = ham.find((h) => h[1] === "Example") ?? ham.at(-1)
      if (!chon) {
        boQua.push(ten + ": không có thành phần để vẽ")
        continue
      }
      ma += `\nexport default ${chon[1]}\n`
    }
    const dau = m[1].match(/initialProps=\{(\{.*?\})\}(?= \w+=| wide|$)/)?.[1]
    if (dau) ma += `export const props = ${dau}\n`
    ds.push([ten, ma, ma.includes("tailwind-starter/")])
  }
  return { ds, boQua }
}

/**
 * Lập danh sách ví dụ cho từng mẫu.
 * Trả { bo: { file: { ds: [[tên, đường dẫn, css[]]], qua?: ví dụ mượn, vi?: lý do } } }
 */
export function lapDanhSach(muc) {
  const kho = {}
  const them = (bo, file, x) => ((kho[bo] ??= {})[file] = x)
  const cua = (bo) => muc.filter((m) => m.nguon === bo).map((m) => m.file)

  // shadcn/ui
  const viDu = "examples/radix/"
  const cssShad = (ma) => [ma.includes("/radix-rhea/") ? "shadcn-rhea.css" : "shadcn.css"]
  const mauShad = (ten, duoi = "") => {
    const f = V4 + viDu + ten + ".tsx"
    return existsSync(f) ? [[ten, f + duoi, cssShad(doc(f))]] : []
  }
  const trongTrang = (ten) => {
    const f = V4 + "content/docs/components/radix/" + ten + ".mdx"
    if (!existsSync(f)) return []
    const so = [...doc(f).matchAll(/<ComponentPreview\b[^>]*?name="([^"]+)"/g)].map((m) => m[1])
    return [...new Set(so)]
  }
  for (const file of cua("shadcn-ui")) {
    const duong = file.replace("apps/v4/", "")
    const ten = basename(file).replace(/\.\w+$/, "")
    if (duong.startsWith(viDu)) them("shadcn-ui", file, { ds: mauShad(ten) })
    else if (file.endsWith(".mdx")) {
      const ds = trongTrang(ten).flatMap((t) => mauShad(t))
      them(
        "shadcn-ui",
        file,
        ds.length ? { ds } : { vi: "Trang tài liệu này không kèm ví dụ nào để vẽ." },
      )
    } else if (duong.includes("/ui/")) {
      // Mã thành phần: vẽ bằng chính tệp này, qua ví dụ của trang tài liệu cùng tên.
      let ds = trongTrang(ten)
        .slice(0, 3)
        .flatMap((t) => mauShad(t, "?ny"))
      if (!ds.length)
        ds = tep(V4 + viDu)
          .filter((f) => doc(V4 + viDu + f).includes(`/ui/${ten}"`))
          .slice(0, 2)
          .flatMap((f) => mauShad(f.slice(0, -4), "?ny"))
      if (!ds.length) {
        const bd = cua("shadcn-ui").find(
          (f) => /charts|blocks/.test(f) && doc(goc + "/shadcn-ui/" + f).includes(`/ui/${ten}"`),
        )
        if (bd)
          ds = [
            [basename(dirname(bd)) + "/" + basename(bd), goc + "/shadcn-ui/" + bd, ["shadcn.css"]],
          ]
      }
      them(
        "shadcn-ui",
        file,
        ds.length
          ? { ds, qua: ds.map((d) => d[0]).join(", ") }
          : { vi: "Bộ gốc không có ví dụ nào dùng thành phần này." },
      )
    } else them("shadcn-ui", file, { ds: [[ten, goc + "/shadcn-ui/" + file, ["shadcn.css"]]] })
  }

  // Radix: story là mẫu; mã gói xem qua story cùng tên.
  for (const file of cua("radix")) {
    const ten = basename(file).replace(/(\.stories)?\.tsx$/, "")
    const st = goc + "/radix/apps/storybook/stories/" + ten + ".stories.tsx"
    if (!existsSync(st))
      them("radix", file, { vi: "Hàm nội bộ, không vẽ ra gì trên màn hình và không có ví dụ." })
    else {
      const x = { ds: [[ten, st, ["radix.css"]]] }
      if (!file.includes("stories")) x.qua = ten + ".stories.tsx"
      them("radix", file, x)
    }
  }

  // Headless UI: trang thử là mẫu; mã thành phần xem qua trang thử có dùng nó.
  const thu = cua("headlessui").filter((f) => f.startsWith("playgrounds"))
  for (const file of cua("headlessui")) {
    const day = (f) => [basename(f, ".tsx"), goc + "/headlessui/" + f, ["headlessui.css"]]
    if (thu.includes(file)) {
      them("headlessui", file, { ds: [day(file)] })
      continue
    }
    const ten = basename(file, ".tsx")
    const Ten = ten.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())
    const dung = thu.filter(
      (f) =>
        f.includes("/" + ten + "/") ||
        new RegExp(`import \\{[^}]*\\b${Ten}\\b[^}]*\\} from '@headlessui/react'`).test(
          doc(goc + "/headlessui/" + f),
        ),
    )
    const gan = [...dung.filter((f) => f.includes("/" + ten + "/")), ...dung].slice(0, 1)
    them(
      "headlessui",
      file,
      gan.length
        ? { ds: gan.map(day), qua: basename(gan[0]) }
        : { vi: "Repo gốc không kèm trang thử cho thành phần này." },
    )
  }

  // React Spectrum
  rmSync(tam + "rs", { recursive: true, force: true })
  mkdirSync(tam + "rs", { recursive: true })
  const story = (loai, ten) => {
    const f = `${RS}starters/${loai}/stories/${ten}.stories.tsx`
    return existsSync(f) ? f : undefined
  }
  const cssRs = (loai) => (loai === "docs" ? ["rs.css"] : ["rs-tw.css"])
  const dungLai = (loai, ten) => {
    const co = story(loai, ten)
    if (co) return co
    const d = `${RS}starters/${loai}/stories/`
    const nhap = new RegExp(`from ['"][^'"]*/${ten}['"]`)
    const truc = tep(d).find((f) => /tsx$/.test(f) && nhap.test(doc(d + f)))
    if (truc) return d + truc
    // Mượn story của thành phần có dùng tệp này.
    const cha = tep(`${RS}starters/${loai}/src/`).find(
      (f) =>
        /tsx$/.test(f) &&
        nhap.test(doc(`${RS}starters/${loai}/src/${f}`)) &&
        story(loai, f.slice(0, -4)),
    )
    return cha && story(loai, cha.slice(0, -4))
  }
  for (const file of cua("react-spectrum")) {
    const ten = basename(file).replace(/\.\w+$/, "")
    if (file.endsWith(".mdx")) {
      const { ds, boQua } = khoiRs(file)
      const f = !ds.length && story("docs", ten)
      if (f) {
        them("react-spectrum", file, { ds: [[ten, f, cssRs("docs")]], qua: basename(f) })
        continue
      }
      const ra = ds.map(([t, ma, tw], i) => {
        const f = `${tam}rs/${ten}-${i}.tsx`
        writeFileSync(f, ma)
        return [t, f, cssRs(tw ? "tailwind" : "docs")]
      })
      them(
        "react-spectrum",
        file,
        ra.length
          ? { ds: ra, boQua }
          : {
              vi: boQua.length
                ? "Ví dụ cần gói ngoài bộ này: " + boQua.join("; ")
                : "Trang tài liệu này chỉ có chữ, không kèm ví dụ.",
            },
      )
      continue
    }
    const loai = file.includes("starters/tailwind") ? "tailwind" : "docs"
    let f = dungLai(loai, ten)
    if (!f && file.startsWith("packages")) {
      const d = RS + "starters/docs/src/"
      const co = tep(d).find(
        (x) =>
          /tsx$/.test(x) &&
          new RegExp(`from 'react-aria-components/${ten}'`).test(doc(d + x)) &&
          story("docs", x.slice(0, -4)),
      )
      f = co && story("docs", co.slice(0, -4))
    }
    if (!f && existsSync(TRANG_RS + ten + ".mdx")) {
      // Trang tài liệu cùng tên có ví dụ chạy được.
      const { ds } = khoiRs("packages/dev/s2-docs/pages/react-aria/" + ten + ".mdx")
      const hop = ds.find((d) => d[2] === (loai === "tailwind"))
      if (hop) {
        f = `${tam}rs/${loai}-${basename(dirname(dirname(file)))}-${ten}.tsx`
        writeFileSync(f, hop[1])
        them("react-spectrum", file, { ds: [[hop[0], f, cssRs(loai)]], qua: ten + ".mdx" })
        continue
      }
    }
    them(
      "react-spectrum",
      file,
      f
        ? {
            ds: [[basename(f).replace(".stories.tsx", ""), f, cssRs(loai)]],
            qua: basename(f),
          }
        : { vi: "Phần dùng chung bên trong, bộ gốc không kèm ví dụ riêng." },
    )
  }
  return kho
}

function ghiPhu() {
  // Biểu tượng của shadcn đặt theo tên, gom đúng các tên có dùng.
  const ten = new Set()
  const quet = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true }))
      if (e.isDirectory()) quet(d + "/" + e.name)
      else if (e.name.endsWith(".tsx"))
        for (const m of doc(d + "/" + e.name).matchAll(/\blucide="(\w+)"/g)) ten.add(m[1])
  }
  quet(V4 + "registry/bases/radix/ui")
  const co = createRequire(fragma + "package.json")("lucide-react")
  const ds = [...ten].filter((t) => co[t])
  writeFileSync(
    tam + "icon.tsx",
    `import { ${ds.join(", ")} } from "lucide-react"
const BO: Record<string, any> = { ${ds.join(", ")} }
export function IconPlaceholder({ lucide, tabler, hugeicons, phosphor, remixicon, ...p }: any) {
  const I = BO[lucide]
  return I ? <I {...p} /> : null
}
`,
  )
  // Bản lucide mới đã bỏ biểu tượng thương hiệu mà React Spectrum còn gọi.
  writeFileSync(
    tam + "lucide.ts",
    'export * from "lucide-react"\nexport { AtSign as Twitter, Camera as Instagram } from "lucide-react"\n',
  )
  writeFileSync(
    tam + "shadcn-boc.tsx",
    `import { Tooltip } from "radix-ui"
import { Toaster } from "${V4}registry/bases/radix/ui/sonner.tsx"
export default ({ children }: any) => <Tooltip.Provider>{children}<Toaster /></Tooltip.Provider>
`,
  )
  const shad = (kieu) => {
    const g = doc(V4 + "app/globals.css")
      .replace(/^@import .*;$/gm, "")
      .replace(/^@source .*;$/gm, "")
      .replace("@layer ui-sdk;", "")
    return `@import "tailwindcss" source(none);
@import "tw-animate-css";
@import "${goc}/shadcn-ui/packages/shadcn/src/tailwind.css";
@source "${V4}examples/radix";
@source "${V4}registry/bases/radix/ui";
@source "${V4}registry/new-york-v4";
@source "${V4}components";
@source "${fragma}node_modules/streamdown/dist/*.js";
@import "${V4}registry/styles/style-${kieu}.css" layer(components);
${g}
:root { --font-sans: Inter, system-ui, sans-serif; --font-heading: var(--font-sans); --font-mono: ui-monospace, Consolas, monospace; }
body { @apply bg-background text-foreground font-sans; }
`
  }
  const tw = (nguon, them = "") =>
    `@import "tailwindcss" source(none);\n${nguon.map((n) => `@source "${n}";`).join("\n")}\n${them}`
  const css = {
    "shadcn.css": shad("nova"),
    "shadcn-rhea.css": shad("rhea"),
    "radix.css": doc(goc + "/radix/apps/storybook/.storybook/preview.css"),
    "headlessui.css": tw([goc + "/headlessui/playgrounds/react"]),
    "rs.css": `@import "${RS}starters/docs/src/theme.css";\n@import "${RS}starters/docs/src/utilities.css";\n@import "${RS}starters/docs/stories/styles.css";\n`,
    "rs-tw.css": tw(
      [RS + "starters/tailwind/src", RS + "starters/tailwind/stories", tam + "rs"],
      doc(RS + "starters/tailwind/src/index.css").replace(/@import 'tailwindcss';/, ""),
    ),
  }
  for (const f in css) writeFileSync(tam + f, css[f])
}

export async function dungReact(muc, chi) {
  mkdirSync(tam, { recursive: true })
  const kho = lapDanhSach(muc)
  ghiPhu()
  const input = {}
  let so = 0
  for (const bo in kho) {
    if (chi && !chi.includes(bo)) continue
    const thu = `${tam}${bo}/`
    rmSync(thu, { recursive: true, force: true })
    mkdirSync(thu)
    const dong = []
    for (const [file, x] of Object.entries(kho[bo])) {
      if (x.vi) continue
      const t = `m${so++}.ts`
      writeFileSync(
        thu + t,
        "export default [\n" +
          x.ds
            .map(
              ([ten, f, css]) =>
                `  [${JSON.stringify(ten)}, async () => { ${css.map((c) => `await import(${JSON.stringify("../" + c)});` + (c.startsWith("shadcn") ? ` document.body.classList.add("style-${c.includes("rhea") ? "rhea" : "nova"}");` : "")).join(" ")} return import(${JSON.stringify(f)}) }],`,
            )
            .join("\n") +
          "\n]\n",
      )
      dong.push(`  ${JSON.stringify(file)}: () => import("./${t}"),`)
    }
    writeFileSync(
      thu + "vao.ts",
      `import { chay } from "${fragma}scripts/nguon/chay.tsx"\n` +
        // Trang gốc của shadcn/ui bọc sẵn chú giải và thông báo quanh mọi ví dụ.
        (bo === "shadcn-ui" ? 'import Boc from "../shadcn-boc.tsx"\n' : "const Boc = undefined\n") +
        `chay({\n${dong.join("\n")}\n} as any, Boc)\n`,
    )
    input[bo] = thu + "vao.ts"
  }
  const canh = []
  await build({
    configFile: false,
    root: fragma,
    base: "/nguon/r/",
    publicDir: false,
    logLevel: "warn",
    customLogger: undefined,
    plugins: [noi, tailwind()],
    oxc: { jsx: { runtime: "automatic" } },
    define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_APP_URL": '""' },
    resolve: { dedupe: ["react", "react-dom"] },
    build: {
      outDir: fragma + "public/nguon/r",
      emptyOutDir: true,
      // CSS mẫu của React Aria có chỗ lightningcss không đọc được, trình duyệt vẫn đọc được.
      cssMinify: false,
      assetsInlineLimit: 100000,
      chunkSizeWarningLimit: 5000,
      reportCompressedSize: false,
      rolldownOptions: {
        input,
        shimMissingExports: true,
        output: {
          entryFileNames: "[name].js",
          chunkFileNames: "c/[hash].js",
          assetFileNames: "c/[hash][extname]",
        },
        onwarn: (w) =>
          !/directive|EVAL|INVALID_ANNOTATION/i.test(w.code + w.message) && canh.push(w.message),
      },
    },
  })
  return { kho, canh }
}

/** Thư viện mà mẫu HTML gọi từ mạng: để sẵn trong public/nguon/lib, trang đổi địa chỉ khi xem thử. */
export async function dungThuVien() {
  const ra = fragma + "public/nguon/lib/"
  const goi = Object.keys(JSON.parse(doc(fragma + "package.json")).devDependencies).filter(
    (g) => g.startsWith("@tiptap/") && g !== "@tiptap/pm",
  )
  const vao = tam + "tiptap/"
  mkdirSync(vao, { recursive: true })
  const input = Object.fromEntries(
    goi.map((g) => {
      const t = g.slice(8)
      writeFileSync(
        vao + t + ".js",
        `export * from "${g}"\n` + (t === "core" ? "" : `export { default } from "${g}"\n`),
      )
      return [t, vao + t + ".js"]
    }),
  )
  await build({
    configFile: false,
    root: fragma,
    base: "/nguon/lib/",
    publicDir: false,
    logLevel: "error",
    build: {
      outDir: ra,
      emptyOutDir: true,
      reportCompressedSize: false,
      rolldownOptions: {
        input,
        preserveEntrySignatures: "strict",
        output: { entryFileNames: "tiptap-[name].js", chunkFileNames: "c-[hash].js" },
      },
    },
  })
  const nm = fragma + "node_modules/"
  for (const [ten, f] of [
    ["apexcharts", "apexcharts/dist/apexcharts.min.js"],
    ["chart.js", "chart.js/dist/chart.umd.min.js"],
    ["simple-datatables", "simple-datatables/dist/umd/simple-datatables.js"],
    ["flowbite-datepicker", "flowbite-datepicker/dist/js/datepicker-full.min.js"],
  ])
    writeFileSync(
      ra + ten + ".js",
      // Bản 4.7.0 hỏng khi mẫu Flowbite không khai màu nhãn dữ liệu, nên đặt sẵn màu trắng.
      (ten === "apexcharts" ? 'window.Apex={dataLabels:{style:{colors:["#fff"]}}};\n' : "") +
        doc(nm + f).replace(/\/\/# sourceMappingURL.*/, ""),
    )
}

if (process.argv[1] && import.meta.url.endsWith(basename(process.argv[1]))) {
  const muc = JSON.parse(readFileSync(fragma + "../nguon-ui/muc-luc.json", "utf8"))
  const chi = process.argv[2]?.split(",")
  const { kho, canh } = await dungReact(muc, chi)
  for (const bo in kho) {
    const ds = Object.entries(kho[bo])
    console.log(bo, ds.length, "vẽ", ds.filter(([, x]) => !x.vi).length)
    for (const [f, x] of ds)
      if (x.vi || x.boQua?.length) console.log("  -", f, "|", x.vi ?? "bỏ " + x.boQua.join("; "))
  }
  console.log(
    canh.length,
    "cảnh báo\n" +
      canh
        .map((c) => c.slice(0, 300))
        .slice(0, 40)
        .join("\n"),
  )
}
