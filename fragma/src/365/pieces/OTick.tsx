import { useState, type FormEvent } from "react"
import { Printer } from "lucide-react"

type Phieu = { ma: string; ncc: string; khoa?: string }
// Dữ liệu giả
const PHIEU: Phieu[] = [
  { ma: "PN-1024", ncc: "Vật tư Minh An" },
  { ma: "PN-1023", ncc: "Phụ tùng Hải Đăng" },
  { ma: "PN-1022", ncc: "Thiết bị Tân Phú" },
  { ma: "PN-1021", ncc: "Điện lạnh Bình Minh", khoa: "Chưa duyệt" },
]
const KHO = [
  { id: "a4", ten: "Khổ A4", moTa: "Có chữ ký" },
  { id: "a5", ten: "Khổ A5", moTa: "Hai phiếu một tờ" },
  { id: "k80", ten: "Giấy cuộn", moTa: "Máy in 80 mm" },
]

/** Ô vuông chọn nhiều, ô tròn chọn đúng một. Bấm vào chữ cũng được. */
export default function InPhieu({
  phieu = PHIEU,
  onIn,
}: { phieu?: Phieu[]; onIn?: (ma: string[], kho: string) => void } = {}) {
  const chonDuoc = phieu.filter((p) => !p.khoa).map((p) => p.ma)
  const [chon, dat] = useState(chonDuoc.slice(0, 2))
  const [kho, datKho] = useState("a4")
  const [bao, datBao] = useState("")
  const [loi, datLoi] = useState(false)
  function gui(e: FormEvent) {
    e.preventDefault()
    datLoi(!chon.length)
    datBao(chon.length ? "Đã gửi " + chon.length + " phiếu tới máy in" : "")
    if (chon.length) onIn?.(chon, kho)
  }
  return (
    <div className="t365-tick">
      <section className="khung">
        <form onSubmit={gui}>
          <fieldset aria-describedby={loi ? "tick-loi" : undefined}>
            <legend>Chọn phiếu cần in</legend>
            <label className="het">
              <input
                type="checkbox"
                checked={chon.length === chonDuoc.length && !!chon.length}
                ref={(x) => {
                  if (x) x.indeterminate = !!chon.length && chon.length < chonDuoc.length
                }}
                onChange={(e) => {
                  dat(e.target.checked ? chonDuoc : [])
                  datLoi(false)
                }}
              />
              <b>Chọn tất cả</b>
              <span>
                {chon.length}/{chonDuoc.length} phiếu
              </span>
            </label>
            {phieu.map((p) => (
              <label key={p.ma} data-khoa={!!p.khoa}>
                <input
                  type="checkbox"
                  disabled={!!p.khoa}
                  checked={chon.includes(p.ma)}
                  onChange={(e) => {
                    dat(e.target.checked ? [...chon, p.ma] : chon.filter((x) => x !== p.ma))
                    datLoi(false)
                  }}
                />
                <b>{p.ma}</b>
                <span>{p.khoa ?? p.ncc}</span>
              </label>
            ))}
            {loi && (
              <p className="loi" id="tick-loi" role="alert">
                Chọn ít nhất một phiếu
              </p>
            )}
          </fieldset>
          <fieldset className="kho">
            <legend>Khổ giấy</legend>
            {KHO.map((k) => (
              <label key={k.id}>
                <input
                  type="radio"
                  name="kho-giay"
                  value={k.id}
                  checked={kho === k.id}
                  onChange={() => datKho(k.id)}
                />
                <b>{k.ten}</b>
                <span>{k.moTa}</span>
              </label>
            ))}
          </fieldset>
          <footer>
            <p role="status">{bao}</p>
            <button type="submit" className="nut" data-kieu="chinh">
              <Printer />
              In {chon.length || ""} phiếu
            </button>
          </footer>
        </form>
      </section>
      <style>{`

.t365-tick {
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
  & fieldset { min-width: 0; padding: 12px 16px; }
  & fieldset + fieldset { box-shadow: 0 -1px 0 var(--vien); }
  & legend { float: left; width: 100%; padding: 0 0 4px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & legend + * { clear: both; }
  & label { display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0 12px; border-radius: 8px; cursor: pointer; }
  & label:hover { background: var(--color-surface-subtle,#f6fafa); }
  & label b { font-weight: 500; }
  & label span { margin-left: auto; color: var(--phu); font-size: 13px; }
  & .het { background: var(--color-surface-subtle,#f6fafa); }
  & [data-khoa="true"] { color: var(--phu); cursor: not-allowed; }
  & input { flex: none; width: 18px; height: 18px; accent-color: var(--nut); cursor: inherit; }
  & .loi { padding: 4px 12px 0; color: var(--do); font-size: 13px; }
  & .kho { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  & .kho legend { grid-column: 1 / -1; }
  & .kho label { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0 8px; padding: 12px; border: 1px solid var(--vien-o); border-radius: 12px; }
  & .kho label:has(:checked) { border-color: var(--dam); background: var(--nhat); box-shadow: inset 0 0 0 1px var(--dam); }
  & .kho span { grid-column: 2; margin: 0; }
  & footer { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  & footer p { flex: 1; color: var(--phu); font-size: 13px; }
  @container (max-width: 480px) { .kho { grid-template-columns: minmax(0, 1fr); } .kho label { padding: 8px 12px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tick * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
