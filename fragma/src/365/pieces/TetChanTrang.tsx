import { MessageCircle, Phone } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

type Cot = { ten: string; muc: { ten: string; href: string }[] }

export default function TetChanTrang({
  logo = "/tet/logo-auto365-nen-sang.webp",
  tenWeb = "Auto365",
  loiChuc = "Đi muôn nơi, về ăn Tết",
  cot = [
    {
      ten: "Sản phẩm",
      muc: [
        { ten: "Phim cách nhiệt", href: "/phim-cach-nhiet" },
        { ten: "Đèn ô tô", href: "/den-o-to" },
        { ten: "Camera hành trình", href: "/camera" },
      ],
    },
    {
      ten: "Hỗ trợ",
      muc: [
        { ten: "Chính sách bảo hành", href: "/bao-hanh" },
        { ten: "Chi nhánh gần bạn", href: "/chi-nhanh" },
        { ten: "Câu hỏi thường gặp", href: "/hoi-dap" },
      ],
    },
  ],
  lichTet = ["Nghỉ: 05/02 đến 10/02/2027", "Mở lại: 11/02, mùng 6 Tết", "Lịch mẫu"],
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
  banQuyen = "© 2027 Auto365",
}: {
  logo?: string
  tenWeb?: string
  loiChuc?: string
  cot?: Cot[]
  lichTet?: string[]
  dienThoai?: string
  zalo?: string
  banQuyen?: string
} = {}) {
  return (
    <div className="t365-tet-chan-trang">
      <div className="canh-que">
        <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
        <img
          className="hinh den lac"
          src="/tet/long-den-vang.svg"
          alt=""
          width={200}
          height={380}
        />
        <img className="hinh den lac" src="/tet/long-den-do.svg" alt="" width={200} height={380} />
        <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
        <p>{loiChuc}</p>
        <img className="hinh de" src="/tet/de.svg" alt="" width={460} height={420} />
        <img className="hinh banh" src="/tet/banh-chung.svg" alt="" width={420} height={330} />
      </div>
      <footer>
        <div className="cac">
          <div>
            <img className="logo" src={logo} alt={tenWeb} width={420} height={38} loading="lazy" />
            <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
              <Phone />
              Gọi {soDep(dienThoai)}
            </a>
            <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Nhắn Zalo
            </a>
          </div>
          {cot.map((c) => (
            <nav aria-label={c.ten} key={c.ten}>
              <h2>{c.ten}</h2>
              <ul>
                {c.muc.map((m) => (
                  <li key={m.href}>
                    <a href={m.href}>{m.ten}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="lich">
            <h2>Lịch Tết</h2>
            <ul>
              {lichTet.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
        <p>{banQuyen}</p>
      </footer>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-chan-trang {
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
  grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
  background: linear-gradient(#f9d59a, #ef8a4a 260px, #d9482b);
  & .canh-que { position: relative; overflow: hidden; min-height: 450px; }
  & .lang { left: 0; bottom: -1px; width: 100%; height: 380px; object-fit: cover; object-position: 50% 100%; }
  & .canh-que p { position: relative; margin: 44px 16px 0; color: var(--son-dam); font: 600 clamp(36px, 4.6cqw, 60px)/1.14 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-align: center; text-wrap: balance; }
  & .den { top: -10px; left: max(24px, calc(50% - 640px)); width: 104px; height: auto; }
  & .den + .den { left: max(136px, calc(50% - 528px)); width: 82px; animation-delay: -2s; }
  & .canh { top: -64px; right: -60px; width: min(34%, 460px); height: auto; }
  & .de { left: max(24px, calc(50% - 420px)); bottom: 8px; width: 170px; height: auto; }
  & .banh { right: max(24px, calc(50% - 440px)); bottom: -4px; width: 190px; height: auto; }
  & footer { padding: 32px max(24px, calc(50% - 648px)) 20px; background: #1a3b22; color: #fff; }
  & .cac { display: grid; grid-template-columns: 1.2fr 1fr 1fr 1.2fr; gap: 24px 32px; }
  & .cac > div:first-child { display: grid; justify-items: start; align-content: start; gap: 12px; }
  & .logo { width: 210px; height: auto; padding: 12px 16px; border-radius: 10px; background: #fffaf0; }
  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border: 2px solid var(--vang); border-radius: 12px; color: #fff; font-weight: 600; white-space: nowrap; transition: transform .15s, background-color .15s; }
  & .nut:hover { background: #ffffff1f; }
  & .nut:active { transform: translateY(1px); }
  & .nut[data-kieu="chinh"] { background: var(--vang); color: var(--son-dam); }
  & .nut[data-kieu="chinh"]:hover { background: #ffd970; }
  & .cac .nut { width: 210px; }
  & h2 { color: var(--vang); font: 600 24px/32px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & nav a { display: inline-flex; align-items: center; min-height: 44px; }
  & nav a:hover { color: var(--vang); text-decoration: underline; text-underline-offset: 4px; }
  & .lich { align-self: start; padding: 16px 20px; border-radius: 12px; background: url(/tet/son-mai.svg), linear-gradient(#b3141c, #7d0d14); }
  & .lich li { margin-top: 6px; }
  & footer > p { margin-top: 24px; padding-top: 16px; border-top: 1px solid #ffffff40; font-size: 14px; line-height: 20px; }
  & footer :focus-visible { outline-color: #fff; box-shadow: none; }
  @container (max-width: 820px) {
    .canh-que { min-height: 500px; }
    .lang { height: 290px; }
    .canh-que p { margin-top: 128px; }
    .den { width: 78px; }
    .den + .den { left: 100px; width: 62px; }
    .canh { width: 260px; right: -56px; }
    .de { left: 16px; width: 124px; }
    .banh { right: 8px; width: 136px; }
    footer { padding: 24px 16px 20px; }
    .cac { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 12px; }
    .cac > div { grid-column: 1 / -1; }
    .cac > div:first-child { justify-items: stretch; }
    .cac .nut { width: 100%; }
  }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-chan-trang, .t365-tet-chan-trang * { animation: none !important; transition: none !important; }
  .t365-tet-chan-trang .roi { display: none; }
}
`}</style>
    </div>
  )
}
