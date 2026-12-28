import type { CSSProperties } from "react"
import { Pause, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

// Mỗi góc ba đèn: hình, cách mép, dài dây, rộng, lệch nhịp.
const DEN = [
  ["tron", 12, 74, 148, 0],
  ["ong", 168, 34, 74, -1.7],
  ["tron", 262, 14, 88, -3.1],
].map(([hinh, x, day, w, d]) => ({
  hinh,
  bien: { "--x": x + "px", "--day": day + "px", "--w": w + "px", "--d": d + "s" } as CSSProperties,
}))
const Goc = ({ phai }: { phai?: boolean }) => (
  <div className={phai ? "goc phai" : "goc"}>
    {DEN.map((d, i) => (
      <span key={i} style={d.bien}>
        <img
          src={"/tet/den-" + d.hinh + ".svg"}
          alt=""
          width={d.hinh === "ong" ? 120 : 200}
          height={d.hinh === "ong" ? 230 : 180}
        />
        <img className="tua" src="/tet/den-tua.svg" alt="" width={60} height={150} />
      </span>
    ))}
  </div>
)

/** Đèn lồng hai góc trên. Thêm dinh vào đầu body: đèn treo ở đầu trang và cuộn đi cùng trang. */
export default function TetDenLong({
  dinh = false,
  tieuDe = "Treo đèn đón khách",
  loiMoi = "Đèn nằm gọn ở hai góc trên và cuộn đi cùng trang. Trên điện thoại mỗi góc còn một đèn nhỏ.",
}: { dinh?: boolean; tieuDe?: string; loiMoi?: string } = {}) {
  const { goc, tat, doi } = useHieuUng("den-long")
  return (
    <div
      ref={goc}
      className="t365-tet-den-long"
      data-dinh={dinh || undefined}
      data-tat={tat || undefined}
    >
      {!dinh && (
        <div className="chu">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
        </div>
      )}
      <div className="lop" aria-hidden="true">
        <Goc />
        <Goc phai />
      </div>
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Tắt đèn lồng
        </span>
        <span className="bat">
          <Play />
          Bật đèn lồng
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-den-long {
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
  background: radial-gradient(60% 70% at 14% 34%, #ffe39a, transparent), radial-gradient(60% 70% at 86% 34%, #ffe39a, transparent), linear-gradient(#d98a24, #efb044 40%, #e39a30);
  &:not([data-dinh])::before { content: ""; position: absolute; z-index: 1; inset: 0 0 auto; height: 46px; background: radial-gradient(circle at 50% 0, #a8472a 0 13px, #5b2015 14px 17px, transparent 18px) 0 16px / 36px 30px repeat-x, repeating-linear-gradient(90deg, #7d2f1c 0 14px, #b9573a 14px 22px, #7d2f1c 22px 36px) 0 0 / 100% 18px no-repeat; filter: drop-shadow(0 10px 8px #6b2a0a73); }
  &:not([data-dinh])::after { content: ""; position: absolute; inset: auto 0 0; height: 74px; background: linear-gradient(#8a3b1c, #6b2a14); box-shadow: inset 0 6px 0 #a85a30; }
  & .chu { align-self: center; justify-self: center; max-width: 520px; padding: 90px 16px 150px; text-align: center; }
  & h2 { color: var(--son-dam); font: 600 clamp(42px, 5.4cqw, 72px)/1.12 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & p { margin-top: 12px; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .lop { position: absolute; inset: 0; }
  & .goc { position: absolute; top: 0; left: 0; }
  & .goc.phai { left: auto; right: 0; transform: scaleX(-1); }
  & .goc span { position: absolute; top: 0; left: var(--x); width: var(--w); padding-top: var(--day); transform-origin: 50% 0; animation: t365-tet-den-dua 4.6s ease-in-out var(--d) infinite alternate; }
  & .goc span::before { content: ""; position: absolute; top: 0; left: 50%; width: 2px; height: calc(var(--day) + 8px); background: #7a4312; }
  & .goc span::after { content: ""; position: absolute; z-index: -1; inset: calc(var(--day) - 50px) -50px 0; background: radial-gradient(closest-side, #fff0a8, #ffd97a00); animation: t365-tet-den-sang 3.1s ease-in-out var(--d) infinite alternate; }
  & .goc img { width: 100%; height: auto; }
  & .goc .tua { width: 34%; margin: -4px auto 0; transform-origin: 50% 0; animation: t365-tet-den-tua 4.6s ease-in-out calc(var(--d) + .5s) infinite alternate; }
  &[data-dinh] { position: absolute; z-index: 30; inset: 0 0 auto; width: auto; height: 340px; min-height: 0; background: none; pointer-events: none; }
  & .lop { overflow: clip; }
  &[data-dinh] .goc { scale: .72; transform-origin: 0 0; }
  &[data-dinh] .goc.phai { transform-origin: 100% 0; }
  &[data-dinh] .tat { position: fixed; pointer-events: auto; }
  @container (max-width: 820px) {
    .goc { scale: .62; transform-origin: 0 0; }
    .goc.phai { transform-origin: 100% 0; }
    .goc span:nth-child(n + 2) { display: none; }
    .chu { padding-top: 210px; }
  }
}
body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-den-long[data-dinh] .tat { bottom: 92px; }
@media (max-width: 767px) { .t365-tet-den-long[data-dinh] .goc { scale: .36; } .t365-tet-den-long[data-dinh] .tat { bottom: calc(84px + env(safe-area-inset-bottom)); } body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-den-long[data-dinh] .tat { bottom: calc(160px + env(safe-area-inset-bottom)); } }
@keyframes t365-tet-den-dua { from { transform: rotate(-5deg); } to { transform: rotate(5deg); } }
@keyframes t365-tet-den-tua { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
@keyframes t365-tet-den-sang { from { opacity: .45; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-den-long, .t365-tet-den-long *, .t365-tet-den-long *::before, .t365-tet-den-long *::after { animation: none !important; transition: none !important; }
  .t365-tet-den-long .tat { display: none; }
}
`}</style>
    </div>
  )
}
