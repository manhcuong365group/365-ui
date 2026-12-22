import type { LoadedPiece as Piece } from "./catalog"

export const platforms = [
  "React + TypeScript",
  "Vue 3",
  "Svelte",
  "HTML + CSS + JS",
  "Flutter",
  "React Native",
  "SwiftUI",
  "Kotlin Compose",
  "Rust · Dioxus 0.7",
  "Tauri + React",
  "C# WPF",
  "Qt Quick",
]
export const defaults = {
  speed: 1,
  frost: 16,
  bend: 32,
  intensity: 1,
  wordmark: "Fragma",
  accent: "",
  bounce: 0.82,
  stiffness: 210,
  damping: 20,
  spring: false,
}
export type Settings = typeof defaults

// Sample a damped unit-mass oscillator for CSS linear(). Pin both endpoints.
export function springCurve({ stiffness, damping }: Settings) {
  const points = [0]
  let x = 0,
    v = 0
  for (let i = 1; i <= 50; i++) {
    for (let j = 0; j < 5; j++) {
      v += (stiffness * (1 - x) - damping * v) / 250
      x += v / 250
    }
    points.push(i === 50 ? 1 : Number(x.toFixed(4)))
  }
  return "linear(" + points.join(",") + ")"
}
export function controls(piece: Piece) {
  const src = piece.source
  return {
    accent: src.match(/var\(--fg-accent,(#[\da-f]{6})\)/i)?.[1],
    rate:
      piece.id === "ReedGlass" || src.includes("--fg-rate") || src.includes("function Surface("),
    bend: src.includes("function Optic("),
    frost: src.includes("--fg-frost"),
    intensity: src.includes("function Surface("),
    curve: src.includes("--fg-curve"),
    bounce: piece.id === "GravityWell",
  }
}
export function tuned(piece: Piece, settings: Settings) {
  const { speed, accent, bounce, spring } = settings
  let src = piece.source.replaceAll(
    "var(--fg-frost,16px)",
    "var(--fg-frost," + settings.frost + "px)",
  )
  if (settings.bend !== 32) src = src.replace(/\b(power|bend)\s*=\s*32\b/g, "$1 = " + settings.bend)
  if (settings.intensity !== 1)
    src = src.replace(/\bintensity\s*=\s*1\b/, "intensity = " + settings.intensity)
  if (speed !== 1) {
    src = src
      .replaceAll("var(--fg-rate,1)", "var(--fg-rate," + speed + ")")
      .replace(/\bspeed\s*=\s*1\b/, "speed = " + speed)
  }
  if (bounce !== defaults.bounce) src = src.replace(/\bbounce\s*=\s*0?\.82/, "bounce = " + bounce)
  if (accent)
    src = src.replace(/var\(--fg-accent,#[\da-f]{6}\)/gi, "var(--fg-accent," + accent + ")")
  if (spring)
    src = src.replace(
      /var\(--fg-curve,cubic-bezier\([^)]*\)\)/g,
      "var(--fg-curve," + springCurve(settings) + ")",
    )
  if (piece.id === "SignalFlag")
    src = src.replace(
      /wordmark\s*=\s*"Fragma"/,
      () => "wordmark = " + JSON.stringify(settings.wordmark),
    )
  return src
}
export function design(piece: Piece, settings: Settings, vi: boolean) {
  const source = tuned(piece, settings)
  const { accent, curve, bounce, rate } = controls(piece)
  const palette = [...new Set(source.match(/#[0-9a-f]{3,8}\b/gi))].slice(0, 8)
  const timing = [
    ...new Set(
      Array.from(
        source.matchAll(/(\d*\.?\d+)s\b/g),
        (m) => Math.round((Number(m[1]) * 1000) / settings.speed) + "ms",
      ),
    ),
  ].slice(0, 7)
  const dimensions = [
    ...new Set(
      Array.from(
        source.matchAll(/(?:padding|gap|border-radius)\s*:\s*([\d.]+px(?: [\d.]+px)*)/g),
        (m) => m[0],
      ),
    ),
  ].slice(0, 8)
  return {
    name: piece.name,
    devices: piece.devices,
    reference: piece.size,
    behavior: vi ? piece.vi : piece.behavior,
    palette,
    dimensions,
    ...(accent ? { accent: settings.accent || accent } : {}),
    ...(controls(piece).bend ? { refraction: settings.bend } : {}),
    ...(controls(piece).frost ? { glassBlur: settings.frost + "px" } : {}),
    ...(rate ? { speed: settings.speed } : {}),
    ...(controls(piece).intensity ? { pointerGain: settings.intensity } : {}),
    ...(piece.id === "SignalFlag" ? { wordmark: settings.wordmark } : {}),
    ...(timing.length ? { timing } : {}),
    ...(curve
      ? {
          easing: settings.spring
            ? { stiffness: settings.stiffness, damping: settings.damping }
            : source.match(/cubic-bezier\([^)]+\)/)?.[0],
        }
      : {}),
    ...(bounce ? { restitution: settings.bounce } : {}),
  }
}

export const options = [
  ["Layout", "Bố cục"],
  ["Motion", "Chuyển động"],
  ["Accessibility", "Trợ năng"],
  ["Integration", "Tích hợp"],
]
export function prompt(
  piece: Piece,
  settings: Settings,
  vi: boolean,
  stack: string,
  include: boolean[],
  reference = false,
) {
  const spec = design(piece, settings, vi)
  const lines = [
    vi
      ? "Tạo " + piece.name + " bằng " + stack + " trong dự án hiện tại."
      : "Implement " + piece.name + " in " + stack + " in my current project.",
    spec.behavior,
    spec.wordmark !== undefined &&
      (vi ? "Chữ trên cờ " : "Flag text ") + JSON.stringify(spec.wordmark),
    include[0] &&
      [
        spec.devices.join(" / "),
        spec.reference,
        spec.dimensions.join(" · "),
        spec.palette.join(" "),
        spec.refraction !== undefined && (vi ? "Khúc xạ " : "Refraction ") + spec.refraction,
        spec.glassBlur && (vi ? "Độ mờ kính " : "Glass blur ") + spec.glassBlur,
        spec.accent && "Accent " + spec.accent,
      ]
        .filter(Boolean)
        .join("\n"),
    include[1] &&
      [
        vi ? "Tôn trọng chế độ giảm chuyển động." : "Respect reduced motion.",
        spec.speed && spec.speed + "×",
        spec.pointerGain !== undefined && (vi ? "Độ nhạy " : "Pointer gain ") + spec.pointerGain,
        spec.timing?.join(" / "),
        spec.easing && JSON.stringify(spec.easing),
        spec.restitution && "Restitution " + spec.restitution,
      ]
        .filter(Boolean)
        .join(" "),
    include[2] &&
      (vi
        ? "Hỗ trợ cảm ứng, bàn phím và trình đọc màn hình. Giữ viền tiêu điểm, nhãn rõ ràng và thứ tự Tab hợp lý."
        : "Support touch, keyboard and screen readers. Preserve visible focus, meaningful labels and a logical tab order."),
    include[3] &&
      (vi
        ? "Dùng dữ liệu và điều hướng sẵn có. Trả về mã chạy được, cách cài đặt và ví dụ tích hợp. Kiểm tra ở 360, 768 và 1280px."
        : "Use existing data and navigation. Return runnable code, setup steps and an integration example. Check widths of 360, 768 and 1280px."),
  ]
  if (reference)
    lines.push(
      vi
        ? "Dùng mã React sau để tham khảo trạng thái, props và tương tác. Viết đầu ra bằng " +
            stack +
            "."
        : "Use this React reference for state, props and interactions. Write the result in " +
            stack +
            ".",
      "```tsx\n" + tuned(piece, settings) + "\n```",
    )
  return lines.filter(Boolean).join("\n\n")
}
export function download(name: string, data: string) {
  const url = URL.createObjectURL(new Blob([data], { type: "text/plain;charset=utf-8" }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
