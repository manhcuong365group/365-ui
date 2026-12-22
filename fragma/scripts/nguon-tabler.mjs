// Vẽ mẫu Astro của Tabler ra HTML (public/nguon/t) bằng astro và @tabler/core, để xem thử trong khung kín.
import {
  copyFileSync,
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { homedir } from "node:os"
import { basename, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const sach = (p) => p.replaceAll("\\", "/")
const fragma = sach(fileURLToPath(new URL("..", import.meta.url)))
const g = sach(homedir()) + "/nguon-ui/tabler/"
const tam = fragma + "node_modules/.nguon/astro/"
const ra = fragma + "public/nguon/t/"
const doc = (f) => readFileSync(f, "utf8").replaceAll("\r\n", "\n")

/** Gộp các khối <Example> của một trang tài liệu thành một tệp Astro. */
function khoiDocs(s) {
  const than = s.replace(/^---\n[\s\S]*?\n---\n/, "")
  const nhap = [...than.matchAll(/^import .*?;?$/gm)].map((m) => m[0])
  const hang = [...than.matchAll(/^export (const [\s\S]*?;)$/gm)].map((m) => m[1])
  const ds = []
  for (const m of than.matchAll(/^<Example\b/gm)) {
    // Hết thẻ mở là dấu > nằm ngoài mọi ngoặc nhọn và chuỗi.
    let i = m.index,
      sau = 0,
      chuoi = ""
    for (; i < than.length; i++) {
      const c = than[i]
      if (chuoi) chuoi = c === chuoi && than[i - 1] !== "\\" ? "" : chuoi
      else if (/["'`]/.test(c)) chuoi = c
      else if (c === "{") sau++
      else if (c === "}") sau--
      else if (c === ">" && !sau) break
    }
    const het = than[i - 1] === "/" ? i + 1 : than.indexOf("</Example>", i) + 10
    const mo = than.slice(m.index, i)
    if (/\bcodeOnly\b/.test(mo)) continue
    const ma = than.slice(m.index, het)
    const ten = [...than.slice(0, m.index).matchAll(/^#{2,4} (.+)$/gm)].at(-1)?.[1] ?? "Ví dụ"
    ds.push({
      ten: ten.replace(/[`{}<>]/g, ""),
      ma: ma.replace(/^<Example\b/, "<Example hideCode"),
    })
  }
  return { dau: [...nhap, ...hang].join("\n"), ds }
}

export async function dungTabler(files) {
  process.env.NODE_ENV = "production"
  const { getViteConfig } = await import("astro/config")
  const { createServer, createLogger } = await import("vite")
  for (const d of [tam, ra]) {
    rmSync(d, { recursive: true, force: true })
    mkdirSync(d, { recursive: true })
  }
  writeFileSync(tam + "shiki.js", "export const createHighlighter = 0\n")
  const im = { ...createLogger("silent"), hasWarned: false }
  const cfg = await getViteConfig(
    {
      configFile: false,
      customLogger: im,
      server: { middlewareMode: true, hmr: false, watch: null, fs: { strict: false } },
      resolve: {
        alias: {
          "@data": g + "shared/data",
          "@shared": g + "shared",
          "@ui": g + "shared/ui",
          "@lib": g + "docs/lib",
          // Tô màu mã không dùng tới: bản xem thử ẩn phần mã.
          shiki: tam + "shiki.js",
        },
      },
      plugins: [
        {
          name: "noi-tabler",
          enforce: "pre",
          load: (id) =>
            id === "\0js-beautify"
              ? `import { createRequire } from "node:module"\nexport default createRequire(${JSON.stringify(fragma)})("js-beautify")`
              : undefined,
          resolveId(id, tu) {
            if (!tu) return
            // @components của trang tài liệu và của trang mẫu là hai thư mục khác nhau.
            if (id.startsWith("@components/")) {
              const rieng = g + "docs/components" + id.slice(11)
              const docs = /tabler\/docs\/|\/\.nguon\/astro\//.test(sach(tu))
              return docs && existsSync(rieng) ? rieng : g + "shared/components" + id.slice(11)
            }
            if (!sach(tu).startsWith(g)) return
            if (/^(\.|\/|\w:|virtual|astro:|@(data|shared|ui|lib)\/)/.test(id)) return
            // Gói CommonJS phải để Node tự nạp.
            if (id === "js-beautify") return "\0js-beautify"
            return this.resolve(id, fragma + "index.html", { skipSelf: true })
          },
        },
      ],
    },
    {
      configFile: false,
      logLevel: "silent",
      root: tam,
      srcDir: g + "preview",
      devToolbar: { enabled: false },
    },
  )({ mode: "production", command: "serve" })
  const may = await createServer(cfg)
  const { experimental_AstroContainer } = await may.ssrLoadModule("astro/container")
  const hop = await experimental_AstroContainer.create()
  const canCo = new Set()
  let so = 0
  const ve = async (f, rieng) => {
    const m = await may.ssrLoadModule(f)
    let h = await hop.renderToString(m.default, { partial: !!rieng })
    h = h.replace(/ data-astro-source-(file|loc)="[^"]*"/g, "")
    if (rieng) return h
    h = h
      .replace(/<!--[\s\S]*?-->/g, "")
      // Trình soạn thảo này không chạy được trong khung kín, trang xem thử để ô nhập thường.
      .replace(/<script[^>]*libs\/hugerte\/[^>]*><\/script>/g, "")
      .replace(/\n\s*\n+/g, "\n")
      .replace(/(["'(])\.{1,2}\/dist\//g, "$1/nguon/t/dist/")
      .replace(/(["'(])\.{1,2}\/preview\/css\/demo(\.min)?\.css/g, "$1/nguon/t/demo.css")
    for (const x of h.matchAll(/\/nguon\/t\/dist\/([\w@./-]+\.\w+)/g)) canCo.add(x[1])
    return h
  }
  const ghi = (h) => {
    const t = `${++so}.html`
    writeFileSync(ra + t, h)
    return t
  }

  const trang = files.filter((f) => f.startsWith("preview/pages/") && f.endsWith(".astro"))
  const docs = files.filter((f) => f.startsWith("docs/"))
  const khoi = Object.fromEntries(docs.map((f) => [f, khoiDocs(doc(g + f))]))
  // Vài trang gốc không có trong mục lục vẫn dùng để minh họa phần lẻ.
  const moiTrang = readdirSync(g + "preview/pages", { recursive: true })
    .map((f) => "preview/pages/" + sach(f))
    .filter((f) => f.endsWith(".astro"))
  const kq = {}

  for (const f of moiTrang)
    try {
      kq[f] = { trang: ghi(await ve(g + f)) }
    } catch (e) {
      kq[f] = { vi: "Trang gốc không dựng được trên máy: " + String(e.message).split("\n")[0] }
    }

  // Khung của Tabler cho phần lẻ: đủ CSS, JS và thư viện, không kèm menu.
  let tep = 0
  const boc = async (dau, than, thuVien) => {
    const f = `${tam}m${++tep}.astro`
    const bs =
      than.includes("<Example") && !/import Example\b/.test(dau)
        ? "import Example from '@components/Example.astro'\n"
        : ""
    writeFileSync(
      f,
      `---\nimport Khung365 from '@shared/layouts/BaseLayout.astro'\n${bs}${dau}\n---\n<Khung365 title="Mẫu" pageLibs={${JSON.stringify(thuVien)}} cssPlugins={["flags","payments","socials"]}><div class="page"><div class="page-wrapper"><div class="page-body" style="overflow-x:clip"><div class="container-xl">\n${than}\n</div></div></div></div></Khung365>\n`,
    )
    return ve(f)
  }
  const libs = JSON.parse(doc(fragma + "node_modules/@tabler/core/libs.json"))
  // Vẽ thử một lần, xem mã của trang gọi thư viện nào rồi vẽ lại kèm đúng thư viện đó.
  const DAU_HIEU = {
    imask: /IMask|data-mask/,
    autosize: /autosize/,
    clipboard: /ClipboardJS|toggle="clipboard"/,
    countup: /countup/i,
    litepicker: /Litepicker/,
    apexcharts: /ApexCharts/,
    nouislider: /noUiSlider/,
    lists: /new List\(/,
    sortablejs: /Sortable/,
    masonry: /masonry/i,
    "vanilla-calendar-pro": /VanillaCalendar/,
    "tom-select": /TomSelect/,
    "vector-map": /VectorMap/i,
    "maplibre-gl": /maplibregl|MapView|toggle="map"/,
    fslightbox: /fslightbox/,
    hugerte: /hugeRTE/i,
    plyr: /Plyr/,
    dropzone: /Dropzone/,
    "star-rating.js": /StarRating/,
    "coloris.js": /Coloris/,
    "typed.js": /new Typed/,
    signature_pad: /SignaturePad/,
    fullcalendar: /FullCalendar/,
    "driver.js": /driver\(/,
  }
  const bocDu = async (dau, than) => {
    const thu = await boc(dau, than, [])
    const ma = thu.replace(/<script[^>]*\ssrc=[^>]*><\/script>|<link[^>]*>/g, "")
    const tv = Object.keys(DAU_HIEU).filter((k) => libs[k] && DAU_HIEU[k].test(ma))
    return tv.length ? boc(dau, than, tv) : thu
  }

  for (const f of docs) {
    const { dau, ds } = khoi[f]
    if (!ds.length) {
      kq[f] = { vi: "Trang tài liệu này không kèm ví dụ nào để vẽ." }
      continue
    }
    const nhan = (d) => `<p class="ten-vi-du">${d.ten}</p>\n${d.ma}`
    const dung = (ds) => bocDu(dau, ds.map(nhan).join("\n"))
    try {
      kq[f] = { trang: ghi(await dung(ds)) }
    } catch {
      // Một khối hỏng thì bỏ riêng khối đó.
      const tot = []
      const hong = []
      for (const d of ds)
        await boc(dau, nhan(d), []).then(
          () => tot.push(d),
          (e) => hong.push(d.ten + ": " + String(e.message).split("\n")[0].slice(0, 90)),
        )
      kq[f] = tot.length
        ? { trang: ghi(await dung(tot)), boQua: hong }
        : { vi: "Ví dụ cần công cụ riêng của trang tài liệu Tabler: " + hong[0] }
    }
  }

  // Phần dùng chung: vẽ riêng được thì vẽ riêng, không thì mượn ví dụ hoặc trang có dùng nó.
  const phan = files.filter((f) => f.startsWith("shared/"))
  const nhapCua = new Map()
  for (const f of [...moiTrang, ...phan])
    nhapCua.set(
      f,
      [...doc(g + f).matchAll(/from ['"]([^'"]+\.astro)['"]/g)].map((m) => {
        const i = m[1]
        if (i[0] === ".") return sach(new URL(i, "file:///" + f).pathname).slice(1)
        return i
          .replace("@shared/", "shared/")
          .replace("@ui/", "shared/ui/")
          .replace("@components/", "shared/components/")
      }),
    )
  const toi = (f, muc, qua = new Set()) => {
    if (f === muc) return true
    if (qua.has(f)) return false
    qua.add(f)
    return (nhapCua.get(f) ?? []).some((x) => toi(x, muc, qua))
  }
  const khung =
    /layouts\/|components\/(layout|navbar|PageModals|PageScripts|PromoBanner|modals\/Modal)/
  for (const f of phan) {
    if (f.endsWith("RedirectLayout.astro")) {
      kq[f] = { vi: "Khung chuyển hướng sang trang khác, không có giao diện để xem." }
      continue
    }
    const ten = basename(f, ".astro")
    const trucTiep = moiTrang.filter((t) => nhapCua.get(t).includes(f) && kq[t].trang)
    const xa = trucTiep.length ? trucTiep : moiTrang.filter((t) => kq[t].trang && toi(t, f))
    const rieng = async () => {
      if (khung.test(f) && !/navbar\/(Navbar|Sidebar)\./.test(f)) return
      const h = await ve(g + f, true)
      const chu = h
        .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
        .replace(/<[^>]+>/g, "")
        .trim()
      if (chu.length < 12 && !/<(input|canvas|img)|id="(chart|map)/.test(h)) return
      return ghi(await bocDu(`import C from '${f.replace("shared/", "@shared/")}'`, "<C />"))
    }
    const muon = async () => {
      for (const d of docs)
        for (const v of khoi[d].ds)
          if (new RegExp(`<${ten}[\\s/>]`).test(v.ma))
            try {
              return {
                trang: ghi(await bocDu(khoi[d].dau, v.ma)),
                qua: basename(d) + ", mục " + v.ten,
              }
            } catch {}
    }
    let x
    if (!f.startsWith("shared/ui/"))
      x = await rieng().then(
        (t) => t && { trang: t },
        () => undefined,
      )
    x ??= await muon()
    x ??= xa.length ? { trang: kq[xa[0]].trang, qua: "trang " + basename(xa[0]) } : undefined
    kq[f] = x ?? { vi: "Không trang hay ví dụ nào của Tabler dùng phần này." }
  }
  await may.close().catch(() => {})

  // Chỉ chép tệp CSS, JS mà các trang có gọi. ApexCharts dùng bản 4.7.0 (MIT) thay bản kèm trong @tabler/core.
  const dist = fragma + "node_modules/@tabler/core/dist/"
  for (const l of Object.values(libs))
    if (l.extra && [...canCo].some((f) => f.startsWith(`libs/${l.npm}/`)))
      for (const m of l.extra)
        for (const f of globSync(`libs/${l.npm}/${m}`, { cwd: dist })) canCo.add(sach(f))
  for (const f of canCo) {
    const nguon = f.includes("libs/apexcharts/")
      ? fragma + "node_modules/apexcharts/dist/apexcharts.min.js"
      : dist + f
    if (!existsSync(nguon)) continue
    mkdirSync(dirname(ra + "dist/" + f), { recursive: true })
    copyFileSync(nguon, ra + "dist/" + f)
  }
  const sass = await import("sass")
  writeFileSync(
    ra + "demo.css",
    sass.compile(g + "preview/scss/demo.scss", {
      style: "compressed",
      loadPaths: [fragma + "node_modules", fragma + "node_modules/@tabler/core/scss"],
      importers: [
        {
          findFileUrl: (u) =>
            u.includes("core/scss/")
              ? new URL(
                  "file:///" +
                    fragma +
                    "node_modules/@tabler/core/scss/" +
                    u.split("core/scss/")[1],
                )
              : null,
        },
      ],
      logger: sass.Logger.silent,
    }).css,
  )
  return Object.fromEntries(files.map((f) => [f, kq[f]]))
}

if (process.argv[1] && import.meta.url.endsWith(basename(process.argv[1]))) {
  const muc = JSON.parse(readFileSync(fragma + "../nguon-ui/muc-luc.json", "utf8"))
  const kq = await dungTabler(muc.filter((m) => m.nguon === "tabler").map((m) => m.file))
  const ds = Object.entries(kq)
  console.log(
    "tabler",
    ds.length,
    "vẽ",
    ds.filter(([, x]) => x.trang).length,
    "mượn",
    ds.filter(([, x]) => x.qua).length,
  )
  for (const [f, x] of ds)
    if (x.vi || x.boQua?.length) console.log("  -", f, "|", x.vi ?? "bỏ " + x.boQua.join("; "))
  process.exit()
}
