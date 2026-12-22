import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"

export type Goi = {
  id: string
  ten: string
  hopVoi: string
  nhan?: string
  /** Giá theo từng nhóm xe, cùng thứ tự với `nhomXe`. */
  gia: number[]
  dong: string[]
}

// Dữ liệu mẫu: cấu hình và giá tham khảo trên auto365.vn, xem ngày 22/12/2026.
const GOI: Goi[] = [
  {
    id: "ceramic-nr",
    ten: "3M Ceramic NR",
    hopVoi: "Ưu tiên chi phí",
    gia: [5900000, 7900000, 9500000],
    dong: ["Kính lái NR 35", "Sườn và lưng NR 25, 15 hoặc 5"],
  },
  {
    id: "crystalline-hybrid",
    ten: "Crystalline Hybrid",
    hopVoi: "Kính lái Crystalline",
    nhan: "Khuyên dùng",
    gia: [9000000, 10800000, 12500000],
    dong: ["Kính lái CR BLK 60 hoặc 50", "Sườn và lưng NR 25, 15 hoặc 5"],
  },
  {
    id: "crystalline-cr-blk",
    ten: "3M Crystalline CR BLK",
    hopVoi: "CR BLK đồng bộ",
    gia: [12200000, 14800000, 17600000],
    dong: ["Kính lái CR BLK 60 hoặc 50", "Sườn và lưng CR BLK 35 hoặc 15"],
  },
]

/** Chọn nhóm xe thì giá cả ba gói đổi theo. */
export default function GoiPhim({
  tieuDe = "Gói dán phim cách nhiệt",
  nhomXe = ["Minicar", "Sedan", "SUV / MPV"],
  goi = GOI,
  ghiChu = "Giá tham khảo, đã gồm VAT. Crystalline Hybrid là cấu hình Auto365 phối từ các dòng phim 3M.",
  onChon,
}: {
  tieuDe?: string
  nhomXe?: string[]
  goi?: Goi[]
  ghiChu?: string
  onChon?: (id: string, nhomXe: string) => void
} = {}) {
  const [xe, chonXe] = useState(Math.min(1, nhomXe.length - 1))
  const [dang, chon] = useState("")
  return (
    <div className="t365-goi">
      <header>
        <h2>{tieuDe}</h2>
        <div className="xe" role="group" aria-label="Nhóm xe">
          {nhomXe.map((x, i) => (
            <button type="button" key={x} aria-pressed={i === xe} onClick={() => chonXe(i)}>
              {x}
            </button>
          ))}
        </div>
      </header>
      <div className="cac-goi">
        {goi.map((g) => (
          <article key={g.id} data-nhan={!!g.nhan}>
            <h3>{g.ten}</h3>
            <p className="hop-voi">{g.nhan ? <b>{g.nhan}</b> : g.hopVoi}</p>
            <p className="gia">
              {g.gia[xe] ? g.gia[xe].toLocaleString("vi-VN") + " đ" : "Liên hệ"}
            </p>
            <ul>
              {g.dong.map((d) => (
                <li key={d}>
                  <Check />
                  {d}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="nut"
              data-kieu={g.nhan ? "chinh" : undefined}
              aria-pressed={dang === g.id}
              aria-label={"Chọn " + g.ten}
              onClick={() => {
                chon(g.id)
                onChon?.(g.id, nhomXe[xe])
              }}
            >
              {dang === g.id ? "Đã chọn" : "Chọn gói này"}
              {dang === g.id ? <Check /> : <ArrowRight />}
            </button>
          </article>
        ))}
      </div>
      <p className="ghi-chu">{ghiChu}</p>
      <style>{`
.t365-goi {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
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
  background: var(--the);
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
  padding: 16px;
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
  & h2 { font-size: 20px; font-weight: 600; line-height: 28px; }
  & .xe { display: flex; padding: 4px; border-radius: 12px; background: var(--mo); }
  & .xe button { flex: 1; min-height: 40px; padding: 0 16px; border-radius: 8px; color: var(--phu); font-weight: 500; white-space: nowrap; }
  & .xe button:hover { color: var(--chu); }
  & .xe [aria-pressed="true"] { background: var(--the); box-shadow: 0 1px 2px #10182826; color: var(--chu); font-weight: 600; }
  & .cac-goi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
  & article { display: flex; flex-direction: column; min-width: 0; padding: 24px; border: 1px solid var(--vien); border-radius: 12px; }
  & [data-nhan="true"] { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); }
  & h3 { font-size: 16px; font-weight: 600; line-height: 24px; }
  & .hop-voi { color: var(--phu); }
  & .hop-voi b { color: var(--dam); font-weight: 600; }
  & .gia { margin-top: 12px; font-size: 24px; font-weight: 600; line-height: 32px; font-variant-numeric: tabular-nums; white-space: nowrap; }
  & ul { display: grid; gap: 8px; margin: 12px 0 24px; }
  & li { display: flex; gap: 8px; }
  & li svg { margin-top: 2px; color: var(--dam); }
  & article .nut { width: 100%; margin-top: auto; }
  & .ghi-chu { margin-top: 16px; color: var(--phu); font-size: 13px; }
  @container (max-width: 720px) {
    .xe { width: 100%; }
    .xe button { min-height: 44px; padding: 0 8px; }
    .cac-goi { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    article { padding: 16px; }
    ul { margin-bottom: 16px; }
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
}
@media (prefers-reduced-motion: reduce) {
  .t365-goi * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
