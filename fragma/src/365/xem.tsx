import { Component, type ReactNode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import css from "virtual:css-365"
import shell from "../../../shell.js?raw"
import { cssCanNap, MAU, MAU_SAC, taiMau } from "./mau"

/* Trang con trong iframe: vẽ một mẫu @365/ui với đúng CSS mẫu đó khai báo. Địa chỉ: xem365.html#<id mẫu>/<id màu>[/the] */

class BaoLoi extends Component<{ children: ReactNode }, { loi?: Error }> {
  state: { loi?: Error } = {}
  static getDerivedStateFromError(loi: Error) {
    return { loi }
  }
  render() {
    return this.state.loi ? (
      <p role="alert">Mẫu này bị lỗi: {this.state.loi.message}</p>
    ) : (
      this.props.children
    )
  }
}

async function ve() {
  const [id, idMau, trongThe] = location.hash.slice(1).split("/")
  const m = MAU.find((x) => x.id === id)
  const mau = MAU_SAC.find((x) => x.id === idMau)
  if (!m || !mau) return
  // Lớp nổi mở sẵn trong thẻ không được cướp con trỏ ở ô tìm của trang ngoài.
  if (trongThe) HTMLElement.prototype.focus = () => {}
  // App nội bộ có Tailwind, web bán hàng thì không chắc.
  for (const f of [...(m.phamVi === "noi-bo" ? ["tailwind-mini.css"] : []), ...cssCanNap(m)]) {
    const the = document.createElement("style")
    the.textContent = css[f]
    document.head.append(the)
  }
  for (const [k, v] of Object.entries(mau.vars)) document.documentElement.style.setProperty(k, v)
  document.documentElement.style.setProperty("--font-inter", '"Inter Variable"')
  if (m.phamVi === "web") document.body.style.background = "var(--color-surface)"
  if (trongThe) document.documentElement.style.scrollbarWidth = "none"
  const { default: Xem } = await taiMau(m, mau)
  const rong = innerWidth
  const kieu =
    m.khung === "trang"
      ? undefined
      : m.khung === "noi-dung"
        ? { padding: rong < 768 ? 12 : rong < 1024 ? 16 : 24 }
        : {
            boxSizing: "border-box" as const,
            minHeight: "100vh",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            alignContent: "center",
            justifyItems: m.khung === "phai" ? "end" : m.khung === "giua" ? "center" : undefined,
            padding: 24,
            maxWidth: 1200,
            margin: "0 auto",
          }
  createRoot(document.getElementById("xem")!).render(
    <main style={kieu}>
      <BaoLoi>
        {m.khung === "trang" ? (
          <Xem />
        ) : (
          <div>
            <Xem />
          </div>
        )}
      </BaoLoi>
    </main>,
  )
  if (trongThe && m.moSan)
    setTimeout(() => document.querySelector<HTMLElement>("#xem button")?.click(), 50)
  // shell.js tìm .ui-shell ngay khi chạy nên nạp sau khi vẽ xong.
  if (m.css.includes("shell.css"))
    setTimeout(() => {
      const js = document.createElement("script")
      js.textContent = shell
      document.body.append(js)
    }, 50)
}

// Link ví dụ không được đổi địa chỉ khung xem thử, cũng không mở trang ngoài hay gọi điện.
document.addEventListener("click", (e) => {
  if ((e.target as Element).closest?.("a[href]")) e.preventDefault()
})
void ve()
