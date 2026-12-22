import { useState } from "react"
import { Check, X } from "lucide-react"

/** Đang ở bước mấy trên tổng số bước. Dùng cho quy trình 3 đến 5 bước. */
export function CacBuoc({
  buoc,
  dang,
  hong,
}: {
  buoc: { ten: string; phu?: string }[]
  /** Thứ tự bước đang làm, từ 0. Bằng số bước là đã xong hết. */
  dang: number
  /** Bước đang làm bị trả lại. */
  hong?: string
}) {
  return (
    <ol className="buoc">
      {buoc.map((b, i) => {
        const tt = i < dang ? "xong" : i > dang ? "chua" : hong ? "hong" : "dang"
        return (
          <li key={b.ten} data-tt={tt} aria-current={i === dang ? "step" : undefined}>
            <i>{tt === "xong" ? <Check /> : tt === "hong" ? <X /> : i + 1}</i>
            <p>
              <b>{b.ten}</b>
              <span>
                {tt === "xong"
                  ? (b.phu ?? "Đã xong")
                  : tt === "hong"
                    ? hong
                    : tt === "dang"
                      ? "Đang làm"
                      : "Chưa tới"}
              </span>
            </p>
          </li>
        )
      })}
    </ol>
  )
}

// Dữ liệu giả
const BUOC = [
  { ten: "Tạo phiếu", phu: "21/12, 15:10" },
  { ten: "Kiểm hàng", phu: "21/12, 16:30" },
  { ten: "Duyệt" },
  { ten: "Nhập kho" },
]
export default function ViDu({ dau = 2, hong }: { dau?: number; hong?: string } = {}) {
  const [dang, den] = useState(dau)
  return (
    <div className="t365-buoc">
      <section className="khung">
        <h2>Phiếu PN-1024</h2>
        <CacBuoc buoc={BUOC} dang={dang} hong={hong} />
        <footer>
          <button type="button" className="nut" disabled={!dang} onClick={() => den(dang - 1)}>
            Quay lại
          </button>
          <button
            type="button"
            className="nut"
            data-kieu="chinh"
            disabled={dang === BUOC.length || !!hong}
            onClick={() => den(dang + 1)}
          >
            {dang === BUOC.length ? "Đã xong" : "Xong bước " + (dang + 1)}
          </button>
        </footer>
      </section>
      <style>{`

.t365-buoc {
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
  & > section { width: min(100%, 800px); }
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
  & h2 { padding: 16px 16px 0; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .buoc { display: flex; padding: 16px; }
  & .buoc li { position: relative; flex: 1; min-width: 0; padding-right: 12px; }
  & .buoc li:last-child { flex: none; padding: 0; }
  & .buoc li:not(:last-child)::before { content: ""; position: absolute; top: 15px; right: 8px; left: 40px; height: 2px; border-radius: 2px; background: var(--vien); }
  & .buoc [data-tt="xong"]::before { background: var(--dam) !important; }
  & i { display: grid; place-items: center; width: 32px; height: 32px; border: 1px solid var(--vien-o); border-radius: 50%; background: var(--the); color: var(--phu); font-style: normal; font-weight: 600; font-variant-numeric: tabular-nums; }
  & [data-tt="xong"] i { border-color: transparent; background: var(--nut); color: var(--tren); }
  & [data-tt="dang"] i { border: 2px solid var(--dam); color: var(--dam); }
  & [data-tt="hong"] i { border-color: transparent; background: var(--color-danger,#dc2626); color: #ffffff; }
  & .buoc p { margin-top: 8px; }
  & .buoc b { display: block; font-weight: 500; }
  & [data-tt="dang"] b, & [data-tt="hong"] b { font-weight: 600; }
  & .buoc span { color: var(--phu); font-size: 13px; }
  & [data-tt="dang"] span { color: var(--dam); }
  & [data-tt="hong"] span { color: var(--do); }
  & footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  @container (max-width: 560px) {
    .buoc { display: grid; }
    .buoc li { display: flex; gap: 12px; min-height: 60px; padding: 0; }
    .buoc li:last-child { min-height: 40px; }
    .buoc li:not(:last-child)::before { inset: 36px auto 4px 15px; width: 2px; height: auto; }
    .buoc p { margin: -2px 0 0; }
    footer .nut { flex: 1; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-buoc * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
