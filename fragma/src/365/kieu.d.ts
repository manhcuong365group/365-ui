declare module "virtual:css-365" {
  const css: Record<string, string>
  export default css
}
declare module "virtual:ma-365" {
  import type { ComponentType } from "react"
  const ma: Record<string, () => Promise<{ default: ComponentType }>>
  export default ma
}
