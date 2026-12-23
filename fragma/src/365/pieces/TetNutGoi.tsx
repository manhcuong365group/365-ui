import { MessageCircle, Phone } from "lucide-react"

export default function TetNutGoi({
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
  anh = "/anh365/khoang-thi-cong.webp",
  dinh = false,
}: { dienThoai?: string; zalo?: string; anh?: string; dinh?: boolean } = {}) {
  return (
    <div className="t365-tet-nut-goi" data-dinh={dinh || undefined}>
      <img className="hinh nen" src={anh} alt="" width={1000} height={667} />
      <div className="cum">
        <img className="hinh canh" src="/tet/nhanh-mai.svg" alt="" width={460} height={300} />
        <a className="lac" href={"tel:" + dienThoai}>
          <img src="/tet/long-den-do.svg" alt="" width={200} height={380} />
          <span>
            <Phone />
            Gọi
          </span>
        </a>
        <a className="lac" href={zalo} target="_blank" rel="noopener noreferrer">
          <img src="/tet/long-den-xanh.svg" alt="" width={200} height={380} />
          <span>
            <MessageCircle />
            Zalo
          </span>
        </a>
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-nut-goi {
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
  background: var(--muc);
  & .nen { inset: 0; width: 100%; height: 100%; object-fit: cover; }
  &::after { content: ""; position: absolute; z-index: 0; inset: 0; background: linear-gradient(90deg, #4d060b00 35%, #4d060bb3); }
  & .cum { position: absolute; z-index: 1; right: 0; bottom: 24px; display: flex; align-items: flex-start; padding: 30px 28px 0 0; transform: scale(1.7); transform-origin: 100% 100%; }
  & .canh { right: -18px; top: -18px; width: 240px; height: auto; filter: drop-shadow(0 6px 5px #0006); }
  & a { position: relative; display: block; width: 96px; border-radius: 40px; color: #fff; }
  & a img { width: 100%; height: auto; filter: drop-shadow(0 8px 8px #0007); }
  & a + a { margin: 34px 0 0 -10px; animation-delay: -2s; }
  & a span { position: absolute; top: 15%; left: 50%; display: grid; place-items: center; align-content: center; width: 58px; height: 58px; margin-left: -29px; border-radius: 50%; background: #8f0f18; box-shadow: 0 0 0 2px var(--vang); font-size: 14px; font-weight: 600; line-height: 18px; }
  & a + a span { background: #17411f; }
  & a:hover img { filter: brightness(1.2) drop-shadow(0 0 14px #ffb02e); }
  & a:hover span { box-shadow: 0 0 0 4px var(--vang); }
  &[data-dinh] { position: fixed; z-index: 40; inset: auto 0 0 auto; overflow: visible; width: auto; min-height: 0; background: none; container-type: normal; }
  &[data-dinh] .nen, &[data-dinh]::after { display: none; }
  &[data-dinh] .cum { bottom: calc(12px + env(safe-area-inset-bottom)); padding-right: 8px; transform: none; }
  @container (max-width: 820px) { .cum { padding-right: 8px; transform: scale(1.15); } }
}
@media (max-width: 767px) { .t365-tet-nut-goi[data-dinh] .cum { bottom: calc(84px + env(safe-area-inset-bottom)); } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-nut-goi, .t365-tet-nut-goi * { animation: none !important; transition: none !important; }
  .t365-tet-nut-goi .roi { display: none; }
}
`}</style>
    </div>
  )
}
