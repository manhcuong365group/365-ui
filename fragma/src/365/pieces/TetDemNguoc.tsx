import { useEffect, useState } from "react"

export default function TetDemNguoc({
  den = "2027-02-06T00:00:00+07:00",
  tieuDe = "Đếm ngược tới mùng 1",
  loiMoi = "Tết Đinh Mùi vào thứ Bảy, 06/02/2027. Muốn xe xong trước Tết, đặt lịch từ hôm nay.",
  daToi = "Chúc mừng năm mới Đinh Mùi",
}: { den?: string; tieuDe?: string; loiMoi?: string; daToi?: string } = {}) {
  const [con, datCon] = useState(() => Math.max(0, Date.parse(den) - Date.now()))
  useEffect(() => {
    const nhip = setInterval(() => datCon(Math.max(0, Date.parse(den) - Date.now())), 1000)
    return () => clearInterval(nhip)
  }, [den])
  const giay = Math.floor(con / 1000)
  const o = [
    [Math.floor(giay / 86400), "ngày"],
    [Math.floor(giay / 3600) % 24, "giờ"],
    [Math.floor(giay / 60) % 60, "phút"],
    [giay % 60, "giây"],
  ] as const
  return (
    <div className="t365-tet-dem-nguoc">
      <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
      <img className="hinh canh" src="/tet/canh-mai.svg" alt="" width={900} height={680} />
      <section>
        <ul role="timer">
          {o.map(([so, ten]) => (
            <li className="lac" key={ten}>
              <img src="/tet/long-den-chu.svg" alt="" width={200} height={380} />
              <strong>{String(so).padStart(2, "0")}</strong>
              <span>{ten}</span>
            </li>
          ))}
        </ul>
        <h2>{giay ? tieuDe : daToi}</h2>
        <p>{loiMoi}</p>
      </section>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-dem-nguoc {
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
  grid-template-columns: minmax(0, 1fr);
  background: radial-gradient(circle at 50% 24%, #8c1a1c, #4b0a12 48%, #24060f);
  color: #fff;
  &::before { content: ""; position: absolute; inset: 0; background: url(/tet/son-mai.svg); mask: linear-gradient(#000, transparent 70%); }
  & .lang { left: 0; bottom: 0; width: 100%; height: 54%; object-fit: cover; object-position: 50% 100%; filter: brightness(.42) saturate(.9); mask: linear-gradient(transparent 12%, #000 60%); }
  & section { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; justify-items: center; padding: 0 16px 150px; text-align: center; }
  & ul { display: flex; justify-content: center; gap: clamp(4px, 2cqw, 28px); }
  & li { position: relative; width: 190px; }
  & li:nth-child(even) { margin-top: 44px; animation-delay: -2.4s; }
  & li:nth-child(3) { animation-delay: -1.2s; }
  & li img { width: 100%; height: auto; margin-top: -6px; filter: drop-shadow(0 0 34px #ffb02e8c); }
  & li strong, & li span { position: absolute; left: 0; right: 0; color: #5d070d; }
  & li strong { top: 18.5%; font: 600 72px/1 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; font-variant-numeric: tabular-nums; }
  & li span { top: 38.5%; font-size: 18px; font-weight: 600; line-height: 1.3; }
  & h2 { margin-top: 8px; color: var(--vang); font: 600 clamp(38px, 5.4cqw, 68px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & p { max-width: 52ch; margin-top: 12px; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .canh { top: -70px; right: -90px; width: min(38%, 520px); height: auto; opacity: .95; filter: brightness(.86) drop-shadow(0 14px 14px #0008); }
  @container (max-width: 820px) {
    section { padding: 24px 8px 170px; }
    ul { gap: 0; }
    li { width: calc(25cqw - 4px); max-width: 130px; }
    li:nth-child(even) { margin-top: 28px; }
    li strong { top: 17%; font-size: clamp(30px, 9.4cqw, 52px); }
    li span { top: 37.5%; font-size: 14px; }
    h2 { margin-top: 32px; font-size: clamp(32px, 9cqw, 60px); }
    .canh { display: none; }
  }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-dem-nguoc, .t365-tet-dem-nguoc * { animation: none !important; transition: none !important; }
  .t365-tet-dem-nguoc .roi { display: none; }
}
`}</style>
    </div>
  )
}
