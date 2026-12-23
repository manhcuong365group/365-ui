import { useEffect, useMemo, useRef, useState } from "react"
import {
  Check,
  CodeXml,
  Copy,
  ExternalLink,
  Expand,
  Eye,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from "lucide-react"
import { BO } from "virtual:nguon"
import { diem, tachTu, tenLoai } from "../../../nguon-ui/loai.mjs"
import { hieuCau, tenViet } from "../../../nguon-ui/ten-goi.mjs"

/* Mẫu tham chiếu của các bộ mở: mục lục dùng chung với lệnh tim-mau, mã lấy từ public/nguon (scripts/nguon.mjs). */
export { BO }
export type Muc = {
  ten: string
  nguon: string
  file: string
  loai: string[]
  congNghe: string[]
  link: string
}
/* js: vẽ bằng React trong khung; trang: tệp HTML dựng sẵn; qua: tên ví dụ mượn; bo: số ví dụ phải bỏ. */
type Mau = { ma: string; vi?: string; js?: 1; trang?: string; qua?: string; bo?: number }
type Goi = Record<string, Mau>

const goi = new Map<string, Promise<Goi>>()
// Máy chưa tải nguồn thì không có gói, trang vẫn hiện tên và link.
const taiGoi = (bo: string) => {
  if (!goi.has(bo))
    goi.set(
      bo,
      fetch("/nguon/" + bo + ".json")
        .then(
          (r) => r.json(),
          () => ({}),
        )
        .catch(() => ({})),
    )
  return goi.get(bo)!
}
function useGoi(bo: string | undefined) {
  const [co, dat] = useState<{ bo: string; goi: Goi }>()
  useEffect(() => {
    if (!bo) return
    let con = true
    taiGoi(bo).then((g) => con && dat({ bo, goi: g }))
    return () => {
      con = false
    }
  }, [bo])
  return co?.bo === bo ? co?.goi : undefined
}
const CHUA_TAI = "Máy này chưa tải nguồn về (node nguon-ui/tai.mjs), chỉ có tên và link gốc."

/* Trang không gọi ra ngoài: ảnh của mẫu gốc thay bằng ảnh có sẵn. Mã chép ra giữ nguyên đường dẫn gốc. */
const ANH = [
  "1464822759023-fed622ff2c3b",
  "1470252649378-9c29740c9fa8",
  "1470770841072-f978cf4d019e",
  "1500534314209-a25ddb2bd429",
  "1507525428034-b723cf961d3e",
]
const svg = (s: string) =>
  "data:image/svg+xml," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' + s + "</svg>")
const NGUOI = svg(
  '<path fill="#cbd5e1" d="M0 0h40v40H0z"/><circle cx="20" cy="15" r="7" fill="#64748b"/><path fill="#64748b" d="M6 40a14 14 0 0 1 28 0z"/>',
)
const LOGO = svg(
  '<rect x="4" y="4" width="32" height="32" rx="8" fill="#64748b"/><path d="M13 27V13h5l4 8V13h5v14h-5l-4-8v8z" fill="#fff"/>',
)
function thayAnh(url: string) {
  if (/\.(mp4|webm)|youtube|vimeo/.test(url)) return ""
  if (/people|avatar|profile|face|user/i.test(url)) return NGUOI
  if (/logo|brand|\.svg|icon/i.test(url)) return LOGO
  let so = 0
  for (const c of url) so = (so * 31 + c.charCodeAt(0)) >>> 0
  return location.origin + "/images/" + ANH[so % ANH.length] + ".webp"
}

// Chạy trong khung: chặn chuyển trang và gửi form, mở các lớp nổi của Flowbite (bản gốc cần thư viện JS riêng).
const KICH = `(() => {
const the = document.documentElement.dataset.the === "1";
const ten = /^data-(dropdown|modal|drawer|popover|tooltip|collapse|navbar|dial|mega-menu|sidebar|speed-dial)[a-z-]*-(toggle|target|show)$/;
const dich = (n) => {
  for (const a of n.attributes) if (ten.test(a.name)) { const d = document.getElementById(a.value.replace("#", "")); if (d) return d; }
  // Mẫu mới của Flowbite ghép nút với lớp nổi bằng thẻ bọc.
  if (n.tagName !== "BUTTON") return;
  const w = n.closest("flowbite-modal,flowbite-popover,flowbite-tooltip,flowbite-dropdown,ui-drawer,ui-dialog,ui-menu,ui-tooltip,ui-accordion-item,ui-collapsible");
  const c = w && w.querySelector(w.localName + "-content," + w.localName.replace("-item", "") + "-panel");
  if (c && !c.contains(n)) return an(c) ? c : [...c.querySelectorAll("*")].find(an) || c;
};
const an = (d) => d.hidden || d.dataset.state === "closed" || d.classList.contains("hidden") || d.classList.contains("invisible") || /(^| )-?translate-[xy]-full/.test(d.className);
const mo = (d, n) => {
  const noi = /(^| )(fixed)( |$)/.test(d.className);
  d.dataset.cu = d.className;
  if (d.hidden) d.dataset.cu += " hidden";
  d.hidden = false;
  if (d.dataset.state) d.dataset.state = "open";
  d.className = d.className.replace(/(^| )(hidden|invisible|opacity-0|-?translate-[xy]-full)(?= |$)/g, " ") + (noi && /justify-center/.test(d.className) ? " flex" : "");
  if (!noi && /(^| )absolute|(^| )z-/.test(d.className) && !n.closest("nav")) { Object.assign(d.style, { position: "absolute", margin: 0 }); const r = n.getBoundingClientRect(); Object.assign(d.style, { left: Math.max(8, Math.min(r.left, innerWidth - d.offsetWidth - 8)) + "px", top: r.bottom + scrollY + 8 + "px" }); }
};
const dong = (d) => { if (d.dataset.cu) { d.className = d.dataset.cu; delete d.dataset.cu; } else d.classList.add("hidden"); };
const nut = [...document.querySelectorAll("*")].filter((n) => dich(n));
for (const n of nut) if (n.closest("flowbite-tooltip,ui-tooltip") && !n.closest("flowbite-dropdown,ui-menu") || n.hasAttribute("data-tooltip-target") || n.dataset.popoverTarget && n.dataset.popoverTrigger !== "click") {
  const d = dich(n); for (const s of ["mouseenter", "focus"]) n.addEventListener(s, () => an(d) && mo(d, n)); for (const s of ["mouseleave", "blur"]) n.addEventListener(s, () => an(d) || dong(d));
} else n.addEventListener("click", () => { const d = dich(n); an(d) ? mo(d, n) : dong(d); });
document.addEventListener("click", (e) => {
  if (e.target.closest("a,[type=submit]")) e.preventDefault();
  const x = e.target.closest("[data-modal-hide],[data-dismiss-target],[data-drawer-hide],[data-toast-dismiss]");
  const lop = e.target.closest("[data-cu]"), nutDong = e.target.closest("[data-modal-close],ui-drawer-close,ui-dialog-close");
  if (lop && nutDong) dong(lop);
  if (x) { const d = document.getElementById((x.dataset.modalHide || x.dataset.dismissTarget || x.dataset.drawerHide || x.dataset.toastDismiss || "").replace("#", "")); if (d) dong(d); }
});
document.addEventListener("submit", (e) => e.preventDefault());
if (window.Datepicker) {
  for (const n of document.querySelectorAll("[date-rangepicker]")) new DateRangePicker(n, { inputs: [...n.querySelectorAll("input")] });
  for (const n of document.querySelectorAll("[datepicker],[inline-datepicker]")) new Datepicker(n, { format: n.getAttribute("datepicker-format") || "mm/dd/yyyy", autohide: n.hasAttribute("datepicker-autohide"), todayBtn: n.hasAttribute("datepicker-buttons"), clearBtn: n.hasAttribute("datepicker-buttons"), title: n.getAttribute("datepicker-title") || undefined });
}
if (the) { const n = nut.find((n) => an(dich(n)) && !n.hasAttribute("data-collapse-toggle")); if (n) { document.body.style.alignContent = "start"; mo(dich(n), n); } }
})()`
// Thẻ riêng của Flowbite mặc định là inline, bản gốc cho thành khối bằng JS.
const KHOI = [
  ..."card alert table navbar sidebar jumbotron footer banner breadcrumb timeline list-group gallery-image skeleton typography stepper mega-menu chat-bubble form toast device-mockup video"
    .split(" ")
    .map((t) => "flowbite-" + t),
  ..."accordion accordion-item accordion-panel progress progress-track progress-indicator tabs-panel carousel"
    .split(" ")
    .map((t) => "ui-" + t),
].join()
// Khung kín không có bộ nhớ trang và không ra mạng: cho bản tạm trong bộ nhớ, ảnh ngoài đổi thành ảnh có sẵn.
const nenKin = (o: string, the: boolean) => `<script>(() => {
const O = ${JSON.stringify(o)}, NGUOI = ${JSON.stringify(NGUOI)}, LOGO = ${JSON.stringify(LOGO)}, ANH = ${JSON.stringify(ANH)};
for (const k of ["localStorage", "sessionStorage"]) {
  const m = {}, an = (n, value) => Object.defineProperty(m, n, { value });
  an("getItem", (k) => m[k] ?? null); an("setItem", (k, v) => { m[k] = String(v); }); an("removeItem", (k) => { delete m[k]; }); an("clear", () => {});
  Object.defineProperty(window, k, { value: m });
}
Object.defineProperty(document, "cookie", { get: () => "", set() {} });
window.alert = window.confirm = window.prompt = window.open = () => null;
history.pushState = history.replaceState = () => {};
const doi = (u) => {
  u = String(u);
  if (!u || /^(data|blob):/.test(u) || u.startsWith(O) || u.startsWith("/nguon/")) return u;
  if (/people|avatar|profile|face|user|github.com\\/|\\.png$/i.test(u) && !/logo/i.test(u)) return NGUOI;
  if (/logo|brand|\\.svg|icon/i.test(u)) return LOGO;
  let so = 0; for (const c of u) so = (so * 31 + c.charCodeAt(0)) >>> 0;
  return O + "/images/" + ANH[so % ANH.length] + ".webp";
};
const P = HTMLImageElement.prototype, src = Object.getOwnPropertyDescriptor(P, "src"), dat = Element.prototype.setAttribute;
Object.defineProperty(P, "src", { ...src, set(v) { src.set.call(this, doi(v)); } });
Object.defineProperty(P, "srcset", { get: () => "", set() {} });
P.setAttribute = function (k, v) { if (/^srcset$/i.test(k)) return; dat.call(this, k, k === "src" ? doi(v) : v); };
window.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("a[href]")) e.preventDefault(); });
window.addEventListener("submit", (e) => e.preventDefault());
// Ví dụ tải danh sách từ mạng: trả danh sách rỗng, không gọi ra ngoài.
window.fetch = async (u) => new Response(/unsplash/.test(u) ? "[]" : '{"results":[]}');
// Trình soạn thảo hugeRTE của Tabler cần khung con không kín: để nguyên ô nhập thường.
window.hugeRTE = { init() {} };
// Menu và cửa sổ mà ví dụ của Flowbite gọi bằng tên chung.
window.Dropdown = class { show() {} hide() {} toggle() {} };
window.FlowbiteInstances = { getInstance: (_, id) => ({ show: () => document.getElementById(id)?.classList.remove("hidden"), hide: () => document.getElementById(id)?.classList.add("hidden"), updateOnCopyCallback() {} }) };
${the ? "HTMLElement.prototype.focus = () => {};" : ""}
})()</script>`
// Thư viện mẫu gọi từ mạng, bản đã cài nằm trong public/nguon/lib.
const taiCho = (s: string, o: string) =>
  s
    .replace(
      /https:\/\/cdn\.jsdelivr\.net\/npm\/([\w.-]+)@[^"']*/g,
      (_, g) => `${o}/nguon/lib/${g}.js`,
    )
    .replace(
      /https:\/\/esm\.sh\/@tiptap\/([\w-]+)@[\d.]+/g,
      (_, g) => `${o}/nguon/lib/tiptap-${g}.js`,
    )
const thayAnhThe = (s: string) =>
  s
    .replace(/\ssrcset="[^"]*"/g, "")
    .replace(
      /\s(src|poster|data-src)=(["'])((?:https?:)?\/[^"']*|\.[^"']*|[\w-]+\.(?:png|jpe?g|webp|svg))\2/g,
      (_, k, __, u) => (thayAnh(u) ? " " + k + '="' + thayAnh(u) + '"' : ""),
    )
// Có hình vẽ trong #goc thì báo trang ngoài bỏ chữ Đang tải. Quá 8 giây cũng báo, để mẫu trống hoặc lỗi không bị che.
const DA_VE = `(() => { const h = setInterval(() => { const g = document.getElementById("goc"); if ((g.scrollHeight > 0 && g.querySelector("section > :not(.ten-vi-du)")) || performance.now() > 8000) { clearInterval(h); parent.postMessage("x365:da-ve", "*"); } }, 60); })()`
// Thẻ mở, trừ script và link; dấu > trong thuộc tính không tính là hết thẻ.
const THE_MO = /<(?!script|link)[a-z](?:"[^"]*"|'[^']*'|[^'">])*>/g

