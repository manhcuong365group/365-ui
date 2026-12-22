import { ArrowDown, ArrowUp, TriangleAlert } from "lucide-react"

export type SoLieu = {
  ten: string
  so: number
  donVi?: string
  /** Bấm vào mở danh sách gốc của con số. */
  href: string
  /** Phần trăm so với kỳ trước. */
  doi?: number
  /** Số tăng là xấu, ví dụ hàng trả lại. */
  tangLaXau?: boolean
  ghiChu?: string
}
// Dữ liệu giả
const SO: SoLieu[] = [
  {
    ten: "Giá trị tồn kho",
    so: 2_480_000_000,
    donVi: "đ",
    href: "#ton",
    doi: 3.2,
    ghiChu: "so tháng 11",
  },
  { ten: "Phiếu xuất", so: 412, href: "#xuat", doi: 8.5, ghiChu: "so tháng 11" },
  { ten: "Hàng trả lại", so: 17, href: "#tra", doi: 12, tangLaXau: true, ghiChu: "so tháng 11" },
  { ten: "Mặt hàng sắp hết", so: 23, href: "#sap-het", ghiChu: "dưới mức tối thiểu" },
]
/** 1.250.000 thành 1,25M, từ một nghìn tỷ trở xuống. */
export const gon = (n: number) => {
  const [chia, chu] =
    n >= 1e9 ? [1e9, "B"] : n >= 1e6 ? [1e6, "M"] : n >= 1e4 ? [1e3, "K"] : [1, ""]
  return (n / chia).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + chu
}

/** Tối đa 5 số quan trọng nhất ở đầu trang. Rê chuột vào số rút gọn để xem số đầy đủ. */
export default function TheSoLieu({
  tieuDe = "Kho tháng 12/2026",
  so = SO,
  dangTai,
  loi,
}: { tieuDe?: string; so?: SoLieu[]; dangTai?: boolean; loi?: string } = {}) {
  return (
    <div className="t365-so-lieu">
      <section aria-label={tieuDe} aria-busy={dangTai}>
        <h2>{tieuDe}</h2>
        {loi ? (
          <p className="khung loi" role="alert">
            <TriangleAlert />
            {loi}
          </p>
        ) : (
          <ul>
            {so.map((s) => (
              <li key={s.ten} className="khung">
                <a href={s.href}>
                  <h3>{s.ten}</h3>
                  {dangTai ? (
                    <i className="cho" />
                  ) : (
                    <>
                      <b title={s.so.toLocaleString("vi-VN") + " " + (s.donVi ?? "")}>
                        {gon(s.so)}
                        {s.donVi && <small> {s.donVi}</small>}
                      </b>
                      <p>
                        {s.doi !== undefined && (
                          <span data-xau={s.doi > 0 === !!s.tangLaXau}>
                            {s.doi > 0 ? <ArrowUp /> : <ArrowDown />}
                            <span className="an">{s.doi > 0 ? "Tăng" : "Giảm"} </span>
                            {Math.abs(s.doi).toLocaleString("vi-VN")}%
                          </span>
                        )}{" "}
                        {s.ghiChu}
                      </p>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      <style>{`

.t365-so-lieu {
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
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 16px;
  & > section { width: min(100%, 1040px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  & h2 { margin-bottom: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(208px, 1fr)); gap: 12px; }
  & a { display: block; height: 100%; min-height: 116px; padding: 16px; }
  & li { transition: border-color .15s; }
  & li:hover { border-color: var(--dam); }
  & a:focus-visible { outline-offset: -3px; border-radius: 12px; }
  & h3 { color: var(--phu); }
  & b { display: block; margin: 4px 0; font-size: 24px; font-weight: 600; line-height: 32px; font-variant-numeric: tabular-nums; }
  & b small { color: var(--phu); font-size: 14px; font-weight: 400; }
  & a p { color: var(--phu); font-size: 13px; }
  & [data-xau] { display: inline-flex; align-items: center; gap: 2px; vertical-align: top; color: var(--color-success-hover,#15803d); font-weight: 600; font-variant-numeric: tabular-nums; }
  & [data-xau="true"] { color: var(--do); }
  & [data-xau] svg { width: 14px; height: 14px; }
  & .cho { display: block; width: 60%; height: 24px; margin-top: 12px; border-radius: 8px; background: var(--mo); animation: t365-cho 1.2s ease-in-out infinite alternate; }
  & .loi { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 116px; padding: 16px; }
  & .loi svg { color: var(--do); }
  @container (max-width: 520px) {
    ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    a { padding: 12px; }
  }
}
@keyframes t365-cho { to { opacity: .45; } }
@media (prefers-reduced-motion: reduce) {
  .t365-so-lieu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
