import { useState, type ButtonHTMLAttributes, type ComponentType } from "react"
import { Check, FileDown, LoaderCircle, Pencil, Printer, Trash2 } from "lucide-react"

type NutProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Mỗi màn hình chỉ một nút "chinh". */
  kieu?: "chinh" | "thuong" | "chim" | "xoa"
  co?: "vua" | "nho"
  icon?: ComponentType<{ className?: string }>
  dangChay?: boolean
}

/** Nút chỉ có icon thì bỏ trống children và phải có aria-label. */
export function Nut({
  kieu = "thuong",
  co = "vua",
  icon: Icon,
  dangChay,
  children,
  onClick,
  ...props
}: NutProps) {
  return (
    <button
      type="button"
      {...props}
      className="nut"
      data-kieu={kieu}
      data-co={co}
      data-vuong={!children}
      aria-busy={dangChay}
      aria-disabled={dangChay}
      onClick={dangChay ? (e) => e.preventDefault() : onClick}
    >
      {dangChay ? <LoaderCircle className="quay" /> : Icon && <Icon />}
      {children}
    </button>
  )
}

/** Nút trong đầu trang phiếu. `onDuyet` lưu lên máy chủ, ném lỗi thì hiện câu báo và cho bấm lại. */
export default function NutBam({
  ma = "PN-1024",
  dong = [
    ["Nhà cung cấp", "Vật tư Minh An"],
    ["Kho nhận", "Kho Hà Nội"],
    ["Ngày nhập", "22/12/2026"],
    ["Tổng tiền", "48.500.000 đ"],
  ],
  onDuyet = () => new Promise((xong) => setTimeout(xong, 900)),
}: { ma?: string; dong?: [string, string][]; onDuyet?: () => Promise<unknown> } = {}) {
  const [buoc, dat] = useState<"cho" | "dang" | "xong" | "loi">("cho")
  async function duyet() {
    dat("dang")
    try {
      await onDuyet()
      dat("xong")
    } catch {
      dat("loi")
    }
  }
  return (
    <div className="t365-nut">
      <header>
        <div>
          <h2>Phiếu nhập {ma}</h2>
          <p role="status">
            {buoc === "xong"
              ? "Đã duyệt"
              : buoc === "loi"
                ? "Chưa duyệt được, bấm lại sau ít phút"
                : "Chờ duyệt"}
          </p>
        </div>
        <div className="hang">
          <Nut kieu="chim" icon={Printer} aria-label={"In phiếu " + ma} />
          <Nut icon={FileDown}>Xuất Excel</Nut>
          {buoc === "xong" ? (
            <Nut icon={Check} disabled>
              Đã duyệt
            </Nut>
          ) : (
            <Nut kieu="chinh" icon={Check} dangChay={buoc === "dang"} onClick={duyet}>
              {buoc === "dang" ? "Đang duyệt" : "Duyệt phiếu"}
            </Nut>
          )}
        </div>
      </header>
      <section className="phieu">
        <dl>
          {dong.map(([ten, chu]) => (
            <div key={ten}>
              <dt>{ten}</dt>
              <dd>{chu}</dd>
            </div>
          ))}
        </dl>
        <footer>
          <Nut co="nho" icon={Pencil}>
            Sửa phiếu
          </Nut>
          <Nut co="nho" kieu="xoa" icon={Trash2}>
            Xoá phiếu
          </Nut>
        </footer>
      </section>
      <section className="bang-kieu" aria-label="Các kiểu nút">
        {(
          [
            ["Chính", "chinh", "Lưu phiếu"],
            ["Thường", "thuong", "Lưu nháp"],
            ["Chìm", "chim", "Bỏ qua"],
            ["Xoá", "xoa", "Xoá phiếu"],
          ] as const
        ).map(([ten, kieu, chu]) => (
          <div key={kieu}>
            <span>{ten}</span>
            <Nut kieu={kieu}>{chu}</Nut>
            <Nut kieu={kieu} disabled>
              Đang khoá
            </Nut>
            <Nut kieu={kieu} dangChay>
              Đang lưu
            </Nut>
          </div>
        ))}
      </section>
      <style>{`
.t365-nut {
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
  align-content: start;
  gap: 16px;
  padding: 16px;
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  & h2 { font-size: 20px; font-weight: 600; line-height: 28px; }
  & header p { color: var(--phu); }
  & .hang { display: flex; flex-wrap: wrap; gap: 8px; }
  & section { border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 16px; padding: 16px; }
  & dt { color: var(--phu); font-size: 13px; }
  & dd { font-weight: 600; font-variant-numeric: tabular-nums; }
  & footer { display: flex; justify-content: flex-end; gap: 8px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  & .bang-kieu { padding: 4px 16px; }
  & .bang-kieu div { display: grid; grid-template-columns: 80px repeat(3, max-content); align-items: center; gap: 12px; padding: 8px 0; }
  & .bang-kieu .nut { min-width: 128px; }
  & .bang-kieu div + div { border-top: 1px solid var(--vien); }
  & .bang-kieu span { color: var(--phu); }
  & .nut[data-vuong="true"] { width: 40px; padding: 0; }
  @container (max-width: 640px) {
    .bang-kieu div { display: flex; flex-wrap: wrap; gap: 8px; }
    .bang-kieu span { width: 100%; }
    .bang-kieu .nut { flex: 1; min-width: 0; gap: 4px; padding: 0 4px; }
    .nut[data-vuong="true"] { width: 44px; }
    .hang { width: 100%; }
    .hang .nut:not([data-vuong="true"]) { flex: 1; padding: 0 12px; }
    dl { grid-template-columns: 1fr 1fr; }
  }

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

  & .nut[data-co="nho"] { min-height: 32px; padding: 0 12px; font-size: 13px; }
  @media (pointer: coarse) { & .nut[data-co="nho"] { min-height: 44px; } }
  @container (max-width: 640px) { .nut[data-co="nho"] { min-height: 44px; } }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-nut * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
