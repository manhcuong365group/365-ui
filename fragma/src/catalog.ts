import license from "../LICENSE?raw"
import registry from "./registry.json"
import { lazy, type ComponentType } from "react"
import taxonomy from "./taxonomy.json"

export type Part = keyof typeof taxonomy.parts
export type Theme = keyof typeof taxonomy.themes
export type Kind = keyof typeof taxonomy.kinds
export type Feature = keyof typeof taxonomy.features
export type Color = keyof typeof taxonomy.colors
export const { parts, themes, kinds, features, colors } = taxonomy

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
>("./pieces/*.tsx", { import: "default" })
const sources = import.meta.glob<string>("./pieces/*.tsx", {
  query: "?raw",
  import: "default",
})
const rustSources = import.meta.glob<string>("../rust/src/*.rs", {
  query: "?raw",
  import: "default",
})
export const pieces = registry.map((entry) => {
  const load = views["./pieces/" + entry.id + ".tsx"]
  return {
    ...entry,
    palette: entry.palette as Partial<Record<Color, string>>,
    features: entry.features as Feature[],
    part: entry.part as Part,
    kind: entry.kind as Kind,
    themes: entry.themes as Theme[],
    slug: entry.name.toLowerCase().replaceAll(" ", "-"),
    View: lazy(async () => ({ default: await load() })),
  }
})
export type Piece = (typeof pieces)[number]
export async function loadPiece(piece: Piece) {
  const [raw, rustSource] = await Promise.all([
    sources["./pieces/" + piece.id + ".tsx"](),
    piece.rust ? rustSources["../rust/src/" + piece.rust]() : undefined,
  ])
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
  const withNotice = (text: string) =>
    ("/*\n" + license.trim() + "\n*/\n" + text).replaceAll("\r\n", "\n")
  return { ...piece, source: withNotice(source), rustSource: rustSource && withNotice(rustSource) }
}
export type LoadedPiece = Awaited<ReturnType<typeof loadPiece>>
