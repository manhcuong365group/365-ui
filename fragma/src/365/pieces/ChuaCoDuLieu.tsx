import type { ComponentType, ReactNode } from "react"
import { ClipboardList, FileUp, Plus, SearchX } from "lucide-react"

/** Nói rõ chưa có gì và việc nên làm tiếp. Người xem không có quyền tạo thì bỏ nút. */
export function ChuaCo({
  icon: Icon = ClipboardList,
  tieuDe,
  children,
  viec,
}: {
  icon?: ComponentType
  tieuDe: string
  children?: ReactNode
  viec?: ReactNode
}) {
  return (
    <div className="chua-co" role="status">
      <i>
        <Icon />
      </i>
      <b>{tieuDe}</b>
      {children && <p>{children}</p>}
      {viec && <div>{viec}</div>}
    </div>
  )
}

export default function ViDu({
  timKhongRa,
  tuTim = "bóng đèn h7",
}: { timKhongRa?: boolean; tuTim?: string } = {}) {
  return (
    <div className="t365-chua-co">
      <section className="khung">
        <h2>Phiếu nhập kho</h2>
        {timKhongRa ? (
          <ChuaCo
            icon={SearchX}
            tieuDe={"Không tìm thấy “" + tuTim + "”"}
            viec={
              <button type="button" className="nut">
                Xoá chữ tìm
              </button>
            }
          >
            Thử mã phiếu hoặc tên nhà cung cấp.
          </ChuaCo>
        ) : (
          <ChuaCo
            tieuDe="Chưa có phiếu nhập"
            viec={
              <>
                <button type="button" className="nut" data-kieu="chinh">
                  <Plus />
                  Tạo phiếu
                </button>
                <button type="button" className="nut">
                  <FileUp />
                  Nhập từ Excel
                </button>
              </>
            }
          >
            Tạo phiếu đầu tiên khi hàng về kho. Phiếu đã lưu sẽ hiện ở đây.
          </ChuaCo>
        )}
      </section>
      <style>{`

.t365-chua-co {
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
  & h2 { padding: 12px 16px; border-bottom: 1px solid var(--vien); font-size: 16px; font-weight: 600; line-height: 24px; }
  & .chua-co { display: grid; justify-items: center; gap: 4px; padding: 48px 24px; text-align: center; }
  & i { display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 8px; border-radius: 12px; background: var(--mo); color: var(--phu); }
  & i svg { width: 22px; height: 22px; }
  & b { font-size: 16px; font-weight: 600; line-height: 24px; overflow-wrap: anywhere; }
  & p { max-width: 44ch; color: var(--phu); text-wrap: balance; }
  & .chua-co div { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chua-co * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
