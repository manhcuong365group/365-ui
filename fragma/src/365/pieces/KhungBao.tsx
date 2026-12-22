import { useState, type ReactNode } from "react"
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react"

const HINH = { tin: Info, xong: CircleCheck, canh: TriangleAlert, loi: CircleX }

/** Dải nằm yên trong trang. Lỗi và cảnh báo được trình đọc màn hình đọc ngay. */
export function KhungBao({
  muc,
  tieuDe,
  children,
  viec,
  onTat,
}: {
  muc: keyof typeof HINH
  tieuDe: string
  children?: ReactNode
  viec?: ReactNode
  onTat?: () => void
}) {
  const Icon = HINH[muc]
  return (
    <div className="bao" data-muc={muc} role={muc === "loi" ? "alert" : "status"}>
      <Icon />
      <div>
        <b>{tieuDe}</b>
        {children && <p>{children}</p>}
      </div>
      {viec}
      {onTat && (
        <button type="button" className="tat" aria-label={"Tắt: " + tieuDe} onClick={onTat}>
          <X />
        </button>
      )}
    </div>
  )
}

export default function ViDu() {
  const [hien, dat] = useState(true)
  return (
    <div className="t365-khung-bao">
      <section>
        <KhungBao
          muc="loi"
          tieuDe="Chưa lưu được phiếu PN-1024"
          viec={
            <button type="button" className="nut">
              Lưu lại
            </button>
          }
        >
          Mất kết nối lúc 09:05. Nội dung vẫn còn trên máy này.
        </KhungBao>
        <KhungBao
          muc="canh"
          tieuDe="Ba mặt hàng sắp hết"
          viec={
            <a className="nut" href="#sap-het">
              Xem hàng
            </a>
          }
        >
          Tồn dưới mức tối thiểu tại Kho Hà Nội.
        </KhungBao>
        <KhungBao muc="xong" tieuDe="Phiếu đã được duyệt">
          Trưởng kho duyệt lúc 09:05 ngày 22/12/2026.
        </KhungBao>
        {hien && (
          <KhungBao muc="tin" tieuDe="Kiểm kê từ 28/12 đến 31/12" onTat={() => dat(false)}>
            Trong thời gian này kho không nhận phiếu xuất mới.
          </KhungBao>
        )}
      </section>
      <style>{`

.t365-khung-bao {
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
  & section { display: grid; gap: 12px; }
  & .bao { --mau: var(--color-info,#0284c7); display: flex; align-items: center; gap: 12px; padding: 12px 16px; border: 1px solid color-mix(in srgb, var(--mau) 35%, var(--vien)); border-radius: 12px; background: color-mix(in srgb, var(--mau) 6%, var(--the)); }
  & [data-muc="xong"] { --mau: var(--color-success,#16a34a); }
  & [data-muc="canh"] { --mau: var(--color-warning,#d97706); }
  & [data-muc="loi"] { --mau: var(--color-danger,#dc2626); }
  & .bao > svg { align-self: start; margin-top: 2px; color: var(--mau); }
  & .bao div { flex: 1; min-width: 0; }
  & b { display: block; font-weight: 600; }
  & p { color: color-mix(in srgb, var(--chu) 80%, transparent); text-wrap: pretty; }
  & .tat { display: grid; place-items: center; width: 44px; height: 44px; margin: -4px -12px -4px -4px; border-radius: 12px; }
  & .tat:hover { background: color-mix(in srgb, var(--mau) 12%, transparent); }
  @container (max-width: 480px) {
    .bao:has(.nut) { flex-wrap: wrap; }
    .bao:has(.nut) div { flex-basis: calc(100% - 32px); }
    .bao .nut { margin-left: 28px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-khung-bao * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
