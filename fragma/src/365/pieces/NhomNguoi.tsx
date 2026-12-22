import { useId, useRef, useState, type RefObject, useEffect } from "react"

export type Nguoi = { ten: string; vaiTro?: string }
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

const chuDau = (ten: string) => {
  const t = ten.trim().split(/\s+/)
  return (t.length > 1 ? t[0][0] + t[t.length - 1][0] : t[0].slice(0, 2)).toUpperCase()
}
/** Hình tròn xếp chồng, tối đa ba người, còn lại ghi +N. Bấm để xem đủ tên. */
export function NhomNguoi({
  viec,
  nguoi,
  toiDa = 3,
}: {
  viec: string
  nguoi: Nguoi[]
  toiDa?: number
}) {
  const id = useId()
  const [mo, datMo] = useState(false)
  const goc = useRef<HTMLDivElement>(null)
  useNgoai(goc, mo, () => datMo(false))
  if (!nguoi.length) return <span className="chua">Chưa giao</span>
  return (
    <div
      className="nhom"
      ref={goc}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !mo) return
        e.preventDefault()
        e.stopPropagation()
        datMo(false)
      }}
    >
      <button
        type="button"
        aria-expanded={mo}
        aria-controls={id}
        aria-label={viec + ": " + nguoi.length + " người, xem tên"}
        onClick={() => datMo(!mo)}
      >
        {nguoi.slice(0, toiDa).map((n) => (
          <i key={n.ten}>{chuDau(n.ten)}</i>
        ))}
        {nguoi.length > toiDa && <i data-con>+{nguoi.length - toiDa}</i>}
      </button>
      {mo && (
        <ul id={id}>
          {nguoi.map((n) => (
            <li key={n.ten}>
              <i aria-hidden="true">{chuDau(n.ten)}</i>
              <span>
                {n.ten}
                {n.vaiTro && <small>{n.vaiTro}</small>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Dữ liệu giả
const VIEC: { ten: string; han: string; nguoi: Nguoi[] }[] = [
  {
    ten: "Kiểm kê cuối năm",
    han: "31/12/2026",
    nguoi: [
      { ten: "An Ví Dụ", vaiTro: "Thủ kho" },
      { ten: "Bình Ví Dụ", vaiTro: "Kế toán" },
      { ten: "Chi Ví Dụ", vaiTro: "Nhân viên kho" },
      { ten: "Dũng Ví Dụ", vaiTro: "Nhân viên kho" },
      { ten: "Giang Ví Dụ", vaiTro: "Trưởng kho" },
    ],
  },
  {
    ten: "Đổi kệ khu B",
    han: "26/12/2026",
    nguoi: [{ ten: "Bình Ví Dụ" }, { ten: "Chi Ví Dụ" }],
  },
  { ten: "Dán lại tem kệ", han: "05/01/2027", nguoi: [] },
]
export default function ViDu() {
  return (
    <div className="t365-nguoi">
      <section className="khung">
        <h2>Việc của kho</h2>
        {VIEC.map((v) => (
          <div className="viec" key={v.ten}>
            <p>
              <b>{v.ten}</b>
              <small>Hạn {v.han}</small>
            </p>
            <NhomNguoi viec={v.ten} nguoi={v.nguoi} />
          </div>
        ))}
      </section>
      <style>{`

.t365-nguoi {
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
  & > section { width: min(100%, 520px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & .khung { overflow: visible; margin-bottom: 120px; }
  & h2 { padding: 16px 16px 8px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .viec { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; padding: 4px 8px 4px 16px; border-top: 1px solid var(--vien); }
  & b { font-weight: 500; }
  & small { display: block; color: var(--phu); font-size: 13px; }
  & .chua { padding-right: 8px; color: var(--phu); font-size: 13px; }
  & .nhom { position: relative; }
  & .nhom button { display: flex; align-items: center; min-height: 44px; padding: 0 8px; border-radius: 12px; }
  & .nhom button:hover { background: var(--mo); }
  & i { display: grid; flex: none; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--nhat); color: var(--dam); font-size: 12px; font-style: normal; font-weight: 600; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--dam) 25%, transparent), 0 0 0 2px var(--the); }
  & button i + i { margin-left: -6px; }
  & i[data-con] { background: var(--mo); color: var(--chu); }
  & ul { position: absolute; top: calc(100% + 4px); right: 0; z-index: 50; width: 220px; max-height: 232px; padding: 4px; overflow-y: auto; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
  & li { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 4px 8px; }
  & li small { line-height: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-nguoi * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
