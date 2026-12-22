/* Dựng từ PlanSwitch của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useState } from "react"
import { ArrowRight, Check, Minus } from "lucide-react"

/** `gia` là chữ đã định dạng, bỏ trống thì hiện Liên hệ. `co: false` là dòng gói này không có. */
export type Goi = {
  id: string
  ten: string
  gia?: string
  ghiChu?: string
  nhan?: string
  dong: { chu: string; co?: boolean }[]
}

// Giá và nội dung ví dụ, thay bằng bảng giá thật.
const VI_DU: Goi[] = [
  {
    id: "co-ban",
    ten: "Gói ví dụ A",
    gia: "1.000.000 đ",
    ghiChu: "Giá ví dụ, xe 5 chỗ",
    dong: [{ chu: "Kính lái" }, { chu: "Kính sườn", co: false }, { chu: "Kính hậu", co: false }],
  },
  {
    id: "day-du",
    ten: "Gói ví dụ B",
    gia: "2.000.000 đ",
    ghiChu: "Giá ví dụ, xe 5 chỗ",
    nhan: "Đủ kính",
    dong: [{ chu: "Kính lái" }, { chu: "Kính sườn" }, { chu: "Kính hậu" }],
  },
]

export default function GoiPhim({
  tieuDe = "Gói dán phim",
  goi = VI_DU,
  onChon,
}: { tieuDe?: string; goi?: Goi[]; onChon?: (id: string) => void } = {}) {
  const [dang, chon] = useState("")
  return (
    <div className="t365-goi">
      <h3>{tieuDe}</h3>
      <div className="cac-goi">
        {goi.map((g) => (
          <article key={g.id} data-chon={dang === g.id}>
            <header>
              <b>{g.ten}</b>
              {g.nhan && <span>{g.nhan}</span>}
            </header>
            <p>
              <strong>{g.gia ?? "Liên hệ"}</strong>
              {g.ghiChu}
            </p>
            <ul>
              {g.dong.map((d) => (
                <li key={d.chu} data-co={d.co !== false}>
                  {d.co === false ? <Minus aria-label="Không có" /> : <Check aria-label="Có" />}
                  {d.chu}
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-pressed={dang === g.id}
              aria-label={"Chọn " + g.ten}
              onClick={() => {
                chon(g.id)
                onChon?.(g.id)
              }}
            >
              {dang === g.id ? "Đã chọn" : "Chọn gói"}
              {dang === g.id ? <Check /> : <ArrowRight />}
            </button>
          </article>
        ))}
      </div>
      <style>{`
.t365-goi {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
  --tren: var(--color-primary-fg,#ffffff);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --nen: var(--color-surface,#ffffff);
  --vien: var(--color-border,#dfe9ea);
  position: relative;
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--nen);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  & *, & *::before { box-sizing: border-box; }
  & button, & input { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  & button { cursor: pointer; }
  & :focus-visible { outline: 2px solid var(--dam); outline-offset: 2px; }
  & svg.lucide { flex: none; width: 20px; height: 20px; }
  padding: 16px;
  & h3 { margin: 0 0 12px; font-size: 20px; line-height: 28px; font-weight: 600; }
  & .cac-goi { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 12px; }
  & article { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border: 1px solid var(--vien); border-radius: 12px; }
  & [data-chon="true"] { border-color: var(--chinh); box-shadow: 0 0 0 1px var(--chinh); }
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 8px; }
  & b { font-size: 16px; font-weight: 600; line-height: 24px; }
  & header span { padding: 2px 8px; border-radius: 6px; background: var(--nhat); color: var(--dam); font-size: 13px; font-weight: 600; }
  & p { margin: 0; color: var(--phu); font: inherit; letter-spacing: 0; }
  & strong { display: block; color: var(--dam); font-size: 20px; font-weight: 600; line-height: 28px; font-variant-numeric: tabular-nums; }
  & ul { display: grid; gap: 8px; margin: 0 0 auto; padding: 0; list-style: none; }
  & li { display: flex; gap: 8px; }
  & li svg.lucide { width: 18px; color: var(--dam); }
  & [data-co="false"], & [data-co="false"] svg.lucide { color: var(--phu); }
  & button { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; border: 1px solid var(--chinh); border-radius: 8px; color: var(--dam); font-weight: 600; transition: background-color .15s; }
  & button:hover { background: var(--nhat); }
  & button[aria-pressed="true"] { background: var(--chinh); color: var(--tren); }
}
@media (prefers-reduced-motion: reduce) {
  .t365-goi * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
