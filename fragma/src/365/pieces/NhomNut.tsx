import { useId, useState } from "react"

/** Chọn một trong 2 đến 4 cách xem. Bên trong là ô chọn tròn thật nên phím mũi tên chạy sẵn. */
export function NhomNut<T extends string>({
  nhan,
  chon,
  muc,
  khoa,
  onDoi,
}: {
  /** Nói rõ đang chọn gì, dành cho trình đọc màn hình. */
  nhan: string
  chon: T
  muc: readonly { id: T; ten: string; khoa?: boolean }[]
  khoa?: boolean
  onDoi: (id: T) => void
}) {
  const ten = useId()
  return (
    <div className="nhom" role="radiogroup" aria-label={nhan}>
      {muc.map((m) => (
        <label key={m.id}>
          <input
            type="radio"
            name={ten}
            checked={chon === m.id}
            disabled={khoa || m.khoa}
            onChange={() => onDoi(m.id)}
          />
          <span>{m.ten}</span>
        </label>
      ))}
    </div>
  )
}

// Dữ liệu giả
const KY = {
  ngay: { ten: "Ngày", moTa: "Hôm nay, 22/12/2026", so: [18, 11, 7] },
  tuan: { ten: "Tuần", moTa: "Từ 21/12 đến 27/12/2026", so: [64, 52, 29] },
  thang: { ten: "Tháng", moTa: "Tháng 12/2026", so: [412, 388, 175] },
}
type Ky = keyof typeof KY
const KHO = ["Hà Nội", "Sài Gòn", "Đà Nẵng"]

export default function ViDu({ khoa = false }: { khoa?: boolean } = {}) {
  const [ky, datKy] = useState<Ky>("tuan")
  const { moTa, so } = KY[ky]
  const tong = so.reduce((a, b) => a + b)
  return (
    <div className="t365-nhom-nut">
      <section className="khung" aria-label="Phiếu xuất theo kho">
        <header>
          <div>
            <h2>Phiếu xuất theo kho</h2>
            <p aria-live="polite">{moTa}</p>
          </div>
          <NhomNut
            nhan="Xem theo"
            chon={ky}
            khoa={khoa}
            onDoi={datKy}
            muc={(Object.keys(KY) as Ky[]).map((id) => ({ id, ten: KY[id].ten }))}
          />
        </header>
        <dl>
          {KHO.map((k, i) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                <i style={{ width: (so[i] / Math.max(...so)) * 100 + "%" }} />
              </dd>
              <dd>{so[i]} phiếu</dd>
            </div>
          ))}
        </dl>
        <footer>
          Tổng <b>{tong} phiếu</b>
        </footer>
      </section>
      <style>{`

.t365-nhom-nut {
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
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; }
  & h2 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header p, & dt { color: var(--phu); }
  & .nhom { display: inline-flex; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280d; }
  & .nhom label { position: relative; flex: 1; cursor: pointer; }
  & .nhom label + label { border-left: 1px solid var(--vien-o); }
  & .nhom input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: inherit; }
  & .nhom span { display: grid; place-items: center; min-width: 64px; min-height: 38px; padding: 0 16px; font-weight: 500; white-space: nowrap; }
  & .nhom label:first-child span { border-radius: 11px 0 0 11px; }
  & .nhom label:last-child span { border-radius: 0 11px 11px 0; }
  & .nhom label:hover span { background: var(--mo); }
  & .nhom :checked + span { background: var(--nhat) !important; color: var(--dam); font-weight: 600; box-shadow: inset 0 0 0 1px var(--dam); }
  & .nhom :focus-visible + span { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 1px; }
  & .nhom label:has(:disabled) { cursor: not-allowed; opacity: .55; }
  & dl { border-top: 1px solid var(--vien); padding: 8px 16px; }
  & dl div { display: grid; grid-template-columns: 72px minmax(0, 1fr) 80px; align-items: center; gap: 12px; min-height: 40px; }
  & dd:last-child { text-align: right; font-variant-numeric: tabular-nums; }
  & i { display: block; height: 8px; border-radius: 0 4px 4px 0; background: var(--dam); transition: width .25s; }
  & footer { padding: 12px 16px; border-top: 1px solid var(--vien); color: var(--phu); text-align: right; }
  & footer b { color: var(--chu); font-weight: 600; font-variant-numeric: tabular-nums; }
  @media (pointer: coarse) { & .nhom span { min-height: 44px; } }
  @container (max-width: 480px) { .nhom { width: 100%; } .nhom span { min-height: 44px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-nhom-nut * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
