import { Phone, Search } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

type Muc = { ten: string; href: string }

export default function TetDauTrang({
  logo = "/tet/logo-auto365-nen-sang.webp",
  tenWeb = "Auto365",
  trangChu = "/",
  timO = "/tim-kiem",
  menu = [
    { ten: "Phim cách nhiệt", href: "/phim-cach-nhiet" },
    { ten: "Đèn ô tô", href: "/den-o-to" },
    { ten: "Camera", href: "/camera" },
    { ten: "Phụ kiện", href: "/phu-kien" },
    { ten: "Chi nhánh", href: "/chi-nhanh" },
  ],
  loiChuc = "Chúc mừng năm mới",
  dienThoai = "0365365911",
}: {
  logo?: string
  tenWeb?: string
  trangChu?: string
  timO?: string
  menu?: Muc[]
  loiChuc?: string
  dienThoai?: string
} = {}) {
  return (
    <div className="t365-tet-dau-trang">
      <header>
        <div className="hang">
          <a className="bien" href={trangChu}>
            <img src={logo} alt={tenWeb + ", về trang chủ"} width={420} height={38} />
          </a>
          <form role="search" action={timO}>
            <input
              type="search"
              name="q"
              aria-label="Tìm sản phẩm"
              placeholder="Tìm phim, đèn, camera"
            />
            <button type="submit" aria-label="Tìm">
              <Search />
            </button>
          </form>
          <a className="goi" href={"tel:" + dienThoai}>
            <Phone />
            <span>
              Gọi <b>{soDep(dienThoai)}</b>
            </span>
          </a>
        </div>
        <nav aria-label="Danh mục">
          {menu.map((m) => (
            <a href={m.href} key={m.href}>
              {m.ten}
            </a>
          ))}
        </nav>
      </header>
      <div className="hien">
        <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
        <p>{loiChuc}</p>
        <img
          className="hinh den lac"
          src="/tet/long-den-vang.svg"
          alt=""
          width={200}
          height={380}
        />
        <img className="hinh den lac" src="/tet/long-den-do.svg" alt="" width={200} height={380} />
        <img
          className="hinh den lac"
          src="/tet/long-den-xanh.svg"
          alt=""
          width={200}
          height={380}
        />
        <img className="hinh canh" src="/tet/canh-mai.svg" alt="" width={900} height={680} />
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-dau-trang {
  display: grid;
  grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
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
  background: var(--giay) url(/tet/giay-do.svg);
  & header { position: relative; z-index: 1; padding: 16px max(24px, calc(50% - 648px)) 0; background: linear-gradient(#a5101a, var(--son-dam)); box-shadow: 0 8px 24px #4d060b66; color: #fff; }
  & header::before { content: ""; position: absolute; inset: 0; background: url(/tet/son-mai.svg); opacity: .8; pointer-events: none; }
  & header::after { content: ""; position: absolute; inset: auto 0 0; height: 6px; background: linear-gradient(#ffe08a, #d9921f); }
  & .hang { position: relative; display: flex; align-items: center; gap: 24px; }
  & .bien { flex: none; padding: 16px 20px; border: 2px solid #d9921f; border-radius: 12px; background: #fffaf0 url(/tet/giay-do.svg); box-shadow: 0 0 0 4px var(--son-dam), 0 0 0 5px #d9921f; }
  & .bien img { width: 176px; height: auto; }
  & form { flex: 1; display: flex; max-width: 460px; margin: 0 0 0 auto; border-radius: 12px; background: #fffaf0; color: var(--muc); }
  & input { flex: 1; min-width: 0; min-height: 48px; padding: 0 0 0 16px; border: 0; border-radius: 12px; background: none; appearance: none; }
  & input::placeholder { color: #6f5548; opacity: 1; }
  & form button { display: grid; place-items: center; width: 48px; min-height: 48px; border-radius: 12px; color: var(--son); }
  & form button:hover { background: #f2dfb8; }
  & .goi { display: flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 20px; border-radius: 12px; background: var(--vang); color: var(--son-dam); font-weight: 600; white-space: nowrap; }
  & .goi:hover { background: #ffd970; }
  & .goi b { font-weight: 600; font-variant-numeric: tabular-nums; }
  & nav { position: relative; display: flex; gap: 8px; margin: 12px -16px 0; padding-bottom: 6px; overflow-x: auto; scrollbar-width: none; }
  & nav a { flex: none; display: flex; align-items: center; min-height: 52px; padding: 0 16px; font-weight: 600; white-space: nowrap; }
  & nav a:hover { color: var(--vang); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 8px; }
  & header :focus-visible { outline-color: #fff; outline-offset: -3px; box-shadow: inset 0 0 0 6px var(--muc); }
  & .hien { position: relative; overflow: hidden; min-height: 420px; }
  & .hien p { position: relative; padding: 118px 24px 0; color: var(--son); font: 600 clamp(36px, 5.4cqw, 68px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-align: center; text-wrap: balance; }
  & .lang { left: 0; bottom: 0; width: 100%; height: min(72%, 400px); object-fit: cover; object-position: 50% 100%; }
  & .canh { top: -70px; right: max(-60px, calc(50% - 860px)); width: 520px; height: auto; filter: drop-shadow(0 16px 12px #4d060b40); }
  & .den { top: -14px; width: 104px; height: auto; filter: drop-shadow(0 14px 12px #4d060b38); }
  & .den:nth-child(3) { left: max(32px, calc(50% - 632px)); }
  & .den:nth-child(4) { left: max(150px, calc(50% - 514px)); width: 136px; animation-delay: -2s; }
  & .den:nth-child(5) { left: max(300px, calc(50% - 364px)); width: 88px; animation-delay: -3.5s; }
  @container (max-width: 820px) {
    header { padding: 12px 16px 0; }
    .hang { flex-wrap: wrap; gap: 12px 6px; }
    .bien { padding: 14px 12px; margin: 5px; }
    .bien img { width: 118px; }
    form { order: 1; flex: 1 1 100%; max-width: none; }
    .goi { margin-left: auto; gap: 6px; padding: 0 12px; }
    .goi span { font-size: 0; }
    .goi b { font-size: 16px; }
    nav { margin-top: 6px; }
    .hien p { padding-top: 176px; }
    .canh { top: -46px; right: -70px; width: 300px; }
    .den:nth-child(3) { left: 20px; width: 72px; }
    .den:nth-child(4) { left: 96px; width: 92px; }
    .den:nth-child(5) { display: none; }
  }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-dau-trang, .t365-tet-dau-trang * { animation: none !important; transition: none !important; }
  .t365-tet-dau-trang .roi { display: none; }
}
`}</style>
    </div>
  )
}
