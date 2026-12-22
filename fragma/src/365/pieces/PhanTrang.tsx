import { useState } from "react"
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react"

/** Trang đầu, trang cuối và quanh trang đang xem. Số 0 là dấu ba chấm. */
export function cacTrang(trang: number, tong: number) {
  const ds = [...new Set([1, trang - 1, trang, trang + 1, tong])]
    .filter((t) => t > 0 && t <= tong)
    .flatMap((t, i, a) =>
      i && t - a[i - 1] === 2 ? [t - 1, t] : i && t - a[i - 1] > 2 ? [0, t] : [t],
    )
  return ds
}

export function PhanTrang({
  trang,
  tong,
  onDoi,
  khoa,
}: {
  trang: number
  tong: number
  onDoi: (trang: number) => void
  khoa?: boolean
}) {
  return (
    <nav aria-label="Phân trang">
      <button
        type="button"
        aria-label="Trang trước"
        disabled={khoa || trang <= 1}
        onClick={() => onDoi(trang - 1)}
      >
        <ChevronLeft />
      </button>
      {cacTrang(trang, tong).map((t, i) =>
        t ? (
          <button
            type="button"
            className="so"
            key={t}
            aria-label={"Trang " + t}
            aria-current={t === trang ? "page" : undefined}
            disabled={khoa}
            onClick={() => onDoi(t)}
          >
            {t}
          </button>
        ) : (
          <span className="so" key={"c" + i} aria-hidden="true">
            <Ellipsis />
          </span>
        ),
      )}
      <p>
        Trang {trang}/{tong}
      </p>
      <button
        type="button"
        aria-label="Trang sau"
        disabled={khoa || trang >= tong}
        onClick={() => onDoi(trang + 1)}
      >
        <ChevronRight />
      </button>
    </nav>
  )
}

const NCC = ["Vật tư Minh An", "Phụ tùng Hải Đăng", "Thiết bị Tân Phú", "Điện lạnh Bình Minh"]

/** Dưới bảng: đang xem dòng nào, số dòng mỗi trang và các trang. Dữ liệu giả. */
export default function ViDu({ tongDong = 214, khoa }: { tongDong?: number; khoa?: boolean } = {}) {
  const [moiTrang, datMoi] = useState(4)
  const [trang, sang] = useState(7)
  const tong = Math.max(1, Math.ceil(tongDong / moiTrang))
  const o = Math.min(trang, tong)
  const dau = (o - 1) * moiTrang
  const so = Math.min(moiTrang, tongDong - dau)
  return (
    <div className="t365-trang">
      <section className="khung" aria-label="Phiếu nhập">
        <ul aria-busy={khoa}>
          {Array.from({ length: so }, (_, i) => (
            <li key={dau + i}>
              <b>PN-{1024 - dau - i}</b>
              <span>{NCC[(dau + i) % NCC.length]}</span>
            </li>
          ))}
        </ul>
        <footer>
          <p role="status">
            Phiếu {dau + 1} đến {dau + so} trong {tongDong}
          </p>
          <label>
            Mỗi trang
            <select
              value={moiTrang}
              disabled={khoa}
              onChange={(e) => {
                // Giữ nguyên dòng đầu đang xem.
                const moi = +e.target.value
                datMoi(moi)
                sang(Math.floor(dau / moi) + 1)
              }}
            >
              {[4, 8, 12].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <PhanTrang trang={o} tong={tong} onDoi={sang} khoa={khoa} />
        </footer>
      </section>
      <style>{`

.t365-trang {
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
  & > section { width: min(100%, 860px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & ul[aria-busy="true"] { opacity: .5; }
  & li { display: flex; align-items: center; gap: 16px; min-height: 44px; padding: 0 16px; border-bottom: 1px solid var(--vien); }
  & li b { width: 72px; color: var(--dam); font-weight: 600; font-variant-numeric: tabular-nums; }
  & footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding: 8px 16px; color: var(--phu); font-variant-numeric: tabular-nums; }
  & footer > p { flex: 1; min-width: 0; }
  & label { display: flex; align-items: center; gap: 8px; }
  & select { height: 40px; padding: 0 8px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); color: var(--chu); }
  & nav { display: flex; align-items: center; gap: 4px; }
  & nav p { display: none; }
  & nav button, & nav span { display: grid; place-items: center; min-width: 40px; height: 40px; padding: 0 4px; border: 1px solid transparent; border-radius: 12px; color: var(--chu); }
  & nav button:hover { background: var(--mo); }
  & nav [aria-current="page"] { border-color: var(--vien-o); background: var(--the); color: var(--dam); font-weight: 600; box-shadow: 0 1px 2px #1018280d; }
  & nav button:disabled { opacity: .45; cursor: not-allowed; }
  @media (pointer: coarse) { & nav button, & nav span, & select { min-width: 44px; height: 44px; } }
  @container (max-width: 640px) {
    footer { justify-content: space-between; }
    footer > p { flex: none; min-width: 0; }
    nav { flex: 1 1 100%; justify-content: space-between; }
    nav .so { display: none; }
    nav p { display: block; }
    nav button { min-width: 44px; height: 44px; border-color: var(--vien-o); }
    select { height: 44px; font-size: 16px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-trang * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
