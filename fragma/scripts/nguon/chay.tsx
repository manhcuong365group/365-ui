// Chạy mẫu React của các bộ mở trong khung kín: đọc tên mẫu trên thẻ <html>, tải đúng mẫu đó rồi vẽ.
import { Component, Fragment, createElement, type ComponentType, type ReactNode } from "react"
import { createRoot } from "react-dom/client"

type Mau = [ten: string, nap: () => Promise<Record<string, unknown>>]
type Ve = [ten: string, ve: ComponentType]
type Story = { render?: ComponentType<object>; args?: object; component?: ComponentType<object> }

const laHam = (x: unknown): x is ComponentType<object> =>
  typeof x === "function" || (!!x && typeof x === "object" && "$$typeof" in x)

/** Một tệp ví dụ có thể xuất một thành phần hoặc nhiều story. */
function tach(ten: string, m: Record<string, unknown>): Ve[] {
  const goc = m.default as Story | undefined
  if (laHam(goc)) return [[ten, () => createElement(goc, (m.props as object) ?? {})]]
  const ten1 = Object.keys(m).filter(
    (k) => /^[A-Z]/.test(k) && !/^(Chromatic|Cypress)/.test(k) && m[k],
  )
  // Không có meta của Storybook: tệp chỉ xuất một thành phần.
  const ds = goc ? ten1 : ten1.filter((k) => laHam(m[k])).slice(0, 1)
  return ds.flatMap((k): Ve[] => {
    const s = m[k] as Story
    const args = { ...goc?.args, ...s.args }
    const C = laHam(s) ? s : (s.render ?? goc?.render ?? goc?.component)
    return C ? [[goc ? k : ten, () => createElement(C, args)]] : []
  })
}

class Chan extends Component<{ ten: string; children: ReactNode }, { loi?: string }> {
  state: { loi?: string } = {}
  static getDerivedStateFromError = (e: unknown) => ({ loi: String(e) })
  render() {
    return this.state.loi ? <p data-hong={this.props.ten}>{this.state.loi}</p> : this.props.children
  }
}

export async function chay(
  kho: Record<string, () => Promise<{ default: Mau[] }>>,
  Boc: ComponentType<{ children: ReactNode }> = Fragment as never,
) {
  const { mau, the } = document.documentElement.dataset
  const goc = document.getElementById("goc")!
  try {
    const { default: ds } = await kho[mau!]!()
    const ve: Ve[] = []
    // Trong ô lưới chỉ cần ví dụ đầu.
    for (const [ten, nap] of the === "1" ? ds.slice(0, 1) : ds) ve.push(...tach(ten, await nap()))
    const hien = the === "1" ? ve.slice(0, 1) : ve
    if (!hien.length) throw new Error("Tệp không xuất thành phần nào")
    createRoot(goc).render(
      hien.map(([ten, Ve], i) => (
        <section key={i}>
          {hien.length > 1 && <p className="ten-vi-du">{ten}</p>}
          <Chan ten={ten}>
            <Boc>
              <Ve />
            </Boc>
          </Chan>
        </section>
      )),
    )
    requestAnimationFrame(() => (document.documentElement.dataset.xong = "1"))
  } catch (e) {
    console.error(e)
    goc.innerHTML = '<p data-hong="tai"></p>'
    goc.firstElementChild!.textContent = String(e)
  }
}
