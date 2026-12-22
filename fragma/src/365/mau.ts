import { createElement, useSyncExternalStore } from "react"
import {
  cssCanNap,
  lenhAI,
  LOAI,
  maHtml,
  maReact,
  MAU as DANH_MUC,
  MAU_SAC as BO_MAU,
  PHAM_VI,
} from "../../../library/catalog.mjs"
import { gonHtml } from "../../../library/html.mjs"
import ma from "virtual:ma-365"

/* Nối 50 mẫu của @365/ui (library/catalog.mjs) vào thư viện Fragma. Không ghi nội dung mẫu ở đây. */

export type DungCho = "noi-bo" | "web"
export type MauSac = {
  id: string
  ten: string
  phamVi: DungCho
  vars: Record<string, string>
  nguon: string
}
export type Mau = {
  id: string
  ten: string
  loai: keyof typeof LOAI
  phamVi: DungCho
  moTa: string
  khiNao: string
  css: string[]
  code: string
  exports: string[]
  tuKhoa?: string
  html?: string
  khung?: string
  mobile?: boolean
  rongThe?: number
  moSan?: boolean
}
export const MAU = DANH_MUC as Mau[]
export const MAU_SAC = BO_MAU as MauSac[]
export { cssCanNap, PHAM_VI }

// Loại và chức năng thêm vào bộ lọc có sẵn của Fragma.
export const kinds365 = {
  form: { part: "access", en: "Forms", vi: "Form" },
  table: { part: "content", en: "Tables", vi: "Bảng dữ liệu" },
  notice: { part: "content", en: "Messages", vi: "Thông báo" },
}
export const features365 = {
  form: { part: "access", en: "Form fields", vi: "Ô nhập & form" },
  table: { part: "content", en: "Tables", vi: "Bảng dữ liệu" },
  cards: { part: "content", en: "Cards", vi: "Thẻ" },
  notice: { part: "content", en: "Messages", vi: "Thông báo" },
  states: { part: "content", en: "Empty & loading", vi: "Trống & đang tải" },
}

// [phần giao diện, loại, chức năng] theo loại của mẫu 365; ngoại lệ ghi theo id.
const CHO = {
  nut: ["access", "button", "buttons"],
  form: ["access", "form", "form"],
  bang: ["content", "table", "table"],
  menu: ["menu", "tabs", "tabs"],
  the: ["content", "card", "cards"],
  "hop-thoai": ["access", "overlay", "sheet"],
  "thong-bao": ["content", "notice", "notice"],
  "trang-thai": ["content", "notice", "states"],
  "dau-trang": ["header", "app-bar", "title"],
  "tien-trinh": ["menu", "tabs", "steps"],
  "duong-dan-trang": ["menu", "tabs", "path"],
  "web-duong-dan": ["menu", "tabs", "path"],
  "menu-thao-tac": ["menu", "action-menu", "actions"],
  "doi-he-thong": ["menu", "action-menu", "mega"],
  "menu-day-dien-thoai": ["menu", "dock", "bottom"],
  "web-menu-chan-trang": ["menu", "dock", "bottom"],
  "muc-dong-mo": ["content", "section", "faq"],
  "web-hoi-dap": ["content", "section", "faq"],
  "khung-ung-dung": ["content", "app-shell", "workspace"],
} as Record<string, [string, string, string]>

export const muc365 = MAU.map((m) => {
  const [part, kind, feature] = CHO[m.id] ?? CHO[m.loai]
  return {
    id: "365-" + m.id,
    name: m.ten,
    slug: "365-" + m.id,
    part,
    kind,
    features: [feature],
    themes: ["minimal"],
    background: "immersive",
    behavior: m.moTa + " " + m.khiNao,
    vi: m.moTa + " Khi nào dùng: " + m.khiNao,
    size: m.mobile ? "390 × 700" : "1024 × 700",
    devices: m.mobile ? ["Mobile", "Web"] : ["Desktop", "Web", "Mobile"],
    edition: 365,
    palette: (m.phamVi === "web"
      ? { red: "#d0161d", white: "#ffffff" }
      : { teal: "#0d9488", white: "#ffffff" }) as Record<string, string>,
    nguon: "365" as const,
    dungCho: m.phamVi,
    tuKhoa: [m.tuKhoa, LOAI[m.loai], PHAM_VI[m.phamVi], ...m.exports].join(" "),
    mau365: m,
  }
})

/* Màu đang chọn cho mẫu nội bộ và mẫu web, nhớ trên trình duyệt này. */
type Chon = Record<DungCho, string>
const KHOA = "thuvien365.mau"
let chon: Chon = { "noi-bo": "kho", web: "auto365" }
try {
  const luu = JSON.parse(localStorage.getItem(KHOA) ?? "{}")
  for (const pv of ["noi-bo", "web"] as const)
    if (MAU_SAC.some((c) => c.id === luu[pv] && c.phamVi === pv)) chon = { ...chon, [pv]: luu[pv] }
} catch {
  /* Không đọc được thì dùng màu mặc định. */
}
const nghe = new Set<() => void>()
export function chonMau(phamVi: DungCho, id: string) {
  chon = { ...chon, [phamVi]: id }
  try {
    localStorage.setItem(KHOA, JSON.stringify(chon))
  } catch {
    /* Chế độ riêng tư: vẫn đổi màu trong phiên này. */
  }
  nghe.forEach((f) => f())
}
export function useMau(phamVi: DungCho) {
  const id = useSyncExternalStore(
    (f) => (nghe.add(f), () => nghe.delete(f)),
    () => chon[phamVi],
  )
  return MAU_SAC.find((c) => c.id === id)!
}

export const taiMau = (m: Mau, mau: MauSac) => (ma[m.id + "/" + mau.id] ?? ma[m.id])()

/** Ba nội dung chép của một mẫu @365/ui, theo màu đang chọn. */
export async function noiDung(m: Mau, mau: MauSac) {
  let html = m.html
  if (!html) {
    const [{ default: Xem }, { renderToStaticMarkup }] = await Promise.all([
      taiMau(m, mau),
      import("react-dom/server"),
    ])
    html = gonHtml(renderToStaticMarkup(createElement(Xem)), m.id) as string
  }
  return {
    react: maReact(m, mau) as string,
    html: maHtml({ ...m, html }, mau) as string,
    ai: lenhAI(m, mau) as string,
  }
}
