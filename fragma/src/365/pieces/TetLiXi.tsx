import { useState } from "react"

type Loc = { tieuDe: string; noiDung: string }

export default function TetLiXi({
  tieuDe = "Bóc lì xì đầu năm",
  loiMoi = "Chạm vào bao để mở, chạm lần nữa để bóc bao khác.",
  loc = [
    { tieuDe: "Đi đâu cũng tới, về nhà bình an", noiDung: "Lời chúc mẫu" },
    {
      tieuDe: "Kiểm tra đèn trước chuyến đi xa",
      noiDung: "Quà mẫu, thay bằng ưu đãi thật của web",
    },
    {
      tieuDe: "Xe êm, đường thông, cả năm hanh thông",
      noiDung: "Lời chúc mẫu",
    },
  ],
}: { tieuDe?: string; loiMoi?: string; loc?: Loc[] } = {}) {
  const [mo, datMo] = useState(false)
  const [so, datSo] = useState(0)
  function bam() {
    if (mo) datSo((so + 1) % loc.length)
    datMo(!mo)
  }
  return (
    <div className="t365-tet-li-xi" data-mo={mo || undefined}>
      <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
      <img className="hinh canh trai" src="/tet/canh-mai.svg" alt="" width={900} height={680} />
      <img className="hinh phao lac" src="/tet/day-phao.svg" alt="" width={120} height={500} />
      <img className="hinh phao lac" src="/tet/day-phao.svg" alt="" width={120} height={500} />
      <div className="dau">
        <h2>{tieuDe}</h2>
        <p>{loiMoi}</p>
      </div>
      <div className="bao">
        <div className="thiep" role="status">
          {loc.map((l, i) => (
            <div key={i} hidden={!mo || i !== so}>
              <img src="/tet/bong-mai.svg" alt="" width={96} height={96} />
              <h3>{l.tieuDe}</h3>
              <p>{l.noiDung}</p>
            </div>
          ))}
        </div>
        <button type="button" aria-expanded={mo} onClick={bam}>
          <img src="/tet/de.svg" alt="" width={460} height={420} />
          <span className="ten">{mo ? "Bóc bao khác" : "Mở lì xì"}</span>
        </button>
        <span className="nap" />
        <div className="no" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <img className="hinh them" src="/tet/li-xi.svg" alt="" width={200} height={270} />
      <img className="hinh them" src="/tet/li-xi.svg" alt="" width={200} height={270} />
      <img className="hinh banh" src="/tet/banh-chung.svg" alt="" width={420} height={330} />
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-li-xi {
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
  justify-items: center;
  min-height: max(100%, 700px);
  padding: 32px 16px 40px;
  background: radial-gradient(circle at 50% 62%, #fff6dc99, transparent 46%), var(--giay) url(/tet/giay-do.svg);
  text-align: center;
  &::after { content: ""; position: absolute; z-index: -1; inset: auto 0 0; height: 118px; background: linear-gradient(#8a4a22, #5b2a12); box-shadow: inset 0 8px 0 #b36a34; }
  & h2 { color: var(--son); font: 600 clamp(36px, 5cqw, 56px)/1.15 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .dau { position: relative; z-index: 2; max-width: 480px; }
  & .dau p { margin-top: 8px; }
  & .bao { position: relative; width: 260px; height: 330px; margin-top: 150px; border-radius: 16px; background: #6d0a10; box-shadow: 0 26px 30px -12px #3d040899; }
  & .thiep { position: absolute; z-index: 1; inset: 12px 14px 60px; border-radius: 12px; background: #fffaf0 url(/tet/giay-do.svg); box-shadow: 0 4px 14px #3d040859, inset 0 0 0 2px #e7bf62; transition: transform .6s cubic-bezier(.2, .9, .3, 1.15) .2s; }
  & .thiep div { display: grid; justify-items: center; gap: 6px; padding: 12px 18px 0; }
  & .thiep div[hidden] { display: none; }
  & .thiep img { width: 40px; height: 40px; }
  & h3 { color: var(--son); font-size: 18px; font-weight: 600; line-height: 24px; text-wrap: balance; }
  & .thiep p { color: #5d4338; font-size: 14px; line-height: 20px; text-wrap: balance; }
  &[data-mo] .thiep { transform: translateY(-158px); }
  & button { position: absolute; z-index: 2; inset: 0; border-radius: 16px; }
  & button::before { content: ""; position: absolute; inset: 0; border-radius: 16px; background: url(/tet/son-mai.svg), linear-gradient(100deg, #a30f19, #e0333a 46%, #b3141c); clip-path: polygon(0 0, 50% 27%, 100% 0, 100% 100%, 0 100%); }
  & .nap { position: absolute; z-index: 3; pointer-events: none; inset: 0 0 auto; height: 110px; border-radius: 16px 16px 0 0; background: linear-gradient(#d3252d, #960e17); clip-path: polygon(0 0, 100% 0, 50% 100%); transform-origin: 50% 0; transition: transform .35s ease-in; }
  & .nap::after { content: ""; position: absolute; left: 50%; bottom: 26px; width: 36px; height: 36px; margin-left: -18px; background: url(/tet/bong-mai.svg) center / contain; }
  &[data-mo] .nap { z-index: 0; transform: scaleY(-1); background: #8a0c15; }
  &[data-mo] .nap::after { visibility: hidden; }
  & button > img { position: absolute; left: 50%; top: 116px; width: 148px; height: auto; margin-left: -66px; }
  & .ten { position: absolute; inset: auto 20px 16px; padding: 8px 0; border-radius: 999px; background: var(--vang); color: var(--son-dam); font-weight: 600; }
  & button:hover .ten { background: #ffd970; }
  &:not([data-mo]) .bao:hover { transform: rotate(-1.5deg) translateY(-4px); }
  & .bao { transition: transform .25s; }
  & .no { position: absolute; z-index: 3; left: 50%; top: 20px; pointer-events: none; }
  & .no i { position: absolute; width: 10px; height: 14px; border-radius: 2px; background: var(--vang); opacity: 0; }
  & .no i:nth-child(3n) { background: #e2372f; }
  & .no i:nth-child(3n + 1) { background: #3f8a45; }
  &[data-mo] .no i { animation: t365-tet-no 1.3s cubic-bezier(.15, .7, .4, 1) .25s; }
  & .no i:nth-child(1) { --x: -170px; --y: -120px; }
  & .no i:nth-child(2) { --x: -130px; --y: -210px; }
  & .no i:nth-child(3) { --x: -90px; --y: -260px; }
  & .no i:nth-child(4) { --x: -40px; --y: -290px; }
  & .no i:nth-child(5) { --x: 20px; --y: -300px; }
  & .no i:nth-child(6) { --x: 70px; --y: -270px; }
  & .no i:nth-child(7) { --x: 120px; --y: -220px; }
  & .no i:nth-child(8) { --x: 165px; --y: -140px; }
  & .no i:nth-child(9) { --x: -190px; --y: -40px; }
  & .no i:nth-child(10) { --x: 185px; --y: -50px; }
  & .no i:nth-child(11) { --x: -150px; --y: -170px; }
  & .no i:nth-child(12) { --x: 145px; --y: -185px; }
  & .canh { top: -30px; right: -60px; width: min(46%, 620px); height: auto; filter: drop-shadow(0 14px 10px #4d060b33); }
  & .trai { right: auto; left: -60px; transform: scaleX(-1); }
  & .phao { top: 0; left: 21%; width: 66px; height: auto; filter: drop-shadow(0 12px 8px #4d060b40); }
  & .phao + .phao { left: auto; right: 21%; animation-delay: -2.4s; }
  & .them { right: calc(50% + 250px); bottom: 44px; width: 150px; height: auto; transform: rotate(-14deg); filter: drop-shadow(0 12px 8px #3d040880); }
  & .them + .them { right: calc(50% + 190px); bottom: 34px; transform: rotate(7deg); }
  & .banh { bottom: 22px; left: calc(50% + 190px); width: 250px; height: auto; }
  @container (max-width: 820px) {
    .dau { margin-top: 84px; }
    .canh { top: -26px; right: -80px; width: 300px; }
    .trai { left: -80px; right: auto; }
    .phao { display: none; }
    .bao { width: 236px; height: 300px; }
    button > img { width: 122px; margin-left: -56px; }
    .them { display: none; }
    .banh { left: auto; right: -24px; bottom: 0; width: 112px; }
  }
}
@keyframes t365-tet-no { 0% { opacity: 1; transform: none; } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(400deg); } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-li-xi, .t365-tet-li-xi * { animation: none !important; transition: none !important; }
  .t365-tet-li-xi .roi { display: none; }
}
`}</style>
    </div>
  )
}
