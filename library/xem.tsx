import { Component, type ComponentType, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { cssCanNap, MAU_SAC, theoMau } from "./catalog.mjs";
import type { Mau } from "./kieu";

/* Trang con nằm trong iframe: vẽ một mẫu từ đúng đoạn mã sẽ được chép, chỉ nạp CSS mà mẫu khai báo. Địa chỉ: xem.html#<id mẫu>/<id màu>[/the] */

declare const __req: (id: string) => unknown;

class BaoLoi extends Component<{ children: ReactNode }, { loi?: Error }> {
  state: { loi?: Error } = {};
  static getDerivedStateFromError(loi: Error) { return { loi }; }
  render() { return this.state.loi ? <p role="alert">Mẫu này bị lỗi: {this.state.loi.message}</p> : this.props.children; }
}

async function napCss(m: Mau) {
  // App nội bộ có Tailwind, web bán hàng thì không chắc.
  await Promise.all([...(m.phamVi === "noi-bo" ? ["tailwind-mini.css"] : []), ...cssCanNap(m)].map((f: string) => new Promise((xong) => {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = `css/${f}`; l.onload = l.onerror = xong;
    document.head.append(l);
  })));
}

async function ve() {
  const [id, idMau, trongThe] = location.hash.slice(1).split("/");
  const m = window.MAU_DU_LIEU.find((x) => x.id === id);
  const mau = MAU_SAC.find((x) => x.id === idMau);
  if (!m || !mau) return;
  if (trongThe) HTMLElement.prototype.focus = () => {}; // lớp nổi mở sẵn trong thẻ không được cướp con trỏ ở ô tìm của trang ngoài
  await napCss(m);
  for (const [k, v] of Object.entries(mau.vars)) document.documentElement.style.setProperty(k, v);
  document.body.style.cssText = m.phamVi === "web" ? "background: var(--color-surface)" : "";
  const module: { exports: { default?: ComponentType } } = { exports: {} };
  new Function("module", "exports", "require", theoMau(m.js_react, mau))(module, module.exports, __req);
  const Xem = module.exports.default!;
  createRoot(document.getElementById("xem")!).render(
    <main style={m.khung === "trang" ? undefined : m.khung === "noi-dung" ? { padding: innerWidth < 768 ? 12 : innerWidth < 1024 ? 16 : 24 } : { boxSizing: "border-box", minHeight: "100vh", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", alignContent: "center", justifyItems: m.khung === "phai" ? "end" : m.khung === "giua" ? "center" : undefined, padding: 24, maxWidth: 1200, margin: "0 auto" }}>
      <BaoLoi>{m.khung === "trang" ? <Xem /> : <div><Xem /></div>}</BaoLoi>
    </main>,
  );
  if (trongThe && m.moSan) setTimeout(() => document.querySelector<HTMLElement>("#xem button")?.click(), 50);
  // Khung hệ thống mở/thu menu bằng shell.js, file này tìm .ui-shell ngay khi chạy nên nạp sau khi vẽ xong.
  if (m.css.includes("shell.css")) setTimeout(() => { const s = document.createElement("script"); s.src = "shell.js"; document.body.append(s); }, 50);
}

// Link ví dụ (href="#...") không được đổi địa chỉ của khung xem thử; link ra ngoài và số điện thoại cũng không mở.
document.addEventListener("click", (e) => { if ((e.target as Element).closest?.("a[href]")) e.preventDefault(); });
void ve();
