import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import {
  Bell,
  ChartColumn,
  ClipboardList,
  House,
  Package,
  PanelLeft,
  Settings,
  Truck,
  Users,
  X,
} from "lucide-react"

export type MucMenu = { ten: string; icon: ComponentType; href: string; so?: number }
const MENU: { nhom: string; muc: MucMenu[] }[] = [
  {
    nhom: "Kho hàng",
    muc: [
      { ten: "Tổng quan", icon: House, href: "#tong-quan" },
      { ten: "Phiếu nhập", icon: ClipboardList, href: "#phieu-nhap", so: 12 },
      { ten: "Phiếu xuất", icon: Truck, href: "#phieu-xuat" },
      { ten: "Tồn kho", icon: Package, href: "#ton-kho" },
    ],
  },
  {
    nhom: "Quản lý",
    muc: [
      { ten: "Khách hàng", icon: Users, href: "#khach" },
      { ten: "Báo cáo", icon: ChartColumn, href: "#bao-cao" },
      { ten: "Cài đặt", icon: Settings, href: "#cai-dat" },
    ],
  },
]

/** Menu trái, thanh trên và phần nội dung. Máy tính thu menu còn icon, màn hình hẹp mở menu thành ngăn kéo. */
export default function KhungUngDung({
  ten = "Kho",
  menu = MENU,
  dang = "#tong-quan",
  children,
}: { ten?: string; menu?: typeof MENU; dang?: string; children?: ReactNode } = {}) {
  const [gon, thu] = useState(false)
  const [mo, datMo] = useState(false)
  const [o, den] = useState(dang)
  const nut = useRef<HTMLButtonElement>(null)
  const ben = useRef<HTMLElement>(null)
  const goc = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (mo) ben.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true })
  }, [mo])
  function dong() {
    if (!mo) return
    datMo(false)
    nut.current?.focus({ preventScroll: true })
  }
  const hien = menu.flatMap((n) => n.muc).find((m) => m.href === o)
  return (
    <div
      className="t365-khung-app"
      ref={goc}
      data-gon={gon}
      data-mo={mo}
      onKeyDown={(e) => {
        if (!mo) return
        if (e.key === "Escape") {
          e.preventDefault()
          e.stopPropagation()
          dong()
        } else if (e.key === "Tab") {
          const ds = [...ben.current!.querySelectorAll<HTMLElement>("button, a")]
          const bien = e.shiftKey ? ds[0] : ds[ds.length - 1]
          if (document.activeElement !== bien) return
          e.preventDefault()
          ;(e.shiftKey ? ds[ds.length - 1] : ds[0]).focus()
        }
      }}
    >
      <div className="khung-app">
        <div className="phu-toi" onClick={dong} />
        <aside ref={ben}>
          <div className="hieu">
            <i aria-hidden="true">{ten[0]}</i>
            <b>{ten}</b>
            <button type="button" aria-label="Đóng menu" onClick={dong}>
              <X />
            </button>
          </div>
          <nav aria-label="Menu chính">
            {menu.map((n) => (
              <div key={n.nhom}>
                <p>{n.nhom}</p>
                <ul>
                  {n.muc.map(({ ten, icon: Icon, href, so }) => (
                    <li key={href}>
                      <a
                        href={href}
                        title={gon ? ten : undefined}
                        aria-current={href === o ? "page" : undefined}
                        onClick={(e) => {
                          // Trong app thật: bỏ đoạn này, để link chuyển trang.
                          e.preventDefault()
                          den(href)
                          dong()
                        }}
                      >
                        <Icon />
                        <span>{ten}</span>
                        {!!so && <em>{so}</em>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <div className="chinh">
          <header>
            <button
              type="button"
              ref={nut}
              aria-label="Mở hoặc thu menu"
              onClick={() => (goc.current!.clientWidth < 768 ? datMo(true) : thu(!gon))}
            >
              <PanelLeft />
            </button>
            <h1>{hien?.ten}</h1>
            <button type="button" aria-label="Thông báo, 3 tin chưa đọc" className="chuong">
              <Bell />
            </button>
            <i aria-hidden="true">NA</i>
          </header>
          <main>
            {children ?? (
              <>
                <dl>
                  {[
                    ["Phiếu chờ duyệt", "12"],
                    ["Phiếu xuất hôm nay", "18"],
                    ["Mặt hàng sắp hết", "23"],
                  ].map(([a, b]) => (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="viec">
                  {[
                    "PN-1024, Vật tư Minh An",
                    "PN-1023, Phụ tùng Hải Đăng",
                    "PN-1022, Thiết bị Tân Phú",
                  ].map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            )}
          </main>
        </div>
      </div>
      <style>{`

.t365-khung-app {
  --chinh: var(--color-primary,#0d9488);
  --dam: var(--color-primary-hover,#0f766e);
  --nhat: var(--color-primary-soft,#f0fdfa);
  --tren: var(--color-primary-fg,#ffffff);
  --nut: color-mix(in srgb, var(--chinh) 85%, black);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --the: var(--color-surface,#ffffff);
  --mo: var(--color-surface-muted,#eaf2f2);
  --vien: var(--color-border,#dfe9ea);
  --vien-o: var(--color-border-strong,#c5d6d8);
  --do: var(--color-danger-hover,#b91c1c);
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--color-canvas,#f3f8f8);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  text-align: left;
  &, & *, & *::before, & *::after { box-sizing: border-box; }
  & h2, & h3, & p, & ul, & dl, & dd, & fieldset { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button, & input, & select, & textarea { margin: 0; color: inherit; font: inherit; }
  & button { padding: 0; border: 0; background: none; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & svg { flex: none; width: 16px; height: 16px; }
  & :focus-visible { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 1px; }
  --toi: var(--color-nav,#0c2b2f);
  height: 100%;
  min-height: 440px;
  & .khung-app { position: relative; display: flex; height: 100%; min-height: inherit; overflow: hidden; }
  & button { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 12px; }
  & i { display: grid; flex: none; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: var(--nut); color: var(--tren); font-size: 13px; font-style: normal; font-weight: 600; }
  & aside { display: flex; flex: none; flex-direction: column; width: 224px; background: var(--toi); color: #ffffff; transition: width .2s; }
  & aside :focus-visible { outline-color: #ffffff; outline-offset: -3px; }
  & .hieu { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 16px; }
  & .hieu b { flex: 1; font-size: 16px; font-weight: 600; }
  & .hieu button { display: none; margin-right: -12px; }
  & nav { flex: 1; min-height: 0; padding: 0 8px 16px; overflow: hidden auto; }
  & nav p { padding: 12px 12px 4px; color: #ffffffb3; font-size: 12px; white-space: nowrap; }
  & nav a { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 12px; border-radius: 8px; color: #ffffffd9; white-space: nowrap; }
  & nav a:hover { background: #ffffff14; color: #ffffff; }
  & nav [aria-current="page"] { background: #ffffff24; color: #ffffff; font-weight: 600; }
  & nav svg { width: 18px; height: 18px; }
  & nav span { flex: 1; }
  & em { padding: 0 8px; border-radius: 99px; background: #ffffff26; color: #ffffff; font-size: 12px; font-style: normal; font-weight: 600; line-height: 20px; }
  & .chinh { display: flex; flex: 1; flex-direction: column; min-width: 0; }
  & header { display: flex; flex: none; align-items: center; gap: 4px; height: 56px; padding: 0 16px 0 8px; border-bottom: 1px solid var(--vien); background: var(--the); }
  & header button { color: var(--phu); }
  & header button:hover { background: var(--mo); color: var(--chu); }
  & header svg { width: 18px; height: 18px; }
  & header i { margin-left: 4px; border-radius: 50%; background: var(--nhat); color: var(--dam); }
  & h1 { flex: 1; min-width: 0; margin: 0; overflow: hidden; color: inherit; font: inherit; font-size: 16px; font-weight: 600; letter-spacing: 0; text-overflow: ellipsis; white-space: nowrap; }
  & .chuong { position: relative; }
  & .chuong::after { content: ""; position: absolute; top: 11px; right: 11px; width: 8px; height: 8px; border: 1px solid var(--the); border-radius: 50%; background: var(--color-danger,#dc2626); }
  & main { flex: 1; min-height: 0; padding: 16px; overflow-y: auto; }
  & dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  & dl div, & .viec { border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & dl div { padding: 12px 16px; }
  & dt { color: var(--phu); font-size: 13px; }
  & dd { font-size: 24px; font-weight: 600; line-height: 32px; }
  & .viec { margin-top: 12px; }
  & .viec li { padding: 12px 16px; }
  & .viec li + li { border-top: 1px solid var(--vien); }
  & .phu-toi { display: none; }
  @container (min-width: 768px) {
    &[data-gon="true"] aside { width: 60px; }
    &[data-gon="true"] :is(.hieu b, nav p, nav span, em) { display: none; }
    &[data-gon="true"] .hieu { padding: 0 14px; }
    &[data-gon="true"] nav a { justify-content: center; padding: 0; }
  }
  @container (max-width: 767px) {
    aside { position: absolute; inset: 0 auto 0 0; z-index: 60; width: min(280px, 85%); visibility: hidden; translate: -100% 0; transition: translate .2s, visibility .2s; }
    .phu-toi { position: absolute; inset: 0; z-index: 59; background: var(--color-overlay,#0c2b2f85); }
    .hieu button { display: grid; }
    nav a { min-height: 44px; }
    dl { grid-template-columns: minmax(0, 1fr); gap: 8px; }
    dl div { display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; }
    dt { font-size: 14px; }
  }
  &[data-mo="true"] aside { visibility: visible; translate: 0 0; }
  &[data-mo="true"] .phu-toi { display: block; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-khung-app * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
