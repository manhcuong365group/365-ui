import { useEffect, useId, useState } from "react"
import { CircleCheck, FileSpreadsheet, Pause, Play, TriangleAlert } from "lucide-react"

/** Vạch tiến độ, dùng khi biết tổng số. Không biết tổng thì dùng vòng quay ở mẫu Khi đang tải. */
export function TienDo({
  nhan,
  xong,
  tong,
  donVi,
}: {
  nhan: string
  xong: number
  tong: number
  donVi: string
}) {
  const id = useId()
  const pt = tong ? Math.round((xong / tong) * 100) : 0
  return (
    <div className="tien-do">
      <p>
        <span id={id}>{nhan}</span>
        <b>{pt}%</b>
      </p>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuenow={pt}
        aria-valuetext={xong + " trên " + tong + " " + donVi}
      >
        <i style={{ width: pt + "%" }} />
      </div>
      <small>
        {xong.toLocaleString("vi-VN")}/{tong.toLocaleString("vi-VN")} {donVi}
      </small>
    </div>
  )
}

/** Nhập hàng từ Excel: chạy, tạm dừng, xong, có dòng lỗi. Dữ liệu giả. */
export default function NhapTep({
  tong = 240,
  dau = 108,
  dongLoi = 0,
  chaySan = false,
}: { tong?: number; dau?: number; dongLoi?: number; chaySan?: boolean } = {}) {
  const [xong, dat] = useState(dau)
  const [chay, datChay] = useState(chaySan)
  const het = xong >= tong
  useEffect(() => {
    if (!chay || het) return
    const t = setInterval(() => dat((x) => Math.min(tong, x + 6)), 200)
    return () => clearInterval(t)
  }, [chay, het, tong])
  return (
    <div className="t365-tien-do">
      <section className="khung">
        <header>
          <FileSpreadsheet />
          <div>
            <h2>hang-ve-22-12.xlsx</h2>
            <p>{tong} dòng hàng</p>
          </div>
          {!het && (
            <button type="button" className="nut" onClick={() => datChay(!chay)}>
              {chay ? <Pause /> : <Play />}
              {chay ? "Tạm dừng" : "Chạy tiếp"}
            </button>
          )}
        </header>
        <TienDo
          nhan={het ? "Đã nhập xong" : chay ? "Đang nhập" : "Đang tạm dừng"}
          xong={xong}
          tong={tong}
          donVi="dòng"
        />
        <footer role="status">
          {het &&
            (dongLoi ? (
              <>
                <TriangleAlert className="canh" />
                {dongLoi} dòng bị bỏ qua vì sai mã hàng
                <a href="#dong-loi">Xem dòng lỗi</a>
              </>
            ) : (
              <>
                <CircleCheck className="tot" />
                Đủ {tong} dòng, không có lỗi
              </>
            ))}
          {!het && "Đóng trang này vẫn tiếp tục nhập"}
        </footer>
      </section>
      <style>{`

.t365-tien-do {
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
  & header { display: flex; align-items: center; gap: 12px; padding: 16px; }
  & header > svg { width: 24px; height: 24px; color: var(--dam); }
  & header div { flex: 1; min-width: 0; }
  & h2 { overflow: hidden; font-size: 16px; font-weight: 600; line-height: 24px; text-overflow: ellipsis; white-space: nowrap; }
  & header p, & small, & footer { color: var(--phu); font-size: 13px; }
  & .tien-do { padding: 0 16px 16px; }
  & .tien-do p { display: flex; justify-content: space-between; }
  & b { font-weight: 600; font-variant-numeric: tabular-nums; }
  & [role="progressbar"] { height: 8px; margin: 8px 0; overflow: hidden; border-radius: 99px; background: var(--mo); }
  & i { display: block; height: 100%; border-radius: 99px; background: var(--dam); transition: width .2s linear; }
  & small { font-variant-numeric: tabular-nums; }
  & footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; border-top: 1px solid var(--vien); }
  & .tot { color: var(--color-success,#16a34a); }
  & .canh { color: var(--color-warning,#d97706); }
  & footer a { display: inline-flex; align-items: center; min-height: 44px; color: var(--dam); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-tien-do * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
