import type { ReactNode } from "react"
import { Pencil } from "lucide-react"

/** Khung trắng gom một nhóm thông tin: đầu thẻ, nội dung, chân thẻ. Không lồng thẻ trong thẻ. */
export function The({
  tieuDe,
  moTa,
  viec,
  chan,
  children,
}: {
  tieuDe: string
  moTa?: string
  /** Nút ở góc phải đầu thẻ. */
  viec?: ReactNode
  chan?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="khung" aria-label={tieuDe}>
      <header>
        <div>
          <h2>{tieuDe}</h2>
          {moTa && <p>{moTa}</p>}
        </div>
        {viec}
      </header>
      <div className="trong">{children}</div>
      {chan && <footer>{chan}</footer>}
    </section>
  )
}

// Dữ liệu giả
export default function ViDu() {
  return (
    <div className="t365-the">
      <div className="hai-cot">
        <The
          tieuDe="Nhà cung cấp"
          moTa="Lấy từ CRM, cập nhật 22/12/2026"
          viec={
            <button type="button" className="nut" aria-label="Sửa nhà cung cấp">
              <Pencil />
              Sửa
            </button>
          }
        >
          <dl>
            <dt>Tên</dt>
            <dd>Vật tư Minh An</dd>
            <dt>Mã</dt>
            <dd>NCC-012</dd>
            <dt>Điện thoại</dt>
            <dd>0900 000 012</dd>
            <dt>Địa chỉ</dt>
            <dd>12 Đường Ví Dụ, Hà Nội</dd>
          </dl>
        </The>
        <The
          tieuDe="Thanh toán"
          moTa="Phiếu PN-1024"
          chan={
            <>
              <span>Còn phải trả</span>
              <b>18.500.000 đ</b>
            </>
          }
        >
          <dl>
            <dt>Tiền hàng</dt>
            <dd>48.500.000 đ</dd>
            <dt>Đã trả</dt>
            <dd>30.000.000 đ</dd>
            <dt>Hạn trả</dt>
            <dd>05/01/2027</dd>
          </dl>
        </The>
      </div>
      <style>{`

.t365-the {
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
  & .hai-cot { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; width: min(100%, 800px); }
  & .khung { display: flex; flex-direction: column; }
  & header { display: flex; align-items: start; justify-content: space-between; gap: 12px; padding: 16px 16px 12px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header p { color: var(--phu); font-size: 13px; }
  & header .nut { padding: 0 12px; }
  & .trong { flex: 1; padding: 0 16px 16px; }
  & dl { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 8px 12px; }
  & dt { color: var(--phu); }
  & dd { overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
  & footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-top: 1px solid var(--vien); background: var(--color-surface-subtle,#f6fafa); }
  & footer b { font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
  @container (max-width: 640px) { .hai-cot { grid-template-columns: minmax(0, 1fr); } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-the * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
