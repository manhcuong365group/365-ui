import { Check, MessageCircle, Phone } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

type Goi = {
  ten: string
  gia: string
  hop: string
  viec: string[]
  noiBat?: boolean
}

export default function TetBangGoi({
  tieuDe = "Gói chăm xe đón Tết",
  loiMoi = "Chọn theo quãng đường cả nhà sắp đi. Giá và việc trong gói là dữ liệu mẫu.",
  goi = [
    {
      ten: "Đi gần",
      gia: "500.000 đ",
      hop: "Xe đi trong tỉnh",
      viec: ["Kiểm tra đèn, còi, gạt mưa", "Đo áp suất bốn lốp", "Vệ sinh kính trong và ngoài"],
    },
    {
      ten: "Về quê",
      gia: "1.500.000 đ",
      hop: "Xe chạy đường dài cả nhà",
      viec: [
        "Đủ việc của gói Đi gần",
        "Chỉnh lại góc chiếu đèn",
        "Kiểm tra camera hành trình",
        "Vệ sinh nội thất",
      ],
      noiBat: true,
    },
    {
      ten: "Sum vầy",
      gia: "3.000.000 đ",
      hop: "Xe muốn làm mới trước Tết",
      viec: ["Đủ việc của gói Về quê", "Phủ bóng bề mặt sơn", "Kiểm tra phim cách nhiệt"],
    },
  ],
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  loiMoi?: string
  goi?: Goi[]
  dienThoai?: string
  zalo?: string
} = {}) {
  return (
    <div className="t365-tet-bang-goi">
      <div className="dau">
        <img src="/tet/banh-chung.svg" alt="" width={420} height={330} />
        <div>
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
        </div>
      </div>
      <div className="cac">
        {goi.map((g) => (
          <article key={g.ten} data-noi={g.noiBat || undefined}>
            <h3>{g.ten}</h3>
            <p className="hop">{g.hop}</p>
            <p className="gia">
              {g.gia} <span>giá mẫu</span>
            </p>
            <ul>
              {g.viec.map((v) => (
                <li key={v}>
                  <Check />
                  {v}
                </li>
              ))}
            </ul>
            <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Hỏi gói {g.ten}
            </a>
          </article>
        ))}
      </div>
      <p className="goi">
        Chưa biết chọn gói nào?{" "}
        <a href={"tel:" + dienThoai}>
          <Phone />
          Gọi {soDep(dienThoai)}
        </a>
      </p>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-bang-goi {
  --son: #b3141c;
  --son-dam: #7d0d14;
  --vang: #f7c948;
  --la: #24572a;
  --giay: #f6ead2;
  --muc: #2a1712;
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  min-height: 100%;
  color: var(--muc);
  font: 400 16px/24px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  text-align: left;
  &, & *, & *::before, & *::after { box-sizing: border-box; }
  & h2, & h3, & p, & ul, & ol, & dl, & dd, & figure { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button, & input { margin: 0; color: inherit; font: inherit; }
  & button { padding: 0; border: 0; background: none; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & img { display: block; max-width: none; }
  & svg { flex: none; width: 20px; height: 20px; }
  & .hinh { position: absolute; pointer-events: none; user-select: none; }
  & .lac { transform-origin: 50% 0; animation: t365-tet-lac 5s ease-in-out infinite alternate; }
  & :focus-visible { outline: 3px solid var(--muc); outline-offset: 2px; box-shadow: 0 0 0 3px #fff; }
  display: grid;
  align-content: center;
  padding: 40px max(24px, calc(50% - 560px)) 32px;
  background: repeating-linear-gradient(91deg, #ffffff0d 0 2px, transparent 2px 19px), repeating-linear-gradient(89.4deg, #0000001f 0 1px, transparent 1px 31px), linear-gradient(115deg, #4f8a3c, #2a6331 46%, #17411f);
  &::before { content: ""; position: absolute; z-index: -1; inset: 0; background: linear-gradient(90deg, transparent 14%, #ecd58e 14% 15.2%, transparent 15.2% 16.6%, #e3c878 16.6% 17.8%, transparent 17.8% 82.2%, #ecd58e 82.2% 83.4%, transparent 83.4% 84.8%, #e3c878 84.8% 86%, transparent 86%); filter: drop-shadow(0 4px 3px #0a240f99); }
  &::after { content: ""; position: absolute; z-index: -1; left: 0; right: 0; top: 47%; height: 42px; background: linear-gradient(#f6e6ae, #dcbf6d 14px, transparent 14px 26px, #f6e6ae 26px, #dcbf6d); filter: drop-shadow(0 4px 3px #0a240f99); }
  & .dau { display: flex; align-items: center; justify-content: center; gap: 24px; color: #fff; }
  & .dau img { width: 168px; height: auto; }
  & h2 { color: var(--vang); font: 600 clamp(34px, 5cqw, 60px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-shadow: 0 2px 0 #123418; text-wrap: balance; }
  & .dau p { max-width: 46ch; margin-top: 8px; text-shadow: 0 1px 2px #0a240f; }
  & .cac { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: center; gap: 24px; margin-top: 28px; }
  & article { position: relative; display: flex; flex-direction: column; min-height: 400px; padding: 0 24px 24px; border-radius: 10px; background: #fdf6e6 url(/tet/giay-do.svg); box-shadow: 0 24px 28px -10px #06180999; }
  & article[data-noi] { min-height: 456px; }
  & h3 { align-self: center; min-width: 74%; margin-top: -10px; padding: 18px 20px 14px; background: url(/tet/son-mai.svg), linear-gradient(#c3202a, #96101a); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 10px), 0 100%); color: var(--vang); font: 600 30px/40px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-align: center; }
  & article[data-noi] h3 { padding-top: 34px; }
  & .hop { margin-top: 12px; text-align: center; }
  & .gia { margin-top: 4px; color: var(--son); font-size: 30px; font-weight: 600; line-height: 38px; text-align: center; font-variant-numeric: tabular-nums; }
  & .gia span { display: block; color: #6b4a3c; font-size: 14px; font-weight: 400; line-height: 20px; }
  & ul { display: grid; align-content: start; flex: 1; gap: 8px; margin: 14px 0 20px; padding-top: 14px; border-top: 2px dashed #d3b57c; }
  & li { display: flex; gap: 8px; }
  & li svg { margin-top: 2px; color: #2f7a35; }
  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border: 2px solid var(--vang); border-radius: 12px; color: #fff; font-weight: 600; white-space: nowrap; transition: transform .15s, background-color .15s; }
  & .nut:hover { background: #ffffff1f; }
  & .nut:active { transform: translateY(1px); }
  & .nut[data-kieu="chinh"] { background: var(--vang); color: var(--son-dam); }
  & .nut[data-kieu="chinh"]:hover { background: #ffd970; }
  & article .nut { border-color: var(--son); color: var(--son); }
  & article .nut:hover { background: #f8dfd2; }
  & article[data-noi] .nut { background: var(--son); color: #fff; }
  & article[data-noi] .nut:hover { background: #96101a; }
  & .goi { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 12px; justify-self: center; margin-top: 24px; padding: 4px 20px; border-radius: 12px; background: #123418; color: #fff; }
  & .goi a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--vang); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
  @container (max-width: 820px) {
    &::before { display: none; }
    .dau { gap: 12px; }
    .dau img { width: 104px; margin-left: -12px; }
    .cac { grid-template-columns: minmax(0, 1fr); gap: 32px; margin-top: 32px; }
    article, article[data-noi] { min-height: 0; }
  }
  @container (max-width: 640px) { .dau p { font-size: 15px; line-height: 22px; } }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-bang-goi, .t365-tet-bang-goi * { animation: none !important; transition: none !important; }
  .t365-tet-bang-goi .roi { display: none; }
}
`}</style>
    </div>
  )
}
