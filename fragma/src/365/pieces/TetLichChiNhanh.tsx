import { useState } from "react"
import { Clock, MapPin, Navigation, Phone } from "lucide-react"

type Ngay = { am: string; thu: string; duong: string }
/** gio: mỗi ngày một ô theo đúng thứ tự của ngay, để trống là nghỉ. */
type Noi = { ten: string; diaChi: string; chiDuong: string; gio: string[]; dienThoai?: string }
const LAM = "8:00 đến 17:30"
const SANG = "8:00 đến 12:00"

/** Lịch làm việc Tết theo chi nhánh: chọn ngày trên hàng tờ lịch, mỗi chi nhánh hiện giờ mở cửa của ngày đó. */
export default function TetLichChiNhanh({
  tieuDe = "Tết này chi nhánh nào mở cửa?",
  ghiChu = "Chi nhánh và giờ làm là dữ liệu mẫu.",
  chon = 0,
  ngay = [
    { am: "28 Tết", thu: "Thứ Năm", duong: "04/02" },
    { am: "29 Tết", thu: "Thứ Sáu", duong: "05/02" },
    { am: "Mùng 1", thu: "Thứ Bảy", duong: "06/02" },
    { am: "Mùng 2", thu: "Chủ Nhật", duong: "07/02" },
    { am: "Mùng 3", thu: "Thứ Hai", duong: "08/02" },
    { am: "Mùng 4", thu: "Thứ Ba", duong: "09/02" },
    { am: "Mùng 5", thu: "Thứ Tư", duong: "10/02" },
    { am: "Mùng 6", thu: "Thứ Năm", duong: "11/02" },
  ],
  noi = [
    {
      ten: "Chi nhánh mẫu 1",
      diaChi: "Số 1 đường Ví Dụ, TP. Hồ Chí Minh",
      chiDuong: "/chi-duong/1",
      gio: [LAM, SANG, "", "", "", SANG, LAM, LAM],
    },
    {
      ten: "Chi nhánh mẫu 2",
      diaChi: "Số 2 đường Ví Dụ, Cần Thơ",
      chiDuong: "/chi-duong/2",
      gio: [LAM, "", "", "", "", "", "", LAM],
    },
    {
      ten: "Chi nhánh mẫu 3",
      diaChi: "Số 3 đường Ví Dụ, Đà Nẵng",
      chiDuong: "/chi-duong/3",
      gio: [LAM, SANG, "", "", "", "", SANG, LAM],
    },
    {
      ten: "Chi nhánh mẫu 4",
      diaChi: "Số 4 đường Ví Dụ, Hà Nội",
      chiDuong: "/chi-duong/4",
      gio: [SANG, "", "", "", "", "", LAM, LAM],
    },
  ],
  dienThoai = "0365365911",
}: {
  tieuDe?: string
  ghiChu?: string
  chon?: number
  ngay?: Ngay[]
  noi?: Noi[]
  dienThoai?: string
} = {}) {
  const [dang, datDang] = useState(chon)
  return (
    <div className="t365-tet-lich-chi-nhanh">
      <section>
        <h2>{tieuDe}</h2>
        <div className="ngay" role="group" aria-label="Chọn ngày">
          {ngay.map((n, i) => (
            <button
              type="button"
              key={n.duong}
              aria-pressed={i === dang}
              onClick={() => datDang(i)}
            >
              <strong>{n.am}</strong>
              <span>{n.thu}</span>
              <span>{n.duong}</span>
            </button>
          ))}
        </div>
        <ul>
          {noi.map((c) => (
            <li key={c.ten}>
              <div className="ten">
                <h3>{c.ten}</h3>
                <p>
                  <MapPin />
                  {c.diaChi}
                </p>
              </div>
              <div className="gio">
                {c.gio.map((g, i) => (
                  <b key={i} data-nghi={!g || undefined} hidden={i !== dang}>
                    <Clock />
                    {g || "Nghỉ Tết"}
                  </b>
                ))}
              </div>
              <div className="tuan" aria-hidden="true">
                {c.gio.map((g, i) => (
                  <i key={i} data-mo={!!g || undefined} data-chon={i === dang || undefined} />
                ))}
              </div>
              <div className="viec">
                <a href={"tel:" + (c.dienThoai ?? dienThoai)}>
                  <Phone />
                  Gọi
                </a>
                <a href={c.chiDuong}>
                  <Navigation />
                  Chỉ đường
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="ghi">
          <i data-mo="" />
          Mở cửa
          <i />
          Nghỉ
          <span>{ghiChu}</span>
        </p>
      </section>
      <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-lich-chi-nhanh {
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
  background: linear-gradient(#cfe3d4, #eef3e4 46%, #fdf6e6);
  & .canh { z-index: -1; top: -60px; right: -90px; width: min(44%, 560px); height: auto; }
  & section { width: min(1200px, 100% - 48px); margin: 0 auto; padding: 44px 0 40px; }
  & h2 { max-width: 14em; color: #7a1238; font: 600 clamp(34px, 4.4cqw, 58px)/1.14 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & .ngay { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 10px; margin-top: 28px; }
  & .ngay button { position: relative; display: grid; justify-items: center; padding: 22px 4px 12px; border-radius: 10px; background: linear-gradient(var(--la) 12px, #fffdf6 12px); box-shadow: 0 5px 0 -2px #e9e0c8, 0 9px 0 -4px #d6cbab, 0 12px 14px #2a171226; transition: transform .15s; }
  & .ngay button:hover { transform: translateY(-3px); }
  & .ngay strong { font: 600 24px/30px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .ngay span { color: #5d4338; font-size: 14px; line-height: 20px; }
  & .ngay button[aria-pressed="true"] { background: linear-gradient(#5d070d 12px, var(--son) 12px); color: #fff; transform: translateY(-6px); }
  & .ngay button[aria-pressed="true"] span { color: #ffe9d0; }
  & ul { margin-top: 30px; border-radius: 16px; background: #fffdf6; box-shadow: 0 0 0 1px #e3d8b8, 0 12px 24px #2a171214; }
  & li { display: grid; grid-template-columns: minmax(0, 1fr) 190px 200px auto; align-items: center; gap: 20px; padding: 16px 20px; }
  & li + li { border-top: 1px solid #ebe2c6; }
  & h3 { font-size: 18px; font-weight: 600; line-height: 26px; }
  & .ten p { display: flex; gap: 6px; color: #5d4338; font-size: 14px; line-height: 20px; }
  & .ten svg { width: 16px; height: 16px; margin-top: 2px; }
  & .gio b { display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 12px; border-radius: 8px; background: #dcefd6; color: #17411f; font-weight: 600; white-space: nowrap; }
  & .gio b[hidden] { display: none; }
  & .gio b[data-nghi] { background: #f9dfd9; color: #8f0d16; }
  & .tuan { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }
  & i { height: 16px; border-radius: 4px; background: #eecfc7; }
  & i[data-mo] { background: #4c9a58; }
  & i[data-chon] { outline: 3px solid var(--muc); outline-offset: 1px; }
  & .viec { display: flex; gap: 8px; }
  & .viec a { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 44px; padding: 0 14px; border-radius: 10px; box-shadow: inset 0 0 0 1px #cdbb8d; font-weight: 600; white-space: nowrap; }
  & .viec a:first-child { background: var(--son); box-shadow: none; color: #fff; }
  & .viec a:first-child:hover { background: var(--son-dam); }
  & .viec a + a:hover { background: #ffeec2; }
  & .ghi { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 16px; color: #5d4338; font-size: 14px; }
  & .ghi i { width: 24px; }
  & .ghi i + i { margin-left: 12px; }
  & .ghi span { flex: 1 0 240px; }
  @container (max-width: 960px) {
    li { grid-template-columns: minmax(0, 1fr) auto; gap: 12px 16px; }
    .viec { justify-content: flex-end; }
  }
  @container (max-width: 640px) {
    section { width: calc(100% - 24px); padding: 28px 0; }
    h2 { padding-right: 20%; }
    .canh { top: -30px; right: -70px; width: 230px; }
    .ngay { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px 8px; margin-top: 20px; }
    .ngay strong { font-size: 20px; line-height: 26px; }
    li { grid-template-columns: minmax(0, 1fr); padding: 16px 14px; }
    .viec a { flex: 1; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tet-lich-chi-nhanh, .t365-tet-lich-chi-nhanh *, .t365-tet-lich-chi-nhanh *::before, .t365-tet-lich-chi-nhanh *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
