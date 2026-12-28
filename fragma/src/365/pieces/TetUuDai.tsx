import { useState } from "react"
import {
  ArrowRight,
  CalendarCheck,
  Car,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tag,
} from "lucide-react"

type Mon = { ten: string; nhom: string; anh: string; uuDai: string; gia: string; link: string }
type Moc = { ngay: string; am: string; viec: string }
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")
const Doi = ({ chu }: { chu: string }) => (
  <p className="doi">
    {chu.split(" ").map((t, i) => (
      <span key={i}>{t} </span>
    ))}
  </p>
)

/** Trang ưu đãi Tết cho web phụ kiện xe. Mọi ưu đãi, giá, mốc ngày truyền vào phải là chương trình thật. */
export default function TetUuDai({
  veTrai = "Đèn sáng đường xa xe vững lái",
  vePhai = "Nhà ấm xuân về khách an vui",
  tieuDe = "Sắm đồ cho xe, thong thả về quê",
  loiMoi = "Đèn, camera và phim cách nhiệt lắp xong trước ngày cả nhà lên đường.",
  anh = "/anh365/xuong-dan-phim.webp",
  moTaAnh = "Xe trắng và các xe đang làm trong xưởng dán phim",
  ghiChu = "Giá và ưu đãi trên trang này là dữ liệu mẫu.",
  mon = [
    {
      ten: "Bi LED X-Light V30 Ultra",
      nhom: "Đèn",
      anh: "/anh365/bi-led-v30-ultra.webp",
      uuDai: "Ưu đãi mẫu: tặng cân chỉnh đèn",
      gia: "11.000.000 đ",
      link: "/bi-led-v30-ultra",
    },
    {
      ten: "Camera hành trình 70mai A810S",
      nhom: "Camera",
      anh: "/anh365/camera-70mai-a810s.webp",
      uuDai: "Ưu đãi mẫu: tặng thẻ nhớ",
      gia: "4.290.000 đ",
      link: "/camera-70mai-a810s",
    },
    {
      ten: "Đèn gầm X-Light F30 Ultra",
      nhom: "Đèn",
      anh: "/anh365/den-gam-f30-ultra.webp",
      uuDai: "Ưu đãi mẫu: miễn công lắp",
      gia: "4.800.000 đ",
      link: "/den-gam-f30-ultra",
    },
    {
      ten: "Dán phim cách nhiệt kính sườn",
      nhom: "Phim",
      anh: "/anh365/bmw-330i-kinh-suon-truoc.webp",
      uuDai: "Ưu đãi mẫu: vệ sinh kính trước khi dán",
      gia: "Hỏi giá theo xe",
      link: "/phim-kinh-suon",
    },
    {
      ten: "Dán phim cách nhiệt cả xe",
      nhom: "Phim",
      anh: "/anh365/bmw-330i-hoan-thien.webp",
      uuDai: "Ưu đãi mẫu: tặng dán kính nóc",
      gia: "Hỏi giá theo xe",
      link: "/phim-ca-xe",
    },
    {
      ten: "Thay phim cũ đã ngả màu",
      nhom: "Phim",
      anh: "/anh365/gle450-kinh-suon.webp",
      uuDai: "Ưu đãi mẫu: miễn công bóc phim cũ",
      gia: "Hỏi giá theo xe",
      link: "/thay-phim-cu",
    },
  ],
  moc = [
    { ngay: "31/01", am: "24 tháng Chạp", viec: "Hạn đặt món cần chờ hàng" },
    { ngay: "03/02", am: "27 tháng Chạp", viec: "Ngày cuối nhận xe dán phim" },
    { ngay: "04/02", am: "28 tháng Chạp", viec: "Ngày cuối lắp đèn, camera" },
    { ngay: "11/02", am: "Mùng 6", viec: "Mở cửa lại" },
  ],
  dieuKien = [
    "Ưu đãi tính theo ngày đặt lịch, ghi trên phiếu nhận xe.",
    "Mỗi xe dùng một ưu đãi cho mỗi món.",
    "Bảo hành theo chính sách của từng sản phẩm.",
  ],
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  veTrai?: string
  vePhai?: string
  tieuDe?: string
  loiMoi?: string
  anh?: string
  moTaAnh?: string
  ghiChu?: string
  mon?: Mon[]
  moc?: Moc[]
  dieuKien?: string[]
  dienThoai?: string
  zalo?: string
} = {}) {
  const nhom = ["Tất cả", ...new Set(mon.map((m) => m.nhom))]
  const [dang, chon] = useState(0)
  const nuts = (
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
  return (
    <div className="t365-tet-uu-dai">
      <header>
        <Doi chu={veTrai} />
        <div className="giua">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
          {nuts}
          <img src={anh} alt={moTaAnh} width={800} height={533} />
        </div>
        <Doi chu={vePhai} />
      </header>
      <section>
        <div className="hang">
          <h2>
            <Tag />
            Chọn món cần làm
          </h2>
          <div className="chon" role="group" aria-label="Nhóm món">
            {nhom.map((n, i) => (
              <button type="button" key={n} aria-pressed={i === dang} onClick={() => chon(i)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <p className="ghi">{ghiChu}</p>
        <div className="luoi">
          {mon.map((m) => (
            <article key={m.link} data-nhom={m.nhom} hidden={dang > 0 && m.nhom !== nhom[dang]}>
              <img src={m.anh} alt="" width={480} height={480} />
              <h3>
                <a href={m.link}>{m.ten}</a>
              </h3>
              <p className="uu">{m.uuDai}</p>
              <p className="gia">
                {m.gia}
                <ArrowRight />
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="lich">
        <div>
          <h2>
            <CalendarCheck />
            Mốc trước Tết
          </h2>
          <ol>
            {moc.map((m) => (
              <li key={m.ngay}>
                <strong>{m.ngay}</strong>
                <span>{m.am}</span>
                <b>{m.viec}</b>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>
            <ShieldCheck />
            Điều kiện
          </h2>
          <ul>
            {dieuKien.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>
      <footer>
        <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
        <img className="de" src="/tet/de.svg" alt="" width={460} height={420} />
        <div>
          <h2>
            <Car />
            Chưa biết xe cần gì?
          </h2>
          <p>Gửi đời xe và ngày về quê, nhân viên báo món nên làm trước.</p>
          {nuts}
        </div>
      </footer>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-uu-dai {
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
  & header { display: grid; grid-template-columns: 104px minmax(0, 860px) 104px; justify-content: center; align-items: start; gap: clamp(24px, 5cqw, 88px); padding: 0 16px 48px; background: linear-gradient(#0000 calc(100% - 180px), var(--son) 0), var(--giay) url(/tet/giay-do.svg); }
  & .doi { display: flex; flex-direction: column; align-items: center; justify-content: space-between; min-height: 520px; padding: 34px 0 30px; border: 5px solid #e7b33c; border-top: 0; border-radius: 0 0 14px 14px; background: url(/tet/son-mai.svg), linear-gradient(90deg, #a30f19, #cf2229 50%, #a30f19); box-shadow: 0 16px 20px #4d060b40; color: #ffdb70; font: 600 28px/1.3 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .giua { padding-top: 48px; text-align: center; }
  & h2 { color: var(--son); font: 600 28px/36px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .giua h2 { font-size: clamp(38px, 5.2cqw, 68px); line-height: 1.12; text-wrap: balance; }
  & .giua > p { max-width: 46ch; margin: 12px auto 0; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .giua > img { width: min(100%, 700px); height: auto; aspect-ratio: 16 / 9; object-fit: cover; margin: 32px auto 0; border: 6px solid #fffaf0; border-radius: 14px; box-shadow: 0 0 0 3px #e7b33c, 0 18px 26px #4d060b59; }
  & .nuts { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 22px; }
  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 22px; border-radius: 10px; background: #fffaf0; box-shadow: inset 0 0 0 2px var(--son); color: var(--son); font-weight: 600; }
  & .nut:hover { background: #ffeec2; }
  & .nut[data-kieu="chinh"] { background: var(--son); box-shadow: none; color: #fff; }
  & .nut[data-kieu="chinh"]:hover { background: var(--son-dam); }
  & section { width: min(1296px, 100% - 48px); margin: 0 auto; padding: 48px 0 0; }
  & :is(section, footer) h2 { display: flex; align-items: center; gap: 10px; }
  & h2 svg { width: 26px; height: 26px; }
  & .hang { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 24px; }
  & .chon { display: flex; flex-wrap: wrap; gap: 8px; }
  & .chon button { min-height: 44px; padding: 0 18px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px #d9bf8e; font-weight: 600; }
  & .chon button:hover { background: #ffeec2; }
  & .chon button[aria-pressed="true"] { background: var(--son); box-shadow: none; color: #fff; }
  & .ghi { margin-top: 4px; color: #6b4a3a; }
  & .luoi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 20px; }
  & article { position: relative; display: grid; grid-template-columns: 132px minmax(0, 1fr); grid-template-rows: auto 1fr auto; column-gap: 16px; padding: 14px; border-radius: 14px; background: #fff; box-shadow: 0 0 0 1px #ecd9b0, 0 6px 14px #4d060b14; }
  & article:hover { box-shadow: 0 0 0 2px var(--son), 0 10px 18px #4d060b26; }
  & article img { grid-row: 1 / -1; width: 100%; height: 100%; min-height: 132px; border-radius: 8px; object-fit: cover; }
  & h3 { font-size: 18px; font-weight: 600; line-height: 24px; }
  & h3 a::after { content: ""; position: absolute; inset: 0; border-radius: 14px; }
  & .uu { margin-top: 6px; color: var(--la); font-size: 14px; line-height: 20px; }
  & .gia { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; color: var(--son); font-size: 18px; font-weight: 600; }
  & .lich { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 48px; padding-bottom: 56px; }
  & ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: 20px; }
  & ol li { position: relative; display: grid; align-content: start; padding: 22px 16px 0 0; border-top: 3px solid #e7b33c; }
  & ol li::before { content: ""; position: absolute; top: -13px; left: 0; width: 24px; height: 24px; background: #fdf6e6 url(/tet/hat-mai.svg) center / contain no-repeat; }
  & ol strong { color: var(--son); font: 600 30px/36px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & ol span { color: #6b4a3a; font-size: 14px; line-height: 20px; }
  & ol b { margin-top: 6px; font-weight: 600; text-wrap: balance; }
  & .lich ul { margin-top: 16px; }
  & .lich ul li { padding: 10px 0; border-bottom: 1px solid #ecd9b0; }
  & footer { position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; gap: 40px; padding: 48px 24px 72px; background: linear-gradient(#f9d9a2, #f3b26a); }
  & footer .lang { z-index: -1; left: 0; bottom: -30px; width: 100%; height: 260px; object-fit: cover; object-position: 50% 100%; opacity: .5; }
  & footer { isolation: isolate; }
  & footer .de { width: 190px; height: auto; }
  & footer > div { padding: 24px 28px; border-radius: 16px; background: #fffaf0; box-shadow: 0 12px 24px #4d060b33; }
  & footer p { margin-top: 6px; }
  & footer .nuts { justify-content: flex-start; margin-top: 16px; }
  @container (max-width: 1000px) {
    .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .lich { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  }
  @container (max-width: 700px) {
    header { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 10px; padding: 0 12px 32px; background: linear-gradient(#0000 calc(100% - 110px), var(--son) 0), var(--giay) url(/tet/giay-do.svg); }
    .giua { grid-row: 2; grid-column: 1 / -1; padding-top: 28px; }
    .doi { flex-flow: row wrap; justify-content: center; gap: 0 6px; min-height: 0; padding: 12px 6px 10px; font-size: 19px; }
    section { width: calc(100% - 32px); padding-top: 36px; }
    .luoi { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    article { grid-template-columns: 112px minmax(0, 1fr); }
    article img { min-height: 112px; }
    ol { grid-template-columns: minmax(0, 1fr); border-left: 3px solid #e7b33c; }
    ol li { grid-template-columns: 84px 1fr; padding: 0 0 18px 22px; border: 0; align-items: baseline; }
    ol li::before { top: 6px; left: -14px; }
    ol b { grid-column: 2; margin: 0; }
    footer { flex-direction: column; gap: 0; padding: 28px 16px 40px; }
    footer .de { width: 150px; margin-bottom: -6px; }
    .nuts .nut { flex: 1 1 auto; padding: 0 14px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tet-uu-dai, .t365-tet-uu-dai *, .t365-tet-uu-dai *::before, .t365-tet-uu-dai *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
