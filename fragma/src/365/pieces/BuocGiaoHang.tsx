/* Dựng từ CourierLane của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useState } from "react"
import { ArrowLeft, Check, Package, ReceiptText, Truck } from "lucide-react"

export type Buoc = { ten: string; luc?: string }

const BUOC: Buoc[] = [
  { ten: "Đã đóng gói", luc: "08:15, 22/12/2026" },
  { ten: "Đã rời kho", luc: "09:05, 22/12/2026" },
  { ten: "Đang giao", luc: "10:30, 22/12/2026" },
  { ten: "Đã nhận" },
]

/** Đơn đang ở bước nào. `hienTai` tính từ 0, lấy từ dữ liệu giao hàng; người xem không tự đổi được. */
export default function BuocGiaoHang({
  ma = "DH-0001",
  buoc = BUOC,
  hienTai = 2,
  chiTiet = [
    ["Người nhận", "Khách Ví Dụ An"],
    ["Hàng", "Đèn ví dụ, 2 bộ"],
    ["Từ kho", "Kho Hà Nội"],
  ],
}: { ma?: string; buoc?: Buoc[]; hienTai?: number; chiTiet?: [string, string][] } = {}) {
  const [phieu, lat] = useState(false)
  const dang = buoc[hienTai]
  return (
    <div className="t365-giao">
      <header>
        <Package />
        <b>Đơn {ma}</b>
        <button type="button" aria-pressed={phieu} onClick={() => lat(!phieu)}>
          {phieu ? <ArrowLeft /> : <ReceiptText />}
          {phieu ? "Hành trình" : "Chi tiết"}
        </button>
      </header>
      {phieu ? (
        <dl>
          {chiTiet.map(([ten, chu]) => (
            <div key={ten}>
              <dt>{ten}</dt>
              <dd>{chu}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <strong>{dang?.ten}</strong>
          <p>
            {dang?.luc ? "Cập nhật lúc " + dang.luc : "Chưa có giờ cập nhật"}, bước {hienTai + 1}{" "}
            trên {buoc.length}
          </p>
          <ol style={{ gridTemplateColumns: "repeat(" + buoc.length + ", minmax(0, 1fr))" }}>
            {buoc.map((b, i) => (
              <li
                key={b.ten}
                data-xong={i < hienTai}
                aria-current={i === hienTai ? "step" : undefined}
              >
                <i>
                  {i < hienTai ? (
                    <Check aria-label="Đã xong" />
                  ) : i === hienTai ? (
                    <Truck aria-label="Đang ở đây" />
                  ) : null}
                </i>
                <span>{b.ten}</span>
              </li>
            ))}
          </ol>
        </>
      )}
      <style>{`
.t365-giao {
  --chinh: var(--color-primary,#0d9488);
  --dam: var(--color-primary-hover,#0f766e);
  --nhat: var(--color-primary-soft,#f0fdfa);
  --tren: var(--color-primary-fg,#ffffff);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --nen: var(--color-surface,#ffffff);
  --vien: var(--color-border,#dfe9ea);
  position: relative;
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--nen);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  &, & *, & *::before { box-sizing: border-box; }
  & button, & input { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  & button { cursor: pointer; }
  & :focus-visible { outline: 2px solid var(--dam); outline-offset: 2px; }
  & svg.lucide { flex: none; width: 20px; height: 20px; }
  padding: 16px;
  & header { display: flex; align-items: center; gap: 8px; min-height: 44px; }
  & header > svg.lucide { color: var(--dam); }
  & b { flex: 1; font-size: 14px; font-weight: 600; }
  & button { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--vien); border-radius: 8px; font-weight: 600; }
  & button:hover { background: var(--nhat); }
  & strong { display: block; margin-top: 12px; font-size: 24px; font-weight: 600; line-height: 32px; }
  & p { margin: 4px 0 0; color: var(--phu); font: inherit; letter-spacing: 0; }
  & ol { display: grid; margin: 24px 0 0; padding: 0; list-style: none; }
  & li { position: relative; display: grid; justify-items: center; align-content: start; gap: 8px; color: var(--phu); font-size: 13px; line-height: 18px; text-align: center; }
  & li + li::before { content: ""; position: absolute; top: 19px; right: calc(50% + 20px); left: calc(-50% + 20px); height: 2px; background: repeating-linear-gradient(90deg, var(--phu) 0 4px, transparent 4px 8px); }
  & li[data-xong="true"]::before, & li[aria-current]::before { background: var(--chinh); }
  & i { display: grid; place-items: center; width: 40px; height: 40px; border: 2px solid var(--vien); border-radius: 50%; background: var(--nen); }
  & [data-xong="true"] i { border-color: var(--chinh); color: var(--dam); }
  & [aria-current] i { border-color: var(--chinh); background: var(--chinh); color: var(--tren); }
  & [aria-current] { color: var(--chu); font-weight: 600; }
  & dl { margin: 12px 0 0; }
  & dl div { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; padding: 12px 0; border-top: 1px dashed var(--vien); }
  & dt { color: var(--phu); }
  & dd { margin: 0; font-weight: 600; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-giao * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
