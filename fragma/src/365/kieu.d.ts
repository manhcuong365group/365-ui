declare module "virtual:css-365" {
  const css: Record<string, string>
  export default css
}
declare module "virtual:nguon" {
  export type Bo = {
    id: string
    ten: string
    so: number
    repo: string
    commit: string
    giayPhep: string
    banQuyen: string
  }
  export const BO: Bo[]
}
declare module "virtual:ma-365" {
  import type { ComponentType } from "react"
  const ma: Record<string, () => Promise<{ default: ComponentType }>>
  export default ma
}
