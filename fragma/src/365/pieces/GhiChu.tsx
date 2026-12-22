import type { ComponentType, ReactNode } from "react"
import { Lightbulb } from "lucide-react"

/** Lưu ý thêm cho một phần của trang. Lỗi hay kết quả thì dùng Khung thông báo. Mỗi phần tối đa một ghi chú. */
export function GhiChu({
  tieuDe,
  icon: Icon = Lightbulb,
  children,
}: {
  tieuDe?: string
  icon?: ComponentType
  children: ReactNode
}) {
  return (
    <aside role="note">
      <Icon />
      <div>
        {tieuDe && <b>{tieuDe}</b>}
        {children}
      </div>
    </aside>
  )
}

export default function ViDu() {
  return (
    <div className="t365-ghi-chu">
      <section className="khung">
        <h2>Nhập hàng từ file Excel</h2>
        <ol>
          <li>Tải file mẫu về máy và điền mã hàng, số lượng, đơn giá.</li>
          <li>Chọn kho nhận rồi tải file lên.</li>
          <li>Xem lại các dòng báo đỏ, sửa xong mới bấm Lưu phiếu.</li>
        </ol>
        <GhiChu tieuDe="Mã hàng phải có sẵn trong kho">
          <p>
            Hàng mới thì tạo mã trước ở trang <a href="#danh-muc">Danh mục hàng</a>, nếu không cả
            dòng đó sẽ bị bỏ qua.
          </p>
        </GhiChu>
      </section>
      <style>{`

.t365-ghi-chu {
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
  & > section { width: min(100%, 600px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & .khung { padding: 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & ol { display: grid; gap: 4px; margin: 8px 0 16px; padding-left: 20px; list-style: decimal; }
  & li::marker { color: var(--phu); font-variant-numeric: tabular-nums; }
  & aside { display: flex; gap: 12px; padding: 12px 16px; border-radius: 12px; background: var(--nhat); }
  & aside > svg { margin-top: 2px; color: var(--dam); }
  & aside b { display: block; font-weight: 600; }
  & aside a { color: var(--dam); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-ghi-chu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
