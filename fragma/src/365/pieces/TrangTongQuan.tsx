import { useState, type ComponentType } from "react"
import {
  ArrowRight,
  CalendarClock,
  ChartColumn,
  CircleCheck,
  ClipboardList,
  LayoutDashboard,
  TriangleAlert,
  Wallet,
} from "lucide-react"

type So = { ten: string; so: string; phu: string; icon: ComponentType; href: string }
type Viec = { ten: string; phu: string; href: string; gap?: boolean }
// Dữ liệu mẫu, mọi con số đều là ví dụ.
const SO: So[] = [
  { ten: "Phiếu hôm nay", so: "18", phu: "Hôm qua 15", icon: ClipboardList, href: "/phieu" },
  { ten: "Chờ duyệt", so: "4", phu: "Lâu nhất 2 giờ", icon: CalendarClock, href: "/phieu?tt=cho" },
  { ten: "Đã xong", so: "11", phu: "Trong 18 phiếu", icon: CircleCheck, href: "/phieu?tt=xong" },
  {
    ten: "Đã thu",
    so: "86.400.000 đ",
    phu: "Còn thu 12.500.000 đ",
    icon: Wallet,
    href: "/thu-chi",
  },
]
const NGAY = [
  { ten: "T2", so: 12 },
  { ten: "T3", so: 16 },
  { ten: "T4", so: 9 },
  { ten: "T5", so: 21 },
  { ten: "T6", so: 19 },
  { ten: "T7", so: 24 },
  { ten: "CN", so: 6 },
]
const VIEC: Viec[] = [
  {
    ten: "PV-1042 chờ duyệt",
    phu: "Khách mẫu A, hẹn giao 16:00",
    href: "/phieu/PV-1042",
    gap: true,
  },
  { ten: "PV-1039 thiếu ảnh nghiệm thu", phu: "Khách mẫu D", href: "/phieu/PV-1039", gap: true },
  { ten: "Kho mẫu sắp hết phim sườn", phu: "Còn 2 cuộn", href: "/kho" },
  { ten: "3 phiếu hẹn giao chiều nay", phu: "Từ 14:00 đến 17:00", href: "/lich" },
]

