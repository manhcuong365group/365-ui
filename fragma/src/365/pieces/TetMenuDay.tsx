import { Car, House, Phone, Search, Store } from "lucide-react"

export default function TetMenuDay({
  dangXem = "/",
  dienThoai = "0365365911",
  dinh = false,
}: { dangXem?: string; dienThoai?: string; dinh?: boolean } = {}) {
  const muc = [
    { ten: "Trang chủ", href: "/", Icon: House },
    { ten: "Sản phẩm", href: "/san-pham", Icon: Car },
    { ten: "Gọi", href: "tel:" + dienThoai, Icon: Phone },
    { ten: "Tìm", href: "/tim-kiem", Icon: Search },
    { ten: "Chi nhánh", href: "/chi-nhanh", Icon: Store },
  ]
  return (
    <div className="t365-tet-menu-day" data-dinh={dinh || undefined}>
      <div className="canh-xem">
        <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
        <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
        <img className="hinh den lac" src="/tet/long-den-do.svg" alt="" width={200} height={380} />
        <img
          className="hinh den lac"
          src="/tet/long-den-vang.svg"
          alt=""
          width={200}
          height={380}
        />
        <p>Năm mới, đường mới</p>
      </div>
      <nav aria-label="Menu chính">
        {muc.map(({ ten, href, Icon }) => (
          <a
            href={href}
            key={ten}
            aria-current={href === dangXem ? "page" : undefined}
            data-goi={ten === "Gọi" || undefined}
          >
            <span>
              <Icon />
            </span>
            {ten}
          </a>
        ))}
      </nav>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-menu-day {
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
  background: linear-gradient(#fbe3d3, #f6c7b0);
  & .canh-xem { position: relative; overflow: hidden; min-height: 560px; }
  & .canh-xem p { position: relative; margin: 176px 16px 0; color: var(--son); font: 600 clamp(38px, 6cqw, 72px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-align: center; text-wrap: balance; }
  & .lang { left: 0; bottom: 0; width: 100%; height: 400px; object-fit: cover; object-position: 50% 100%; }
  & .canh { top: -60px; right: -60px; width: min(70%, 560px); height: auto; }
  & .den { top: -10px; left: max(20px, calc(50% - 560px)); width: 96px; height: auto; }
  & .den + .den { left: max(112px, calc(50% - 450px)); width: 78px; animation-delay: -2s; }
  & nav { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); padding: 6px max(8px, calc(50% - 280px)) calc(6px + env(safe-area-inset-bottom)); background: url(/tet/son-mai.svg), linear-gradient(#b3141c, #7d0d14); border-top: 4px solid #e7ab33; color: #fff; }
  & nav a { display: grid; justify-items: center; align-content: end; gap: 2px; min-height: 56px; font-size: 13px; font-weight: 600; line-height: 18px; white-space: nowrap; }
  & nav span { display: grid; place-items: center; width: 36px; height: 34px; }
  & nav svg { width: 22px; height: 22px; }
  & [aria-current] { color: var(--vang); }
  & [aria-current] span { position: relative; width: 44px; height: 44px; margin-top: -8px; background: url(/tet/bong-mai.svg) center / contain no-repeat; color: #5d070d; }
  & [aria-current] svg { padding: 3px; border-radius: 50%; background: #ffe58a; }
  & [data-goi] span { width: 64px; height: 64px; margin-top: -34px; border: 4px solid var(--vang); border-radius: 50%; background: radial-gradient(circle at 40% 30%, #ff6a4d, #c81e1e 60%, #8f0f18); box-shadow: 0 0 0 4px #7d0d14, 0 8px 16px #3d0408; }
  & [data-goi] svg { width: 28px; height: 28px; }
  & nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
  & nav :focus-visible { outline-color: #fff; outline-offset: -2px; border-radius: 10px; box-shadow: none; }
  &[data-dinh] { position: fixed; z-index: 50; inset: auto 0 0; overflow: visible; min-height: 0; background: none; }
  &[data-dinh] .canh-xem { display: none; }
}
@media (min-width: 768px) { .t365-tet-menu-day[data-dinh] { display: none; } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-menu-day, .t365-tet-menu-day * { animation: none !important; transition: none !important; }
  .t365-tet-menu-day .roi { display: none; }
}
`}</style>
    </div>
  )
}
