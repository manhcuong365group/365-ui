import { useState } from "react"
import { ClipboardList, MessageCircle, Phone } from "lucide-react"

type Viec = { ten: string; moTa: string; gia: number }
type Chang = { ten: string; km: string; viec: number[] }
const tien = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ".") + " đ"
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

/** Combo chăm xe về quê: chọn cột mốc theo quãng đường, danh sách việc tự đánh dấu, khách thêm bớt và thấy tổng tiền. */
export default function TetCombo({
  tieuDe = "Quê xa bao nhiêu, chăm xe bấy nhiêu",
  loiMoi = "Chọn quãng đường về quê. Danh sách việc tự đánh dấu theo, thêm bớt tuỳ ý.",
  ghiChu = "Giá mẫu, thay bằng bảng giá thật của xưởng.",
  chang = [
    { ten: "Quê gần", km: "dưới 100 km", viec: [0, 1] },
    { ten: "Quê vừa", km: "100 đến 300 km", viec: [0, 1, 2, 3] },
    { ten: "Quê xa", km: "trên 300 km", viec: [0, 1, 2, 3, 4, 5] },
  ],
  viec = [
    { ten: "Kiểm tra đèn, còi, gạt mưa", moTa: "Đi đêm và đi mưa phùn", gia: 150000 },
    { ten: "Đo áp suất và độ mòn lốp", moTa: "Cả lốp dự phòng", gia: 100000 },
    { ten: "Chỉnh góc chiếu đèn pha", moTa: "Xe chở nặng, đèn dễ hắt cao", gia: 250000 },
    { ten: "Vệ sinh kính, phủ chống bám nước", moTa: "Kính lái và gương", gia: 300000 },
    { ten: "Kiểm tra camera hành trình", moTa: "Thẻ nhớ, góc quay, giờ ghi hình", gia: 200000 },
    { ten: "Vệ sinh nội thất, khử mùi", moTa: "Cả nhà ngồi xe nhiều giờ", gia: 500000 },
  ],
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  loiMoi?: string
  ghiChu?: string
  chang?: Chang[]
  viec?: Viec[]
  dienThoai?: string
  zalo?: string
} = {}) {
  const [dang, datDang] = useState(1)
  const [lam, datLam] = useState(chang[1].viec)
  const tong = lam.reduce((t, i) => t + viec[i].gia, 0)
  return (
    <div className="t365-tet-combo">
      <header>
        <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
        <div className="chu">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
        </div>
        <div className="duong" role="group" aria-label="Quãng đường về quê">
          {chang.map((c, i) => (
            <button
              type="button"
              key={c.ten}
              aria-pressed={i === dang}
              data-viec={c.viec.join(",")}
              onClick={() => {
                datDang(i)
                datLam(c.viec)
              }}
            >
              <strong>{c.ten}</strong>
              <span>{c.km}</span>
            </button>
          ))}
        </div>
      </header>
      <section>
        <ul>
          {viec.map((v, i) => (
            <li key={v.ten}>
              <label>
                <input
                  type="checkbox"
                  data-gia={v.gia}
                  checked={lam.includes(i)}
                  onChange={(e) =>
                    datLam(e.target.checked ? [...lam, i] : lam.filter((x) => x !== i))
                  }
                />
                <span>
                  <b>{v.ten}</b>
                  {v.moTa}
                </span>
                <em>{tien(v.gia)}</em>
              </label>
            </li>
          ))}
        </ul>
        <div className="phieu">
          <h3>
            <ClipboardList />
            Phiếu chăm xe
          </h3>
          <p role="status">
            <span className="so">{lam.length} việc</span>
            <strong>{tien(tong)}</strong>
          </p>
          <p className="ghi">{ghiChu}</p>
          <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
            <Phone />
            Gọi {soDep(dienThoai)}
          </a>
          <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Nhắn Zalo
          </a>
        </div>
      </section>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-combo {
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
  & h2, & h3, & p, & ul, & ol, & figure { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & img { display: block; max-width: none; }
  & svg { flex: none; width: 20px; height: 20px; }
  & [hidden] { display: none; }
  & .hinh { position: absolute; pointer-events: none; user-select: none; }
  & :focus-visible { outline: 3px solid var(--muc); outline-offset: 2px; box-shadow: 0 0 0 3px #fff; }
  background: #fdf6e6;
  & header { position: relative; isolation: isolate; overflow: hidden; padding: 40px 24px 0; background: linear-gradient(#ffe9c2, #f7b678 70%); text-align: center; }
  & .lang { z-index: -1; left: 0; bottom: 34px; width: 100%; height: max(330px, 30cqw); object-fit: cover; object-position: 50% 100%; }
  & h2 { color: var(--son-dam); font: 600 clamp(34px, 4.6cqw, 60px)/1.14 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & .chu p { margin: 8px auto 0; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .duong { position: relative; display: flex; justify-content: center; align-items: flex-end; gap: clamp(12px, 5cqw, 72px); margin: max(178px, 17cqw) -24px 0; padding: 0 12px 62px; }
  & .duong::before { content: ""; position: absolute; z-index: -1; inset: auto 0 0; height: 84px; border-top: 5px solid #86ab52; background: repeating-linear-gradient(90deg, #ffe9b0 0 46px, #0000 46px 92px) 0 58% / 100% 5px no-repeat, linear-gradient(#4a4340, #2f2a29); }
  & .duong button { display: grid; grid-template-rows: 62px 1fr; width: 190px; min-height: 142px; border-radius: 95px 95px 6px 6px; overflow: hidden; background: linear-gradient(90deg, #e9e2d2, #fffdf6 40%, #d9cfba); box-shadow: 0 12px 10px -4px #0006; transition: transform .2s; }
  & .duong strong { display: grid; place-items: end center; padding-bottom: 8px; background: linear-gradient(90deg, #a30f19, #dc2a30 40%, #8f0d16); color: #fff; font: 600 25px/32px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .duong span { display: grid; place-items: center; padding: 8px 10px 14px; font-size: 18px; font-weight: 600; }
  & .duong button:hover { transform: translateY(-4px); }
  & .duong button[aria-pressed="true"] { outline: 5px solid var(--vang); outline-offset: 0; transform: translateY(-10px); }
  & .duong button[aria-pressed="true"] span { background: #ffeec2; }
  & .duong button:focus-visible { outline: 5px solid var(--muc); }
  & section { display: grid; grid-template-columns: minmax(0, 1fr) 340px; align-items: start; gap: 32px; width: min(1200px, 100% - 48px); margin: 0 auto; padding: 36px 0 48px; }
  & section > ul { border-radius: 14px; overflow: hidden; background: #fff; box-shadow: 0 0 0 1px #ecd9b0; }
  & li + li { border-top: 1px solid #f0e2c2; }
  & label { display: flex; align-items: center; gap: 14px; min-height: 68px; padding: 10px 18px; cursor: pointer; }
  & label:hover { background: #fff8e6; }
  & input { flex: none; width: 24px; height: 24px; margin: 0; accent-color: var(--son); }
  & label span { flex: 1; color: #6b4a3a; font-size: 14px; line-height: 20px; }
  & label b { display: block; color: var(--muc); font-size: 16px; font-weight: 600; line-height: 24px; }
  & label em { font-style: normal; font-weight: 600; white-space: nowrap; }
  & .phieu { display: grid; gap: 10px; padding: 22px; border-radius: 14px; background: url(/tet/son-mai.svg), linear-gradient(160deg, #c3202a, #8f0d16); color: #fff; }
  & h3 { display: flex; align-items: center; gap: 8px; color: var(--vang); font: 600 24px/30px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .phieu p { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; font-size: 18px; line-height: 36px; }
  & .phieu strong { font-size: 28px; font-weight: 600; font-variant-numeric: tabular-nums; }
  & .phieu .ghi { color: #ffe9d0; font-size: 14px; line-height: 20px; }
  & .nut { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 10px; box-shadow: inset 0 0 0 2px #fff; font-weight: 600; }
  & .nut:hover { background: #ffffff24; }
  & .nut[data-kieu="chinh"] { background: var(--vang); box-shadow: none; color: var(--son-dam); }
  & .nut[data-kieu="chinh"]:hover { background: #ffe089; }
  & .phieu :focus-visible { outline-color: #fff; box-shadow: 0 0 0 5px var(--muc); }
  @container (max-width: 820px) {
    header { padding: 28px 16px 0; }
    .duong { gap: 8px; margin: 176px -16px 0; padding: 0 10px 48px; }
    .duong button { grid-template-rows: 52px 1fr; flex: 1 1 0; width: auto; max-width: 180px; min-height: 122px; }
    .duong strong { font-size: 19px; line-height: 26px; }
    .duong span { padding: 6px 4px 10px; font-size: 15px; line-height: 20px; text-align: center; text-wrap: balance; }
    section { grid-template-columns: minmax(0, 1fr); gap: 20px; width: calc(100% - 24px); padding: 24px 0 32px; }
    label { gap: 12px; padding: 10px 12px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tet-combo, .t365-tet-combo *, .t365-tet-combo *::before, .t365-tet-combo *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
