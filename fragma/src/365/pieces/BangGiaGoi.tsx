import { Check, ChevronDown, MessageCircle, Minus, Phone } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")
type LienHe = { dienThoai: string; zalo: string }
/** Web chỉ mời gọi hotline và nhắn Zalo. */
function NutGoi({ dienThoai, zalo }: LienHe) {
  return (
    <div className="nuts">
      <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
        <Phone />
        Gọi {soDep(dienThoai)}
      </a>
      <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        Nhắn Zalo
      </a>
    </div>
  )
}
type Goi = { ten: string; gia?: number; hopVoi: string; noiBat?: string; dong: string[] }
// Dữ liệu mẫu: tên gói và giá là ví dụ, thay bằng bảng giá thật của cửa hàng.
const GOI: Goi[] = [
  {
    ten: "Gói mẫu A",
    gia: 200000,
    hopVoi: "Xe đi hằng ngày",
    dong: ["Rửa ngoài xe", "Hút bụi khoang lái"],
  },
  {
    ten: "Gói mẫu B",
    gia: 400000,
    hopVoi: "Trước chuyến đi xa",
    dong: ["Mọi việc của gói A", "Lau nhựa và da", "Dưỡng lốp"],
  },
  {
    ten: "Gói mẫu C",
    gia: 800000,
    hopVoi: "Nội thất bẩn lâu ngày",
    noiBat: "Đủ việc nhất cho nội thất",
    dong: ["Mọi việc của gói B", "Giặt ghế và trần", "Khử mùi điều hoà"],
  },
  {
    ten: "Gói mẫu D",
    hopVoi: "Sơn xước nhẹ",
    dong: ["Mọi việc của gói A", "Tẩy bụi bám sơn", "Đánh bóng, phủ bảo vệ"],
  },
]
const SO_SANH = [
  { ten: "Rửa ngoài xe", co: [true, true, true, true] },
  { ten: "Hút bụi khoang lái", co: [true, true, true, true] },
  { ten: "Lau nhựa và da", co: [false, true, true, false] },
  { ten: "Giặt ghế và trần", co: [false, false, true, false] },
  { ten: "Đánh bóng sơn", co: [false, false, false, true] },
]

