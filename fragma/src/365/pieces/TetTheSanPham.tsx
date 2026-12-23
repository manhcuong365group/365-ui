import { ArrowRight } from "lucide-react"

type SanPham = {
  ten: string
  href: string
  anh: string
  gia: string
  nhan?: string
}

// Dữ liệu mẫu: tên, ảnh và giá trên auto365.vn ngày 22/12/2026. Lấy lại từ kho dữ liệu của web khi dùng thật.
const SAN_PHAM: SanPham[] = [
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: "11.000.000 đ",
    nhan: "Quà Tết mẫu",
  },
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: "4.290.000 đ",
  },
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: "4.800.000 đ",
    nhan: "Quà Tết mẫu",
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: "6.500.000 đ",
  },
]

export default function TetTheSanPham({
  tieuDe = "Sắm Tết cho xe",
  xemTatCa = "/san-pham",
  sanPham = SAN_PHAM,
}: { tieuDe?: string; xemTatCa?: string; sanPham?: SanPham[] } = {}) {
  return (
    <div className="t365-tet-the-san-pham">
      <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
      <div className="dau">
        <h2>{tieuDe}</h2>
        <a href={xemTatCa}>
          Xem tất cả
          <ArrowRight />
        </a>
      </div>
      <div className="luoi">
        {sanPham.map((sp) => (
          <article key={sp.href}>
            <div className="anh">
              <img src={sp.anh} alt="" width={480} height={480} loading="lazy" />
            </div>
            <img className="hinh goc" src="/tet/nhanh-mai.svg" alt="" width={460} height={300} />
            {sp.nhan && <p className="the">{sp.nhan}</p>}
            <h3>
              <a href={sp.href}>{sp.ten}</a>
            </h3>
            <p className="gia">{sp.gia}</p>
            <span className="xem" aria-hidden="true">
              Xem sản phẩm
            </span>
          </article>
        ))}
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-the-san-pham {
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
  padding: 48px max(24px, calc(50% - 648px)) 56px;
  background: url(/tet/son-mai.svg), radial-gradient(circle at 20% 0, #c3202a, #8a0c15 60%, #6d0a10);
  & .canh { z-index: -1; top: -70px; right: -70px; width: min(48%, 620px); height: auto; opacity: .95; }
  & .dau { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; }
  & h2 { color: var(--vang); font: 600 clamp(36px, 5cqw, 60px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .dau a { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 12px; background: #6b0a11; color: #fff; font-weight: 600; }
  & .dau a:hover { background: #54070d; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; margin-top: 36px; }
  & article { position: relative; display: flex; flex-direction: column; padding: 12px; border-radius: 14px; background: #fdf6e6 url(/tet/giay-do.svg); box-shadow: 0 0 0 3px #7d0d14, 0 0 0 6px var(--vang), 0 26px 26px -8px #2a0306b3; transition: transform .2s; }
  & article:hover { transform: translateY(-6px); }
  & .anh { overflow: hidden; border-radius: 8px; background: #fff; }
  & .anh img { width: 100%; height: auto; aspect-ratio: 1; object-fit: contain; }
  & .goc { top: -34px; right: -26px; width: 68%; height: auto; filter: drop-shadow(0 6px 5px #3d040859); }
  & .the { position: absolute; top: -6px; left: 18px; width: 68px; padding: 14px 6px 22px; background: linear-gradient(90deg, #a30f19, #e0333a 46%, #b3141c); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 12px), 0 100%); color: #ffe9a8; font-size: 14px; font-weight: 600; line-height: 18px; text-align: center; }
  & h3 { flex: 1; margin-top: 14px; padding: 0 4px; font-size: 17px; font-weight: 600; line-height: 24px; }
  & h3 a::after { content: ""; position: absolute; inset: 0; border-radius: 14px; }
  & h3 a:focus-visible { outline: none; box-shadow: none; }
  & h3 a:focus-visible::after { outline: 3px solid #fff; outline-offset: 8px; }
  & .gia { margin-top: 8px; padding: 0 4px; color: var(--son); font-size: 22px; font-weight: 600; line-height: 30px; font-variant-numeric: tabular-nums; }
  & .xem { display: grid; place-items: center; min-height: 44px; margin-top: 12px; border-radius: 10px; background: var(--son); color: #fff; font-weight: 600; }
  & article:hover .xem { background: #96101a; }
  @container (max-width: 1000px) { .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 20px; } }
  @container (max-width: 640px) {
    .luoi { gap: 28px 18px; }
    article { padding: 8px; }
    .goc { top: -22px; right: -16px; }
    .the { left: 10px; width: 58px; padding: 10px 2px 18px; font-size: 13px; line-height: 16px; }
    h3 { font-size: 15px; line-height: 21px; }
    .gia { font-size: 18px; line-height: 26px; }
  }
}
@media (max-width: 640px) { .t365-tet-the-san-pham { padding: 32px 18px 40px; } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-the-san-pham, .t365-tet-the-san-pham * { animation: none !important; transition: none !important; }
  .t365-tet-the-san-pham .roi { display: none; }
}
`}</style>
    </div>
  )
}
