import type { ReactNode } from "react"
import { ChevronDown } from "lucide-react"

export type Muc = { ten: string; tomTat?: string; noiDung: ReactNode; mo?: boolean }

/** Bấm tiêu đề để mở. Dùng details của trình duyệt nên bàn phím và tìm trong trang chạy sẵn. */
export function MucDongMo({
  muc,
  motMuc,
}: {
  muc: Muc[]
  /** Tên nhóm: đặt thì mỗi lúc chỉ mở một mục. */
  motMuc?: string
}) {
  return muc.map((m) => (
    <details key={m.ten} name={motMuc} open={m.mo}>
      <summary>
        <b>{m.ten}</b>
        {m.tomTat && <span>{m.tomTat}</span>}
        <ChevronDown />
      </summary>
      <div>{m.noiDung}</div>
    </details>
  ))
}

const MUC: Muc[] = [
  {
    ten: "Giao hàng",
    tomTat: "Kho Hà Nội",
    mo: true,
    noiDung: (
      <dl>
        <div>
          <dt>Người nhận</dt>
          <dd>Nhân viên A</dd>
        </div>
        <div>
          <dt>Ngày nhận</dt>
          <dd>22/12/2026, 09:05</dd>
        </div>
      </dl>
    ),
  },
  {
    ten: "Thanh toán",
    tomTat: "Còn nợ 18.500.000 đ",
    noiDung: <p>Đã trả 30.000.000 đ ngày 20/12/2026. Hạn trả phần còn lại: 05/01/2027.</p>,
  },
  {
    ten: "Ghi chú nội bộ",
    noiDung: <p>Thùng số 3 bị móp một góc, đã chụp ảnh gửi nhà cung cấp.</p>,
  },
]
/** Phần phụ của trang phiếu. Thông tin bắt buộc phải đọc thì để ngoài, không giấu trong mục đóng. */
export default function ViDu({ muc = MUC }: { muc?: Muc[] } = {}) {
  return (
    <div className="t365-dong-mo">
      <section className="khung">
        <h2>Chi tiết phiếu PN-1024</h2>
        <MucDongMo muc={muc} />
      </section>
      <style>{`

.t365-dong-mo {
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
  & h2 { padding: 16px 16px 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & details { border-top: 1px solid var(--vien); }
  & summary { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 16px; cursor: pointer; list-style: none; }
  & summary::-webkit-details-marker { display: none; }
  & summary:hover { background: var(--color-surface-subtle,#f6fafa); }
  & summary:focus-visible { outline-offset: -3px; }
  & summary b { flex: 1; min-width: 0; font-weight: 500; }
  & summary span { color: var(--phu); font-size: 13px; text-align: right; }
  & summary svg { color: var(--phu); transition: rotate .2s; }
  & [open] summary svg { rotate: 180deg; }
  & details > div { padding: 0 16px 16px; color: var(--phu); text-wrap: pretty; }
  & dl { display: grid; gap: 4px; }
  & dl div { display: grid; grid-template-columns: 112px minmax(0, 1fr); }
  & dd { color: var(--chu); font-variant-numeric: tabular-nums; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-dong-mo * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
