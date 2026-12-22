import type { ReactNode } from "react"

export type Muc = "xong" | "cho" | "loi" | "tin" | "thuong"

/** Nhãn trạng thái: chấm màu và chữ, không chỉ dựa vào màu. */
export const Nhan = ({ muc = "thuong", children }: { muc?: Muc; children: ReactNode }) => (
  <span className="nhan" data-muc={muc}>
    {children}
  </span>
)
/** Số đếm cạnh tên mục. Trên 99 thì ghi 99+. */
export const So = ({ so, nhan }: { so: number; nhan: string }) => (
  <span className="so" aria-label={so + " " + nhan}>
    {so > 99 ? "99+" : so}
  </span>
)

// Cùng một trạng thái thì mọi trang dùng cùng chữ, cùng màu. Dữ liệu giả.
const BANG: { nhom: string; so: number; ds: [string, string, Muc][] }[] = [
  {
    nhom: "Phiếu nhập",
    so: 128,
    ds: [
      ["PN-1024", "Chờ duyệt", "cho"],
      ["PN-1023", "Đã nhập", "xong"],
      ["PN-1021", "Từ chối", "loi"],
    ],
  },
  {
    nhom: "Phiếu xuất",
    so: 7,
    ds: [
      ["PX-0381", "Nháp", "thuong"],
      ["PX-0380", "Đang giao", "tin"],
      ["PX-0379", "Đã giao", "xong"],
    ],
  },
]
export default function ViDu() {
  return (
    <div className="t365-nhan">
      <div className="hai-cot">
        {BANG.map((b) => (
          <section className="khung" key={b.nhom} aria-label={b.nhom}>
            <h2>
              {b.nhom} <So so={b.so} nhan="phiếu" />
            </h2>
            <ul>
              {b.ds.map(([ma, tt, muc]) => (
                <li key={ma}>
                  <b>{ma}</b>
                  <Nhan muc={muc}>{tt}</Nhan>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <style>{`

.t365-nhan {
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
  & > section { width: min(100%, 640px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .hai-cot { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; width: min(100%, 640px); }
  & h2 { display: flex; align-items: center; gap: 8px; padding: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & li { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 12px; border-top: 1px solid var(--vien); }
  & b { font-weight: 500; white-space: nowrap; font-variant-numeric: tabular-nums; }
  & .so { min-width: 24px; padding: 0 8px; border-radius: 99px; background: var(--mo); font-size: 13px; font-weight: 500; text-align: center; font-variant-numeric: tabular-nums; }
  & .nhan { --mau: var(--phu); display: inline-flex; align-items: center; gap: 8px; height: 26px; padding: 0 12px 0 8px; border: 1px solid color-mix(in srgb, var(--mau) 35%, var(--vien)); border-radius: 99px; background: color-mix(in srgb, var(--mau) 6%, var(--the)); font-size: 13px; white-space: nowrap; }
  & .nhan::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--mau); }
  & [data-muc="xong"] { --mau: var(--color-success,#16a34a); }
  & [data-muc="cho"] { --mau: var(--color-warning,#d97706); }
  & [data-muc="loi"] { --mau: var(--color-danger,#dc2626); }
  & [data-muc="tin"] { --mau: var(--color-info,#0284c7); }
  @container (max-width: 400px) { .hai-cot { grid-template-columns: minmax(0, 1fr); } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-nhan * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
