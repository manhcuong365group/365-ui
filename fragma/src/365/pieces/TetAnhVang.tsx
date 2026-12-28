import { ArrowRight, MessageCircle, Pause, Phone, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

type The = { ten: string; loai: string; anh: string; link: string }
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

/** Ánh vàng chạy quanh viền thẻ (lớp vien) và lướt qua nút (lớp nut). Bọc một món cần nhấn, đừng bọc cả trang. */
export default function TetAnhVang({
  tieuDe = "Món đáng nhấn, viền sáng vàng",
  loiMoi = "Ánh vàng chạy quanh thẻ và lướt qua nút. Dùng cho một hai món trên mỗi trang.",
  the = [
    {
      ten: "Bi LED X-Light V30 Ultra",
      loai: "Đèn ô tô",
      anh: "/anh365/bi-led-v30-ultra.webp",
      link: "/bi-led-v30-ultra",
    },
    {
      ten: "Camera hành trình 70mai A810S",
      loai: "Camera",
      anh: "/anh365/camera-70mai-a810s.webp",
      link: "/camera-70mai-a810s",
    },
    {
      ten: "Đèn gầm X-Light F30 Ultra",
      loai: "Đèn ô tô",
      anh: "/anh365/den-gam-f30-ultra.webp",
      link: "/den-gam-f30-ultra",
    },
  ],
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: { tieuDe?: string; loiMoi?: string; the?: The[]; dienThoai?: string; zalo?: string } = {}) {
  const { goc, tat, doi } = useHieuUng("anh-vang")
  return (
    <div ref={goc} className="t365-tet-anh-vang" data-tat={tat || undefined}>
      <section>
        <div className="dau">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
          <div className="nuts">
            <a className="nut" href={"tel:" + dienThoai}>
              <i className="lop" aria-hidden="true" />
              <Phone />
              Gọi {soDep(dienThoai)}
            </a>
            <a className="nut do" href={zalo} target="_blank" rel="noopener noreferrer">
              <i className="lop" aria-hidden="true" />
              <MessageCircle />
              Nhắn Zalo
            </a>
          </div>
        </div>
        <ul>
          {the.map((t) => (
            <li className="vien" key={t.link}>
              <i className="lop" aria-hidden="true" />
              <a href={t.link}>
                <img src={t.anh} alt="" width={480} height={480} />
                <small>{t.loai}</small>
                <h3>{t.ten}</h3>
                <span>
                  Xem sản phẩm
                  <ArrowRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Tắt ánh vàng
        </span>
        <span className="bat">
          <Play />
          Bật ánh vàng
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-anh-vang {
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
  & .lop { pointer-events: none; }
  & .tat { position: absolute; z-index: 3; left: 16px; bottom: 16px; min-height: 44px; padding: 0 16px 0 12px; border-radius: 999px; background: #fffaf0; box-shadow: 0 4px 12px #3d040840; color: var(--muc); font-size: 14px; font-weight: 600; }
  & .tat span { display: flex; align-items: center; gap: 8px; }
  & .tat:hover { background: #ffeec2; }
  &:not([data-tat]) .bat, &[data-tat] .dang, &[data-tat] .lop { display: none; }
  &[data-dung] :is(.lop, .lop *), &[data-dung] .lop *::before, &[data-dung] .lop *::after { animation-play-state: paused !important; }
  display: grid;
  min-height: max(100%, 560px);
  background: url(/tet/son-mai.svg), linear-gradient(120deg, #1c0a0c, #3b0c12 60%, #1c0a0c);
  color: #fff;
  & section { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); align-items: center; gap: 40px; width: min(1296px, 100% - 48px); margin: 0 auto; padding: 56px 0 84px; }
  & h2 { color: var(--vang); font: 600 clamp(36px, 4cqw, 54px)/1.16 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & .dau p { max-width: 40ch; margin-top: 12px; font-size: 18px; line-height: 28px; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
  & .nut { position: relative; isolation: isolate; overflow: hidden; display: inline-flex; align-items: center; gap: 8px; min-height: 52px; padding: 0 22px; border-radius: 12px; background: linear-gradient(#ffd96b, #eeab25); color: var(--son-dam); font-weight: 600; }
  & .nut.do { background: linear-gradient(#cf2229, #a10f18); box-shadow: inset 0 0 0 1px #f7c94899; color: #fff; }
  & .nut:hover { filter: brightness(1.1); }
  & .nut .lop { position: absolute; z-index: -1; inset: 0 auto 0 0; width: 44%; background: linear-gradient(100deg, #fff0, #fffc 50%, #fff0); transform: translateX(-130%); animation: t365-tet-vang-luot 4.2s ease-in-out infinite; }
  & .nut.do .lop { background: linear-gradient(100deg, #ffd96b00, #ffd96bb3 50%, #ffd96b00); animation-delay: .5s; }
  & ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
  & .vien { position: relative; isolation: isolate; overflow: hidden; padding: 3px; border-radius: 16px; background: #a8701c; }
  & .vien .lop { position: absolute; z-index: -1; top: 50%; left: 50%; width: 170%; aspect-ratio: 1; margin: -85% 0 0 -85%; background: conic-gradient(#ffd96b00 0 56%, #ffd96b 74%, #fffbe6 80%, #ffd96b 84%, #ffd96b00 90%); animation: t365-tet-vang-quanh 5s linear infinite; }
  & li:nth-child(2) .lop { animation-delay: -1.7s; }
  & li:nth-child(3) .lop { animation-delay: -3.3s; }
  & .vien a { display: flex; flex-direction: column; height: 100%; padding: 12px 16px 16px; border-radius: 13px; background: #fffdf8; color: var(--muc); }
  & .vien img { width: 100%; height: auto; }
  & small { margin-top: 8px; color: #6b4a3a; font-size: 14px; line-height: 20px; }
  & h3 { margin: 2px 0 12px; font-size: 18px; font-weight: 600; line-height: 26px; text-wrap: balance; }
  & .vien span { display: flex; align-items: center; gap: 6px; min-height: 28px; margin-top: auto; color: var(--son); font-weight: 600; }
  & .vien a:hover span { text-decoration: underline; text-underline-offset: 4px; }
  @container (max-width: 1000px) {
    section { grid-template-columns: minmax(0, 1fr); gap: 28px; width: calc(100% - 32px); padding-top: 40px; }
    ul { gap: 12px; }
  }
  @container (max-width: 600px) {
    ul { grid-template-columns: minmax(0, 1fr); }
    .vien a { display: grid; grid-template-columns: 116px 1fr; align-items: center; column-gap: 14px; }
    .vien img { grid-row: span 3; }
    h3 { margin: 0; text-wrap: wrap; }
    .nuts .nut { flex: 1 1 auto; justify-content: center; padding: 0 14px; }
  }
}
@keyframes t365-tet-vang-quanh { to { transform: rotate(1turn); } }
@keyframes t365-tet-vang-luot { 0%, 45% { transform: translateX(-130%); } 85%, 100% { transform: translateX(260%); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-anh-vang, .t365-tet-anh-vang *, .t365-tet-anh-vang *::before, .t365-tet-anh-vang *::after { animation: none !important; transition: none !important; }
  .t365-tet-anh-vang .tat { display: none; }
}
`}</style>
    </div>
  )
}