/** Trang tổng quan: bốn con số, việc cần làm ngay và số phiếu bảy ngày. Biểu đồ có bảng số cho người không xem được cột. */
export default function TrangTongQuan({
  tieuDe = "Tổng quan",
  ngay = "Thứ Ba, 22/12/2026",
  so = SO,
  viec = VIEC,
  bayNgay = NGAY,
}: {
  tieuDe?: string
  ngay?: string
  so?: So[]
  viec?: Viec[]
  bayNgay?: { ten: string; so: number }[]
} = {}) {
  const [bang, xem] = useState(false)
  const lon = Math.max(1, ...bayNgay.map((n) => n.so))
  return (
    <div className="t365-tong-quan">
      <header>
        <h1>
          <LayoutDashboard />
          {tieuDe}
        </h1>
        <p>{ngay}, dữ liệu mẫu</p>
      </header>
      <ul className="so">
        {so.map(({ ten, so: n, phu, icon: Icon, href }) => (
          <li key={ten} className="khung">
            <h2>
              <Icon />
              <a href={href}>{ten}</a>
            </h2>
            <b>{n}</b>
            <p>{phu}</p>
          </li>
        ))}
      </ul>
      <div className="cot">
        <section className="khung">
          <div className="dau">
            <h2>
              <TriangleAlert />
              Cần làm ngay
            </h2>
            <a href="/viec">
              Tất cả
              <ArrowRight />
            </a>
          </div>
          {viec.length ? (
            <ul>
              {viec.map((v) => (
                <li key={v.ten} data-gap={!!v.gap}>
                  <a href={v.href}>
                    <b>{v.ten}</b>
                    <span>{v.phu}</span>
                  </a>
                  <ArrowRight />
                </li>
              ))}
            </ul>
          ) : (
            <p className="het">Không còn việc nào chờ bạn.</p>
          )}
        </section>
        <section className="khung">
          <div className="dau">
            <h2>
              <ChartColumn />
              Số phiếu bảy ngày
            </h2>
            <button type="button" className="nut" aria-pressed={bang} onClick={() => xem(!bang)}>
              {bang ? "Xem cột" : "Xem bảng"}
            </button>
          </div>
          {bang ? (
            <table>
              <thead>
                <tr>
                  <th scope="col">Ngày</th>
                  <th scope="col">Số phiếu</th>
                </tr>
              </thead>
              <tbody>
                {bayNgay.map((n) => (
                  <tr key={n.ten}>
                    <th scope="row">{n.ten}</th>
                    <td>{n.so}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <ol className="bieu" aria-label="Số phiếu bảy ngày">
              {bayNgay.map((n) => (
                <li key={n.ten} tabIndex={0} aria-label={n.ten + ": " + n.so + " phiếu"}>
                  <span>{n.so}</span>
                  <i style={{ height: (n.so / lon) * 100 + "%" }} />
                  <small>{n.ten}</small>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
      <style>{`

.t365-tong-quan {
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
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280d; font-weight: 600; white-space: nowrap; transition: background-color .15s, border-color .15s; }
  & .nut:hover { background: var(--mo); }
  & .nut[data-kieu="chinh"] { border-color: transparent; background: var(--nut); color: var(--tren); }
  & .nut[data-kieu="chinh"]:hover { background: color-mix(in srgb, var(--chinh) 74%, black); }
  & .nut[data-kieu="xoa"] { border-color: transparent; background: var(--color-danger,#dc2626); color: #ffffff; }
  & .nut[data-kieu="xoa"]:hover { background: var(--do); }
  & .nut[data-kieu="chim"] { border-color: transparent; background: none; box-shadow: none; }
  & .nut[data-kieu="chim"]:hover { background: var(--mo); }
  & .nut:disabled, & .nut[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
  & .quay { animation: t365-quay .8s linear infinite; }
  @media (pointer: coarse) { & .nut { min-height: 44px; } }
  @container (max-width: 640px) { .nut { min-height: 44px; } }
  & .nut { min-height: 44px; }
  padding: 24px;
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 16px; margin-bottom: 16px; }
  & header p, & .so p { color: var(--phu); }
  & h1 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 20px; font-weight: 600; line-height: 28px; }
  & h1 svg { width: 22px; height: 22px; }
  & h1 svg, & h2 svg { color: var(--dam); }
  & h2 { display: flex; align-items: center; gap: 8px; font-weight: 600; }
  & .so { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & .so li { position: relative; padding: 16px; }
  & .so h2 { color: var(--phu); font-weight: 500; }
  & .so li:hover { border-color: var(--vien-o); }
  & .so a::after { content: ""; position: absolute; inset: 0; }
  & .so b { display: block; margin-top: 8px; font-size: 24px; font-weight: 600; line-height: 32px; white-space: nowrap; font-variant-numeric: tabular-nums; }
  & .cot { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
  & .cot section { display: flex; flex-direction: column; }
  & .dau { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; padding: 8px 16px; }
  & .dau > a { display: flex; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-weight: 600; }
  & .cot ul li { position: relative; display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 16px; border-top: 1px solid var(--vien); }
  & .cot ul li:hover { background: var(--mo); }
  & .cot ul li::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--vien-o); }
  & .cot ul [data-gap="true"]::before { background: var(--color-danger,#dc2626); }
  & .cot ul a { display: block; flex: 1; min-width: 0; }
  & .cot ul a::after { content: ""; position: absolute; inset: 0; }
  & .cot ul b { display: block; font-weight: 600; }
  & .cot ul span, & .cot ul svg { color: var(--phu); }
  & .het { padding: 40px 16px; color: var(--phu); text-align: center; }
  & .bieu { display: grid; flex: 1; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; gap: 8px; min-height: 232px; padding: 8px 16px 16px; }
  & .bieu li { display: grid; grid-template-rows: 20px minmax(0, 1fr) 24px; justify-items: center; border-radius: 8px; }
  & .bieu li:hover { background: var(--mo); }
  & .bieu span { font-weight: 600; font-variant-numeric: tabular-nums; }
  & .bieu i { align-self: end; width: min(100%, 32px); border-radius: 4px 4px 0 0; background: var(--nut); }
  & .bieu small { align-self: end; color: var(--phu); font-size: 13px; }
  & table { width: 100%; border-collapse: collapse; }
  & th, & td { padding: 6px 16px; border-top: 1px solid var(--vien); font-weight: 400; text-align: left; }
  & td, & th:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  @container (max-width: 860px) { .so { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } .cot { grid-template-columns: minmax(0, 1fr); gap: 12px; margin-top: 12px; } }
  @container (max-width: 480px) { .so li { padding: 12px; } .so b { font-size: 18px; line-height: 28px; } .so p { font-size: 13px; line-height: 18px; } }
  @media (max-width: 640px) { & { padding: 16px 12px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tong-quan * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
