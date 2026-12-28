import license from "../LICENSE?raw"
import registry from "./registry.json"
import { lazy, type ComponentType } from "react"
import taxonomy from "./taxonomy.json"
import {
  features365,
  kinds365,
  muc365,
  mucMoi,
  themes365,
  type DungCho,
  type Mau,
  type TrangThai,
} from "./365/mau"
import deXuat from "./365/de-xuat.json"

// Bộ test gốc của Fragma chạy với VITE_CHI_FRAGMA=1: chỉ còn 195 mẫu như bản gốc.
const them365 = !import.meta.env.VITE_CHI_FRAGMA

export type Part = keyof typeof taxonomy.parts
export type Theme = keyof typeof taxonomy.themes | keyof typeof themes365
export type Kind = keyof typeof taxonomy.kinds | keyof typeof kinds365
export type Feature = keyof typeof taxonomy.features | keyof typeof features365
export type Color = keyof typeof taxonomy.colors
export const { parts, colors } = taxonomy
export const themes = (them365 ? { ...themes365, ...taxonomy.themes } : taxonomy.themes) as Record<
  Theme,
  { en: string; vi: string }
>
export const kinds = (them365 ? { ...taxonomy.kinds, ...kinds365 } : taxonomy.kinds) as Record<
  Kind,
  { part: string; en: string; vi: string }
>
export const features = (
  them365 ? { ...taxonomy.features, ...features365 } : taxonomy.features
) as Record<Feature, { part: string; en: string; vi: string }>

const views = import.meta.glob<
  ComponentType<{
    startSignedIn?: boolean
    onSearch?: (query: string) => void
    paused?: boolean
    speed?: number
    bend?: number
    bounce?: number
    intensity?: number
    wordmark?: string
  }>
>(["./pieces/*.tsx", "./365/pieces/*.tsx"], { import: "default" })
const sources = import.meta.glob<string>(["./pieces/*.tsx", "./365/pieces/*.tsx"], {
  query: "?raw",
  import: "default",
})
type Them = {
  nguon: "365" | "fragma"
  dungCho?: DungCho
  tuKhoa?: string
  mau365?: Mau
  deXuat?: boolean
  tu?: string
  nguonMau?: string
  lo?: number
  /** Cả trang hoặc cụm lớn: ô ở lưới hiện phần đại diện ở khổ điện thoại, chỉ để xem. */
  trang?: boolean
  the?: Record<string, unknown>
  /** Như `the` nhưng cho bản mở to. */
  rong?: Record<string, unknown>
  trangThai?: TrangThai[]
}
// Mẫu 365 dựng theo thư viện khác Fragma: giấy phép MIT, dòng bản quyền của thư viện đó.
const THU_VIEN: Record<string, { banQuyen: string; link: string }> = {
  "shadcn-ui": {
    banQuyen: "Copyright (c) 2023 shadcn",
    link: "https://github.com/shadcn-ui/ui, commit b37b8de86a",
  },
  hyperui: {
    banQuyen: "Copyright (c) Mark Mead",
    link: "https://github.com/markmead/hyperui, commit 9c22b89476",
  },
  bagisto: {
    banQuyen: "Copyright 2010-2025, Webkul Software",
    link: "https://github.com/bagisto/bagisto, commit fbb3bae4f2",
  },
  merakiui: {
    banQuyen: "Copyright (c) 2021 Khatab Wedaa",
    link: "https://github.com/merakiuilabs/merakiui, commit fe0472efe9",
  },
  "shadcn-admin": {
    banQuyen: "Copyright (c) 2024 Sat Naing",
    link: "https://github.com/satnaing/shadcn-admin, commit de00d9aecf",
  },
}
const file = (p: { id: string; nguon?: string }) =>
  (p.nguon === "365" ? "./365/pieces/" : "./pieces/") + p.id + ".tsx"
