import { useState } from "react"
import { ChevronRight } from "lucide-react"

type Phieu = { ma: string; ncc: string; tien: number; tt: string }
// Dữ liệu giả
const PHIEU: Phieu[] = [
  { ma: "PN-1024", ncc: "Vật tư Minh An", tien: 48500000, tt: "Chờ duyệt" },
  { ma: "PN-1023", ncc: "Phụ tùng Hải Đăng", tien: 12750000, tt: "Đã nhập" },
  { ma: "PN-1022", ncc: "Thiết bị Tân Phú", tien: 96200000, tt: "Đã nhập" },
  { ma: "PN-1021", ncc: "Vật tư Minh An", tien: 7300000, tt: "Từ chối" },
]

/** Đầu màn hình điện thoại: hai con số, hàng chip lọc cuộn ngang, danh sách bên dưới. */
export default function SoLieuMay({ phieu = PHIEU }: { phieu?: Phieu[] } = {}) {
  const [loc, dat] = useState("")
  const nhom = ["", ...new Set(phieu.map((p) => p.tt))]
  const ds = phieu.filter((p) => !loc || p.tt === loc)
  const cho = phieu.filter((p) => p.tt === "Chờ duyệt").length
  return (
    <div className="t365-so-may">
      <div className="may">
        <h2>
          <a href="#phieu-nhap">
            Phiếu nhập
            <ChevronRight />
          </a>
        </h2>
        <dl>
          <div>
            <dt>Hôm nay</dt>
            <dd>{phieu.length}</dd>
          </div>
          <div>
            <dt>Chờ duyệt</dt>
            <dd>{cho}</dd>
          </div>
        </dl>
        <div className="chip" role="group" aria-label="Lọc theo trạng thái">
          {nhom.map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={loc === t}
              onClick={(e) => {
                dat(t)
                const h = e.currentTarget.parentElement!
                h.scrollTo({ left: e.currentTarget.offsetLeft - h.clientWidth / 3 })
              }}
            >
              <span>
                {t || "Tất cả"} {phieu.filter((p) => !t || p.tt === t).length}
              </span>
            </button>
          ))}
        </div>
        <ul>
          {ds.map((p) => (
            <li key={p.ma}>
              <a href={"#" + p.ma}>
                <span>
                  <b>{p.ma}</b>
                  <small>{p.ncc}</small>
                </span>
                <span>
                  <b>{p.tien.toLocaleString("vi-VN")} đ</b>
                  <small>{p.tt}</small>
                </span>
              </a>
            </li>
          ))}
          {!ds.length && <li className="het">Hôm nay chưa có phiếu</li>}
        </ul>
      </div>
      <style>{`

.t365-so-may {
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
  & > section { width: min(100%, 390px); }
  & .may { position: relative; display: flex; flex-direction: column; width: min(100%, 390px); height: 440px; overflow: hidden; border: 1px solid var(--vien); border-radius: 16px; background: var(--color-canvas,#f3f8f8); box-shadow: 0 1px 2px #1018280a; }
  & h2 a { display: inline-flex; align-items: center; gap: 4px; min-height: 52px; padding: 0 16px; font-size: 20px; font-weight: 600; }
  & dl { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 0 16px; }
  & dl div { padding: 12px 16px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & dt { color: var(--phu); font-size: 13px; }
  & dd { font-size: 24px; font-weight: 600; line-height: 32px; font-variant-numeric: tabular-nums; }
  & .chip { position: relative; display: flex; flex: none; gap: 8px; padding: 6px 16px; overflow-x: auto; scrollbar-width: none; }
  & .chip button { flex: none; min-height: 44px; }
  & .chip span { display: block; padding: 6px 14px; border: 1px solid var(--vien-o); border-radius: 99px; background: var(--the); font-variant-numeric: tabular-nums; }
  & .chip button:hover span { background: var(--mo); }
  & .chip [aria-pressed="true"] span { border-color: transparent; background: var(--nut) !important; color: var(--tren); font-weight: 600; }
  & ul { flex: 1; min-height: 0; margin: 0 16px 16px; overflow-y: auto; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & li + li { border-top: 1px solid var(--vien); }
  & li a { display: flex; justify-content: space-between; gap: 12px; padding: 12px 16px; }
  & li a:hover { background: var(--mo); }
  & li a:focus-visible { outline-offset: -3px; }
  & li span { display: grid; min-width: 0; }
  & li span:last-child { flex: none; text-align: right; }
  & li b { font-weight: 600; font-variant-numeric: tabular-nums; }
  & li small { color: var(--phu); font-size: 13px; }
  & .het { padding: 32px 16px; color: var(--phu); text-align: center; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-so-may * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