/** Bốn gói cạnh nhau và bảng so từng việc. Mỗi gói ghi rõ hợp với ai, chốt bằng gọi hoặc nhắn Zalo. */
export default function BangGiaGoi({
  tieuDe = "Bảng giá chăm sóc xe",
  ghiChu = "Tên gói và giá là dữ liệu mẫu. Giá thật tuỳ cỡ xe, gọi để hỏi đúng xe của bạn.",
  goi = GOI,
  soSanh = SO_SANH,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  ghiChu?: string
  goi?: Goi[]
  soSanh?: { ten: string; co: boolean[] }[]
} & Partial<LienHe> = {}) {
  return (
    <div className="t365-bang-gia">
      <section className="rong">
        <header>
          <div>
            <h2>{tieuDe}</h2>
            <p className="phu">{ghiChu}</p>
          </div>
          <NutGoi dienThoai={dienThoai} zalo={zalo} />
        </header>
        <div className="luoi">
          {goi.map((g) => (
            <article key={g.ten} data-noi-bat={!!g.noiBat}>
              <h3>{g.ten}</h3>
              <p className="phu">{g.hopVoi}</p>
              <p className="gia">{g.gia ? g.gia.toLocaleString("vi-VN") + " đ" : "Liên hệ"}</p>
              <ul>
                {g.dong.map((d) => (
                  <li key={d}>
                    <Check />
                    {d}
                  </li>
                ))}
              </ul>
              {g.noiBat && <p className="ly-do">{g.noiBat}</p>}
            </article>
          ))}
        </div>
        <details open>
          <summary>
            So từng việc trong các gói
            <ChevronDown />
          </summary>
          <div className="bang" tabIndex={0} role="region" aria-label="So sánh các gói">
            <table>
              <thead>
                <tr>
                  <th scope="col">Việc</th>
                  {goi.map((g) => (
                    <th scope="col" key={g.ten}>
                      {g.ten}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {soSanh.map((s) => (
                  <tr key={s.ten}>
                    <th scope="row">{s.ten}</th>
                    {s.co.map((c, i) => (
                      <td key={goi[i].ten}>
                        {c ? <Check /> : <Minus />}
                        <span className="an">{c ? "Có" : "Không"}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>
      <style>{`

.t365-bang-gia {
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
  & .an { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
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
  & [hidden] { display: none !important; }
  font-size: 16px;
  line-height: 24px;
  & h1 { margin: 0; font-size: 30px; font-weight: 600; line-height: 38px; letter-spacing: 0; text-wrap: balance; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & h3 { font-weight: 600; }
  & figure { margin: 0; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & img { display: block; max-width: 100%; }
  & .rong { width: 100%; max-width: 1296px; margin-inline: auto; padding-inline: 24px; }
  & .khoi { padding-block: 24px; }
  & .phu { color: var(--phu); font-size: 14px; line-height: 20px; }
  & .dau-khoi { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; margin-bottom: 16px; }
  & .dau-khoi h2 { display: flex; align-items: center; gap: 10px; }
  & .dau-khoi h2 svg { width: 22px; height: 22px; color: var(--dam); }
  & .dau-khoi > a { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-size: 14px; font-weight: 600; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & .nut { min-height: 44px; font-size: 14px; }
  @container (max-width: 900px) { .rong { padding-inline: 16px; } .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 640px) {
    h1 { font-size: 24px; line-height: 32px; }
    h2 { font-size: 20px; line-height: 28px; }
    .rong { padding-inline: 12px; }
    .khoi { padding-block: 16px; }
    .luoi { gap: 12px; }
    .nuts .nut { flex: 1 1 auto; }
  }
  padding-block: 32px;
  & header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px; margin-bottom: 24px; }
  & header .phu { margin-top: 4px; }
  & article { display: flex; flex-direction: column; min-width: 0; padding: 24px; border: 1px solid var(--vien); border-radius: 12px; }
  & [data-noi-bat="true"] { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); }
  & .gia { margin-block: 16px; font-size: 24px; font-weight: 600; line-height: 32px; font-variant-numeric: tabular-nums; }
  & ul { display: grid; gap: 8px; font-size: 14px; line-height: 20px; }
  & li { display: flex; gap: 8px; }
  & li svg { margin-top: 2px; color: var(--dam); }
  & .ly-do { margin-top: auto; padding-top: 16px; color: var(--dam); font-size: 14px; font-weight: 600; line-height: 20px; }
  & details { margin-top: 24px; }
  & summary { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; color: var(--dam); font-weight: 600; cursor: pointer; }
  & summary svg { transition: rotate .2s; }
  & [open] summary svg { rotate: 180deg; }
  & summary:hover { text-decoration: underline; text-underline-offset: 4px; }
  & .bang { margin-top: 8px; overflow-x: auto; border: 1px solid var(--vien); border-radius: 12px; }
  & table { width: 100%; min-width: 560px; border-collapse: collapse; font-size: 14px; line-height: 20px; }
  & th, & td { padding: 14px 16px; text-align: center; }
  & th { font-weight: 600; }
  & th:first-child { text-align: left; }
  & thead { background: var(--mo); }
  & tbody th { font-weight: 400; }
  & tbody tr + tr > * { border-top: 1px solid var(--vien); }
  & td { position: relative; }
  & td svg { display: inline-block; vertical-align: middle; color: var(--dam); }
  & td svg.lucide-minus { color: var(--phu); }
  @container (max-width: 640px) {
    .luoi { grid-template-columns: minmax(0, 1fr); }
    article { padding: 16px; }
    .gia { margin-block: 8px 12px; }
    table { min-width: 0; }
    th, td { padding: 12px 4px; }
    th:first-child { padding-left: 12px; }
  }
  --dem: #14181d;
  padding-block: 0 32px;
  background: linear-gradient(105deg, #2a323b, var(--dem) 55%) 0 0 / 100% 330px no-repeat, var(--the);
  & header { margin-bottom: 40px; padding-top: 40px; color: #fff; }
  & h2 { font-size: 36px; line-height: 44px; }
  & header .phu { color: #d5dbe1; font-size: 16px; line-height: 24px; }
  & header .nut:not([data-kieu]) { border-color: #ffffff73; background: none; color: #fff; }
  & header .nut:not([data-kieu]):hover { background: #ffffff1f; }
  & header .nut:focus-visible { outline-color: #fff; }
  & article { position: relative; border: 0; background: var(--the); box-shadow: 0 1px 2px #10182826, 0 20px 36px -16px #1018284d; }
  & article h3 { font-size: 20px; line-height: 28px; }
  & .gia { margin-block: 20px; padding-bottom: 20px; border-bottom: 1px solid var(--vien); font-size: 32px; line-height: 40px; }
  & ul { font-size: 16px; line-height: 24px; }
  & li svg { width: 20px; height: 20px; }
  & [data-noi-bat="true"] { margin-block: -16px; padding-top: 40px; background: linear-gradient(160deg, var(--chinh), color-mix(in srgb, var(--chinh) 62%, black)); box-shadow: 0 28px 44px -14px color-mix(in srgb, var(--chinh) 55%, black); color: #fff; }
  & [data-noi-bat="true"] :is(.phu, li svg) { color: #fff; }
  & [data-noi-bat="true"] .gia { border-color: #ffffff66; }
  & .ly-do { position: absolute; top: -14px; left: 24px; right: 24px; margin: 0; padding: 6px 12px; border-radius: 99px; background: #fff; box-shadow: 0 4px 12px #10182833; text-align: center; }
  & details { margin-top: 40px; }
  & thead { background: var(--dem); color: #fff; }
  & table { font-size: 16px; }
  @container (max-width: 900px) { .luoi { gap: 24px 16px; } [data-noi-bat="true"] { margin-block: 0; } }
  @container (max-width: 640px) {
    header { margin-bottom: 24px; padding-top: 24px; }
    h2 { font-size: 28px; line-height: 36px; }
    header .phu { font-size: 14px; line-height: 20px; }
    article { padding: 20px; }
    [data-noi-bat="true"] { margin-top: 8px; padding-top: 32px; }
    .gia { margin-block: 12px 16px; padding-bottom: 14px; font-size: 28px; line-height: 36px; }
    table { font-size: 14px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-bang-gia * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
