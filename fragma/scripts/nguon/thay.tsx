// Thay cho Next.js và Storybook: mẫu chỉ mượn vài hàm nhỏ, không cần cài cả bộ.
import type { ComponentProps } from "react"
export default function The({ href, src, fill, priority, ...p }: Record<string, unknown>) {
  if (src === undefined) return <a href={String(href ?? "#")} {...(p as ComponentProps<"a">)} />
  const url = typeof src === "object" ? (src as { src: string }).src : String(src)
  const phu = fill
    ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" }
    : undefined
  return (
    <img src={url} {...(p as ComponentProps<"img">)} style={{ ...phu, ...(p.style as object) }} />
  )
}
const chu = () => ({ className: "", style: {}, variable: "" })
export const Vazirmatn = chu
export const Geist = chu
export const Geist_Mono = chu
export const Inter = chu
export const fn = () => () => {}
export const useArgs = () => [{}, () => {}, () => {}]
export const expect = () => ({})
export const userEvent = {}
export const within = () => ({})