export function khungTrang(m: Muc, mau: Mau, trangSan: string, the: boolean) {
  const o = location.origin
  const bo = m.nguon
  const csp = `default-src 'none'; img-src data: blob: ${o}; style-src 'unsafe-inline' ${o}; font-src data: ${o}; script-src 'unsafe-inline' ${o}; form-action 'none'; base-uri 'none'`
  const dau = `<meta http-equiv="Content-Security-Policy" content="${csp}">`
  const tenVd =
    ".ten-vi-du{margin:28px 0 10px;font:600 13px/18px Inter,system-ui,sans-serif;color:#475569}.ten-vi-du:first-child{margin-top:0}" +
    (the ? "html{overflow:hidden}" : "") +
    // Nút tùy chỉnh màu của trang mẫu Tabler, không thuộc mẫu.
    '[data-bs-target="#offcanvas-settings"]{display:none!important}'
  if (mau.trang)
    return trangSan
      .replace(/<meta http-equiv="refresh"[^>]*>/g, "")
      .replace(/<link rel="(shortcut )?icon"[^>]*>/g, "")
      .replace(/<iframe[^>]*>/g, (s) => s.replace(/src="[^"]*"/, ""))
      .replace(THE_MO, thayAnhThe)
      .replace(
        /url\((['"]?|&#39;|&quot;)(?:https?:|\/|\.)[^)]*\)/g,
        (s) => "url(" + thayAnh(s) + ")",
      )
      .replace("<head>", `<head>${dau}${nenKin(o, the)}<style>${tenVd}</style>`)
  if (mau.js) {
    // Khối nguyên trang của shadcn/ui và trang thử của Headless UI tự lo lề, cần trọn khung.
    const day = bo === "headlessui" || m.file.includes("/blocks/")
    const giua = bo === "shadcn-ui" || bo === "react-spectrum"
    return `<!doctype html><html lang="en" data-mau="${m.file}" data-the="${the ? 1 : 0}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">${dau}${nenKin(o, the)}<style>html{background:#fff;color-scheme:light;font-family:Inter,system-ui,sans-serif}body{margin:0;min-height:100vh;box-sizing:border-box;${day ? "} #goc,#goc>section:only-child{height:100vh" : "padding:20px;display:grid;grid-template-columns:minmax(0,1fr);align-content:safe center"}}${giua && !day ? "#goc>section{display:grid;grid-template-columns:minmax(0,1fr);justify-items:center}#goc .ten-vi-du{justify-self:start}#goc>section:has([data-slot=chart]){justify-items:stretch}" : ""}${tenVd}</style></head><body><div id="goc"></div><script>${DA_VE}</script><script type="module" crossorigin src="${o}/nguon/r/${bo}.js"></script></body></html>`
  }
  const than = taiCho(mau.ma, o)
    .replace(/<!-- § (.*?) -->/g, '<p class="ten-vi-du">$1</p>')
    .replace(/<script[^>]+src=[^>]*><\/script>/g, (s) => (s.includes("/nguon/lib/") ? s : ""))
    // Đoạn mã trong tài liệu daisyUI gọi thư viện ngoài (lịch) mà trang không có.
    .replace(bo === "daisyui" ? /<script[\s\S]*?<\/script>/g : /$^/, "")
    // Nhiều ví dụ Flowbite chung một trang khai báo trùng tên biến.
    .replace(/<script>\n([\s\S]*?)<\/script>/g, (s, js) =>
      bo === "flowbite" ? `<script>{${js}}</script>` : s,
    )
    .replace(/<iframe[^>]*>/g, (s) => s.replace(/src="[^"]*"/, ""))
    .replace(THE_MO, thayAnhThe)
    .replace(/url\((['"]?)(?:https?:|\/)[^)]*\)/g, (s) => "url(" + thayAnh(s) + ")")
    .replaceAll("autofocus", "")
  return `<!doctype html><html lang="en" data-theme="light" data-bs-theme="light" data-the="${the ? 1 : 0}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">${dau}<link rel="stylesheet" href="${o}/nguon/${bo}.css"><style>html{background:#fff;font-family:Inter,system-ui,sans-serif}body{margin:0;padding:20px;min-height:100vh;box-sizing:border-box;background:#fff;color:#111827;display:grid;grid-template-columns:minmax(0,1fr);align-content:safe center}:where(${KHOI}){display:block}${tenVd}</style>${/\/nguon\/lib\/|FlowbiteInstances/.test(than) ? nenKin(o, the) : the ? "<script>HTMLElement.prototype.focus=()=>{}</script>" : ""}</head><body><div>${than}</div>${bo === "bootstrap" ? `<script src="${o}/nguon/bootstrap.js"></script>` : ""}<script>${KICH}</script></body></html>`
}

const hoa = (s: string) => s[0].toUpperCase() + s.slice(1)
const tenVi = (m: Muc) => tenViet(m.ten, m.loai.slice(0, 1)) ?? hoa(tenLoai(m.loai[0]))

const DangTai = () => (
  <span className="dangTai" role="status">
    Đang tải
  </span>
)

function KhungNguon({ m, mau, the }: { m: Muc; mau: Mau; the: boolean }) {
  const [xong, bao] = useState(false)
  const khung = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    // Mẫu React vẽ sau khi khung tải xong, nên khung tự báo khi có nội dung.
    const nghe = (e: MessageEvent) =>
      e.source === khung.current?.contentWindow && e.data === "x365:da-ve" && bao(true)
    addEventListener("message", nghe)
    return () => removeEventListener("message", nghe)
  }, [])
  const o = useRef<HTMLDivElement>(null)
  const [co, dat] = useState({ width: 0, height: 0 })
  const [san, datSan] = useState<string>()
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      if (width && height) dat({ width, height })
    })
    ro.observe(o.current!)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!mau.trang) return
    const huy = new AbortController()
    fetch("/nguon/t/" + mau.trang, { signal: huy.signal })
      .then((r) => r.text())
      .then(datSan, () => {})
    return () => huy.abort()
  }, [mau.trang])
  const trang = useMemo(
    () => (mau.trang && !san ? "" : khungTrang(m, mau, san ?? "", the)),
    [m, mau, san, the],
  )
  // Bề rộng giả của ô lưới: trang và khối lớn cần rộng, thành phần lẻ thì hẹp cho dễ nhìn.
  const lon = mau.trang
    ? /pages\/|layouts\//.test(m.file) || !!mau.qua?.startsWith("trang ")
    : mau.js
      ? /\/blocks\/|full-page/.test(m.file)
      : /marketing|assets\/examples|navbar|footer|app-shells|pages\/|tables|side-menu|sidebar/.test(
          m.file,
        )
  const nen = !the ? 0 : lon ? 1100 : mau.js ? 480 : 640
  const tyLe = nen ? Math.min(1, co.width / nen) : 1
  return (
    <div ref={o} className="khung365" inert={the}>
      {!xong && <DangTai />}
      {co.width > 0 && trang && (
        <iframe
          ref={khung}
          onLoad={() => !mau.js && bao(true)}
          sandbox="allow-scripts"
          allow="focus-without-user-activation *"
          srcDoc={trang}
          title={"Xem thử " + m.ten}
          tabIndex={the ? -1 : 0}
          style={{
            left: 0,
            width: co.width / tyLe,
            height: co.height / tyLe,
            transform: tyLe < 1 ? "scale(" + tyLe + ")" : undefined,
          }}
        />
      )}
    </div>
  )
}

export const maMuc = (m: Muc) => m.nguon + "/" + m.file
const bo = (m: Muc) => BO.find((b) => b.id === m.nguon)!

/** Mục lục đã lọc. `chon` là mã một bộ, "" là mọi bộ, null là đang ẩn. */
export function useNguon(chon: string | null, cau: string) {
  const [muc, dat] = useState<Muc[]>()
  const [loai, chonLoai] = useState("")
  useEffect(() => {
    import("../../../nguon-ui/muc-luc.json").then(({ default: ds }) => {
      const thu = new Map(BO.map((b, i) => [b.id, i]))
      dat(
        (ds as Muc[])
          .filter((m) => thu.has(m.nguon))
          .sort((a, b) => thu.get(a.nguon)! - thu.get(b.nguon)!),
      )
    })
  }, [])
  const goiBo = useGoi(chon || undefined)
  const theoBo = useMemo(() => {
    const ds = chon === null ? [] : (muc ?? []).filter((m) => !chon || m.nguon === chon)
    // Mẫu xem thử được đứng trước.
    return goiBo ? [...ds].sort((a, b) => +!!goiBo[a.file]?.vi - +!!goiBo[b.file]?.vi) : ds
  }, [muc, chon, goiBo])
  const tim = useMemo(() => {
    const tu = tachTu(cau)
    if (!tu.length) return theoBo
    const { loaiTim, tuTim } = hieuCau(cau)
    return theoBo
      .map((m) => {
        const chu = tachTu([m.ten, bo(m).ten, ...m.loai.map(tenLoai)].join(" ")).join(" ")
        return { m, d: diem(m, loaiTim, tuTim) || +tu.every((t: string) => chu.includes(t)) }
      })
      .filter((x) => x.d)
      .sort((a, b) => b.d - a.d)
      .map((x) => x.m)
  }, [theoBo, cau])
  const cacLoai = useMemo(() => {
    const dem = new Map<string, number>()
    for (const m of tim) dem.set(m.loai[0], (dem.get(m.loai[0]) ?? 0) + 1)
    return [...dem].sort((a, b) => b[1] - a[1])
  }, [tim])
  const dangLoai = cacLoai.some(([l]) => l === loai) ? loai : ""
  const ds = dangLoai ? tim.filter((m) => m.loai[0] === dangLoai) : tim
  const xemDuoc = goiBo && theoBo.filter((m) => goiBo[m.file] && !goiBo[m.file].vi).length
  const lyDo = xemDuoc === 0 ? (goiBo![theoBo[0]?.file]?.vi ?? CHUA_TAI) : undefined
  return { muc, ds, cacLoai, loai: dangLoai, chonLoai, xemDuoc, lyDo }
}

const MOI_LAN = 24
export function LuoiNguon({
  kho,
  chon,
  mo,
}: {
  kho: ReturnType<typeof useNguon>
  chon: string
  mo: (m: Muc, tab: number) => void
}) {
  const { ds, cacLoai, loai, chonLoai, xemDuoc, lyDo } = kho
  const [so, them] = useState(MOI_LAN)
  const cuoi = useRef<HTMLDivElement>(null)
  useEffect(() => them(MOI_LAN), [ds])
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => e.isIntersecting && them((n) => Math.min(n + MOI_LAN, ds.length)),
      { rootMargin: "600px" },
    )
    o.observe(cuoi.current!)
    return () => o.disconnect()
  }, [ds, so])
  const b = BO.find((x) => x.id === chon)
  return (
    <section className="nguonMo" aria-label="Mẫu tham chiếu">
      <div className="nguonDau">
        <div>
          <h2>{b ? b.ten : "Mẫu tham chiếu từ các bộ mở"}</h2>
          <p>
            <span role="status">
              {ds.length.toLocaleString("vi-VN")} mẫu
              {xemDuoc !== undefined &&
                (xemDuoc ? ", " + xemDuoc + " mẫu xem thử được" : ", chưa có mẫu xem thử được")}
            </span>
            {b && (
              <>
                {" · "}
                {b.giayPhep} · {b.banQuyen} ·{" "}
                <a
                  href={"https://github.com/" + b.repo + "/tree/" + b.commit}
                  target="_blank"
                  rel="noreferrer"
                >
                  {b.repo}@{b.commit.slice(0, 10)}
                </a>
              </>
            )}
          </p>
          <p>{lyDo ?? "Để tham khảo cấu trúc. Mẫu 365 vẫn dùng trước."}</p>
        </div>
        <label className="chonMau365">
          <select aria-label="Loại mẫu" value={loai} onChange={(e) => chonLoai(e.target.value)}>
            <option value="">Mọi loại</option>
            {cacLoai.map(([l, n]) => (
              <option key={l} value={l}>
                {tenLoai(l)} ({n})
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid">
        {ds.slice(0, so).map((m) => (
          <TheNguon key={maMuc(m)} m={m} mo={mo} />
        ))}
      </div>
      <div ref={cuoi} />
    </section>
  )
}

function TheNguon({ m, mo }: { m: Muc; mo: (m: Muc, tab: number) => void }) {
  const o = useRef<HTMLElement>(null)
  const [gan, dat] = useState(false)
  useEffect(() => {
    // Ra xa màn hình thì gỡ khung để trang không nặng dần.
    const io = new IntersectionObserver(([e]) => dat(e.isIntersecting), { rootMargin: "320px" })
    io.observe(o.current!)
    return () => io.disconnect()
  }, [])
  const goi = useGoi(gan ? m.nguon : undefined)
  const mau = goi?.[m.file]
  return (
    <article ref={o} data-nguon={maMuc(m)}>
      <div className="frame">
        {mau && !mau.vi ? (
          <KhungNguon m={m} mau={mau} the />
        ) : !goi ? (
          <DangTai />
        ) : (
          <div className="chuaXem">
            {mau && <pre aria-hidden="true">{mau.ma.trim().slice(0, 700)}</pre>}
            <p>Chưa xem thử được</p>
          </div>
        )}
      </div>
      <div className="meta">
        <div className="cardName">
          <h2>
            <button className="title" onClick={() => mo(m, 0)}>
              {tenVi(m)} <small>{m.ten}</small>
            </button>
          </h2>
          <small>
            {bo(m).ten} · {tenLoai(m.loai[0])}
            <span className="nen365">Tham chiếu</span>
          </small>
        </div>
        <button className="icon previewAction" aria-label={"Xem " + m.ten} onClick={() => mo(m, 0)}>
          <Expand />
        </button>
        <button className="icon source" aria-label={"Mã " + m.ten} onClick={() => mo(m, 1)}>
          <CodeXml />
        </button>
      </div>
    </article>
  )
}

const CO = [
  ["Máy tính", 1024, Monitor],
  ["Máy tính bảng", 768, Tablet],
  ["Điện thoại", 360, Smartphone],
] as const
export function HopNguon({ m, tab: dau, dong }: { m: Muc; tab: number; dong: () => void }) {
  const hop = useRef<HTMLDialogElement>(null)
  const goi = useGoi(m.nguon)
  const mau: Mau | undefined = goi && (goi[m.file] ?? { ma: "", vi: CHUA_TAI })
  const [tab, chonTab] = useState(dau)
  const [co, chonCo] = useState<number>(innerWidth < 640 ? 360 : 1024)
  const [chep, bao] = useState("")
  const b = bo(m)
  useEffect(() => {
    const truoc = document.activeElement
    const h = hop.current!
    h.showModal()
    return () => {
      h.close()
      if (truoc instanceof HTMLElement) truoc.focus({ preventScroll: true })
    }
  }, [])
  const ghiCong = `Nguồn: ${b.repo}@${b.commit.slice(0, 10)}, ${m.file}. ${b.banQuyen}, giấy phép ${b.giayPhep}.`
  const html = /\.(html|md|mdx|astro)$/.test(m.file)
  const ma = mau?.ma && (html ? `<!-- ${ghiCong} -->\n` : `/* ${ghiCong} */\n`) + mau.ma.trim()
  const xem = tab === 0
  async function saoChep() {
    try {
      await navigator.clipboard.writeText(ma!)
      bao("Đã chép")
    } catch {
      bao("Trình duyệt chặn chép, hãy bôi đen mã")
    }
    setTimeout(() => bao(""), 1600)
  }
  return (
    <dialog
      ref={hop}
      aria-label={m.ten}
      onCancel={(e) => {
        e.preventDefault()
        dong()
      }}
      onClick={(e) => e.target === e.currentTarget && dong()}
    >
      <section className="panel">
        <div className="line">
          <div className="identity">
            <h2>
              {tenVi(m)} <small>{m.ten}</small>
            </h2>
            <div>
              {b.ten} <span>·</span> {m.loai.map(tenLoai).join(", ")} <span>·</span> Tham chiếu
            </div>
          </div>
          <button className="icon" aria-label="Đóng" onClick={dong}>
            <X />
          </button>
        </div>
        <div className="tools">
          <button aria-pressed={xem} onClick={() => chonTab(0)}>
            <Eye />
            Xem thử
          </button>
          <button aria-pressed={!xem} onClick={() => chonTab(1)}>
            <CodeXml />
            Mã nguồn
          </button>
        </div>
        {xem ? (
          <div className="viewer">
            {mau && !mau.vi && (
              <div className="devices">
                {CO.map(([ten, rong, Icon]) => (
                  <button
                    key={rong}
                    className="icon"
                    aria-label={ten}
                    title={ten}
                    aria-pressed={co === rong}
                    onClick={() => chonCo(rong)}
                  >
                    <Icon />
                  </button>
                ))}
                <small>{co}px</small>
              </div>
            )}
            <div className="matNguon">
              {!mau ? (
                <p role="status">Đang tải…</p>
              ) : mau.vi ? (
                <div className="lyDo">
                  <h3>Chưa xem thử được</h3>
                  <p>{mau.vi}</p>
                  <div>
                    <button className="cta" onClick={() => chonTab(1)}>
                      <CodeXml />
                      Xem mã nguồn
                    </button>
                    <a className="cta" href={m.link} target="_blank" rel="noreferrer">
                      <ExternalLink />
                      Mở trang gốc
                    </a>
                  </div>
                </div>
              ) : (
                <CoKhung rong={co}>
                  <KhungNguon key={co} m={m} mau={mau} the={false} />
                </CoKhung>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="line hint">
              <span role="status">{chep || m.congNghe.join(" + ")}</span>
              <button className="cta" disabled={!ma} onClick={saoChep}>
                {chep === "Đã chép" ? <Check /> : <Copy />}
                Sao chép
              </button>
            </div>
            <pre tabIndex={0}>{ma || mau?.vi || "Đang tải…"}</pre>
          </>
        )}
        <p className="ghiCong">
          {b.giayPhep} · {b.banQuyen} · commit {b.commit.slice(0, 10)} ·{" "}
          <a href={m.link} target="_blank" rel="noreferrer">
            Trang gốc
          </a>
          {mau && !mau.vi && " · Ảnh trong bản xem thử là ảnh thay thế, mã chép giữ đường dẫn gốc."}
          {mau?.qua &&
            !mau.vi &&
            " · Tệp này là mã thành phần, đang xem qua ví dụ gốc " + mau.qua + "."}
          {!!mau?.bo && " · Bỏ " + mau.bo + " ví dụ cần gói ngoài bộ này."}
        </p>
      </section>
    </dialog>
  )
}

/** Giữ đúng bề rộng máy đang chọn, thu nhỏ khi màn hình hẹp hơn. */
function CoKhung({ rong, children }: { rong: number; children: React.ReactNode }) {
  const o = useRef<HTMLDivElement>(null)
  const [tyLe, dat] = useState(1)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => dat(Math.min(1, e.contentRect.width / rong)))
    ro.observe(o.current!)
    return () => ro.disconnect()
  }, [rong])
  return (
    <div ref={o} className="coKhung">
      <div style={{ width: rong, height: 100 / tyLe + "%", transform: "scale(" + tyLe + ")" }}>
        {children}
      </div>
    </div>
  )
}
