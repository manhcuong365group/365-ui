import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import { ArrowRight, ChevronRight, X } from "lucide-react"

/** Tấm trượt từ cạnh phải, điện thoại trượt từ dưới lên. Phím Tab đi trong tấm, Esc đóng, đóng xong về chỗ vừa bấm. */
export function NganKeo({
  tieuDe,
  tinh,
  onDong,
  chan,
  children,
}: {
  tieuDe: string
  /** Chỉ để trưng bày: không lấy tiêu điểm. */
  tinh?: boolean
  onDong: () => void
  chan?: ReactNode
  children: ReactNode
}) {
  const id = useId()
  const tam = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (tinh) return
    const truoc = document.activeElement as HTMLElement | null
    tam.current?.focus({ preventScroll: true })
    return () => truoc?.focus({ preventScroll: true })
  }, [tinh])
  return (
    <div className="nen" onPointerDown={(e) => e.target === e.currentTarget && onDong()}>
      <div
        ref={tam}
        className="tam"
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault()
            e.stopPropagation()
            onDong()
          }
          if (e.key !== "Tab") return
          const nut = [
            ...e.currentTarget.querySelectorAll<HTMLElement>("button, input, select, a[href]"),
          ].filter((x) => !x.matches(":disabled"))
          const [dau, cuoi] = [nut[0], nut[nut.length - 1]]
          const dang = document.activeElement
          if (e.shiftKey ? dang === dau || dang === tam.current : dang === cuoi) {
            e.preventDefault()
            ;(e.shiftKey ? cuoi : dau).focus()
          }
        }}
      >
        <header>
          <h2 id={id}>{tieuDe}</h2>
          <button type="button" aria-label="Đóng" onClick={onDong}>
            <X />
          </button>
        </header>
        <div className="noi-dung">{children}</div>
        {chan && <footer>{chan}</footer>}
      </div>
    </div>
  )
}

type Phieu = { ma: string; ncc: string; kho: string; ngay: string; tien: number }
// Dữ liệu giả
const PHIEU: Phieu[] = [
  { ma: "PN-1024", ncc: "Vật tư Minh An", kho: "Hà Nội", ngay: "22/12/2026", tien: 48500000 },
  { ma: "PN-1023", ncc: "Phụ tùng Hải Đăng", kho: "Sài Gòn", ngay: "22/12/2026", tien: 12750000 },
  { ma: "PN-1022", ncc: "Thiết bị Tân Phú", kho: "Hà Nội", ngay: "21/12/2026", tien: 96200000 },
  { ma: "PN-1021", ncc: "Điện lạnh Bình Minh", kho: "Đà Nẵng", ngay: "21/12/2026", tien: 7300000 },
]
export default function XemNhanh({
  phieu = PHIEU,
  moSan,
}: { phieu?: Phieu[]; moSan?: boolean } = {}) {
  const [xem, mo] = useState<Phieu | null>(moSan ? phieu[0] : null)
  return (
    <div className="t365-ngan-keo">
      <section className="khung">
        <h2>Phiếu nhập kho</h2>
        <ul>
          {phieu.map((p) => (
            <li key={p.ma}>
              <button type="button" aria-haspopup="dialog" onClick={() => mo(p)}>
                <b>{p.ma}</b>
                <span>{p.ncc}</span>
                <ChevronRight />
              </button>
            </li>
          ))}
        </ul>
      </section>
      {xem && (
        <NganKeo
          tieuDe={"Phiếu " + xem.ma}
          tinh={moSan}
          onDong={() => mo(null)}
          chan={
            <a className="nut" data-kieu="chinh" href={"#" + xem.ma}>
              Mở phiếu
              <ArrowRight />
            </a>
          }
        >
          <dl>
            <dt>Nhà cung cấp</dt>
            <dd>{xem.ncc}</dd>
            <dt>Kho nhận</dt>
            <dd>{xem.kho}</dd>
            <dt>Ngày</dt>
            <dd>{xem.ngay}</dd>
            <dt>Số tiền</dt>
            <dd>{xem.tien.toLocaleString("vi-VN")} đ</dd>
          </dl>
        </NganKeo>
      )}
      <style>{`

.t365-ngan-keo {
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
  & > section { width: min(100%, 720px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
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
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & section h2 { padding: 16px 16px 8px; }
  & li button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 0 16px; border-top: 1px solid var(--vien); text-align: left; }
  & li button:hover { background: var(--color-surface-subtle,#f6fafa); }
  & li button:focus-visible { outline-offset: -3px; }
  & li b { width: 72px; color: var(--dam); font-weight: 600; }
  & li span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  & li svg { color: var(--phu); }
  & .nen { position: fixed; inset: 0; z-index: 60; container-type: inline-size; display: flex; justify-content: flex-end; background: var(--color-overlay,#0c2b2f85); animation: t365-hien .15s ease-out; }
  & .tam { display: flex; flex-direction: column; width: min(85%, 400px); height: 100%; background: var(--the); box-shadow: 0 24px 64px #0c2b2f38; outline: none; animation: t365-phai .2s ease-out; }
  & .tam header { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 8px 16px; border-bottom: 1px solid var(--vien); }
  & .tam header button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .tam header button:hover { background: var(--mo); }
  & .noi-dung { flex: 1; min-height: 0; padding: 16px; overflow-y: auto; overscroll-behavior: contain; }
  & dl { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 12px; }
  & dt { color: var(--phu); }
  & dd { font-weight: 500; font-variant-numeric: tabular-nums; }
  & .tam footer { padding: 12px 16px calc(12px + env(safe-area-inset-bottom)); border-top: 1px solid var(--vien); }
  & .tam footer .nut { width: 100%; }
  @container (max-width: 640px) {
    .nen { align-items: flex-end; }
    .tam { width: 100%; height: auto; max-height: 85%; border-radius: 12px 12px 0 0; animation-name: t365-duoi; }
  }
}
@keyframes t365-hien { from { opacity: 0; } }
@keyframes t365-phai { from { translate: 100% 0; } }
@keyframes t365-duoi { from { translate: 0 100%; } }
@media (prefers-reduced-motion: reduce) {
  .t365-ngan-keo * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
