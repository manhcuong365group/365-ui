import { useState } from "react"
import { LoaderCircle, RotateCw, WifiOff } from "lucide-react"

/** Một phần của trang không tải được: nói rõ lý do, có nút Thử lại. Phần khác của trang vẫn dùng bình thường. */
export function TaiLoi({
  tieuDe,
  lyDo,
  maLoi,
  onThuLai,
}: {
  tieuDe: string
  lyDo: string
  /** Mã để báo bộ phận kỹ thuật. */
  maLoi?: string
  onThuLai: () => Promise<unknown>
}) {
  const [dang, chay] = useState(false)
  const [lan, dem] = useState(0)
  async function thu() {
    if (dang) return
    chay(true)
    try {
      await onThuLai()
    } catch {
      dem((n) => n + 1)
    }
    chay(false)
  }
  return (
    <div className="tai-loi" role="alert">
      <i>
        <WifiOff />
      </i>
      <b>{tieuDe}</b>
      <p>{lan ? "Đã thử lại " + lan + " lần, vẫn chưa được. " + lyDo : lyDo}</p>
      <button type="button" className="nut" aria-disabled={dang} onClick={thu}>
        {dang ? <LoaderCircle className="quay" /> : <RotateCw />}
        {dang ? "Đang tải" : "Thử lại"}
      </button>
      {maLoi && <small>Mã lỗi {maLoi}</small>}
    </div>
  )
}

// Dữ liệu giả
export default function ViDu({
  onThuLai = () => new Promise((xong) => setTimeout(xong, 800)),
}: { onThuLai?: () => Promise<unknown> } = {}) {
  const [xong, dat] = useState(false)
  return (
    <div className="t365-tai-loi">
      <section className="khung" aria-label="Tồn kho theo kho">
        <h2>Tồn kho theo kho</h2>
        {xong ? (
          <ul>
            {[
              ["Hà Nội", "1.284 mặt hàng"],
              ["Sài Gòn", "2.016 mặt hàng"],
              ["Đà Nẵng", "642 mặt hàng"],
            ].map(([a, b]) => (
              <li key={a}>
                {a}
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : (
          <TaiLoi
            tieuDe="Không tải được tồn kho"
            lyDo="Kiểm tra mạng rồi bấm Thử lại."
            maLoi="KHO-503"
            onThuLai={async () => {
              await onThuLai()
              dat(true)
            }}
          />
        )}
      </section>
      <style>{`

.t365-tai-loi {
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
  & > section { width: min(100%, 560px); }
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
  & h2 { padding: 12px 16px; border-bottom: 1px solid var(--vien); font-size: 16px; font-weight: 600; line-height: 24px; }
  & .tai-loi { display: grid; justify-items: center; gap: 4px; padding: 32px 24px; text-align: center; }
  & i { display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 8px; border-radius: 12px; background: color-mix(in srgb, var(--color-danger,#dc2626) 8%, var(--the)); color: var(--do); }
  & i svg { width: 22px; height: 22px; }
  & b { font-size: 16px; font-weight: 600; line-height: 24px; }
  & p { max-width: 44ch; color: var(--phu); text-wrap: balance; }
  & .nut { margin: 12px 0 8px; }
  & small { color: var(--phu); font-size: 13px; }
  & li { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0 16px; }
  & li + li { border-top: 1px solid var(--vien); }
  & li span { color: var(--phu); font-variant-numeric: tabular-nums; }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-tai-loi * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