const fragma = registry.map((entry) => {
  const load = views[file(entry)]
  return {
    ...entry,
    palette: entry.palette as Partial<Record<Color, string>>,
    features: entry.features as Feature[],
    part: entry.part as Part,
    kind: entry.kind as Kind,
    themes: entry.themes as Theme[],
    slug: entry.name.toLowerCase().replaceAll(" ", "-"),
    View: lazy(async () => ({ default: await load() })),
    nguon: "fragma",
    deXuat: them365 && deXuat.includes(entry.id),
  } as const
})
type Goc = Omit<(typeof fragma)[number], keyof Them>
export type Piece = Goc & Them
export const pieces: Piece[] = [
  ...(them365
    ? ([
        ...mucMoi.map((m) => ({
          ...m,
          View: lazy(async () => ({ default: await views[file(m)]() })),
        })),
        ...muc365,
      ] as unknown as Piece[])
    : []),
  ...(fragma as unknown as Piece[]),
]
export async function loadPiece(piece: Piece) {
  // Mã của mẫu @365/ui đổi theo màu nên Detail tự lấy (365/mau.ts).
  if (piece.mau365) return { ...piece, source: "" }
  const raw = await sources[file(piece)]()
  let source = raw
  if (raw.includes("../fx/Snowfall")) {
    const { default: snow } = await import("./fx/Snowfall.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/Snowfall["']$/m, () => snow)
  }
  if (raw.includes("../fx/Observatory")) {
    const { default: sky } = await import("./fx/Observatory.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/Observatory["']$/m, () => sky)
  }
  if (raw.includes("../fx/DemoCode")) {
    const { default: helper } = await import("./fx/DemoCode.tsx?raw")
    source = source.replace(/^import .* from ["']\.\.\/fx\/DemoCode["']$/m, () => helper)
  }
  if (raw.includes("../fx/Optic")) {
    const { default: optic } = await import("./fx/Optic.tsx?raw")
    source = source.replace(/import \{ Optic \} from ["']\.\.\/fx\/Optic["']/, () => optic)
  }
  if (raw.includes("../fx/Surface")) {
    const { default: surface } = await import("./fx/Surface.tsx?raw")
    source = source.replace(/import \{ Surface \} from ["']\.\.\/fx\/Surface["']/, () => surface)
  }
  source = source.replace(
    /\/images\/([\w-]+)\.webp/g,
    "https://images.unsplash.com/photo-$1?w=900&q=85&fit=crop&fm=jpg",
  )
  if (raw.includes("../hieu-ung")) {
    const { default: hieuUng } = await import("./365/hieu-ung.ts?raw")
    source = source.replace(/^import .* from ["']\.\.\/hieu-ung["']$/m, () => hieuUng.trim())
  }
  // Mẫu 365 tự vẽ, không dựng từ thư viện nào.
  if (piece.nguon === "365" && !piece.tu && !piece.nguonMau)
    return {
      ...piece,
      source:
        "/* Mẫu của 365. Chép kèm thư mục public/tet: hình tự vẽ và phông Phudu (SIL OFL 1.1, xem PHUDU-OFL.txt). */\n" +
        source.replaceAll("\r\n", "\n"),
    }
  const [ten, mau] = piece.nguonMau?.split(": ") ?? []
  const goc = THU_VIEN[ten]
  const notice = goc ? license.replace(/^Copyright .*$/m, goc.banQuyen) : license
  const link = goc?.link ?? "https://github.com/minh-kendo25/Fragma-UI, commit 07b1b1a"
  const withNotice = (text: string) =>
    (
      "/*\n" +
      notice.trim() +
      "\n\nNguồn: " +
      link +
      ", mẫu " +
      (mau ?? piece.tu ?? piece.id) +
      "\n*/\n" +
      text
    ).replaceAll("\r\n", "\n")
  return { ...piece, source: withNotice(source) }
}
export type LoadedPiece = Awaited<ReturnType<typeof loadPiece>>
