import { useState, type CSSProperties } from "react"
import { Gift, Pause, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

// Chỗ nằm, trễ, thời gian rơi, góc nằm, cao hơn nền bao nhiêu. Hạt thứ tư là bao lì xì.
const HAT = Array.from({ length: 28 }, (_, i) => ({
  "--x": ((i * 61.8) % 96) + 1 + "%",
  "--d": ((i * 7) % 11) / 12 + "s",
  "--t": 1 + ((i * 5) % 7) / 12 + "s",
  "--q": ((i * 53) % 70) - 35 + "deg",
  "--n": ((i * 11) % 5) * 9 + "px",
})) as CSSProperties[]

/** Bấm nút thì xu vàng và lì xì rơi. Thêm dinh: chỉ còn nút, hạt rơi trên cả màn hình rồi tan. */
export default function TetXuRoi({
  dinh = false,
  nut = "Nhận lộc đầu năm",
  loiChuc = "Chúc quý khách năm mới nhiều lộc, đường đi êm.",
  tieuDe = "Lộc rơi đầy sân",
  loiMoi = "Bấm nút, xu vàng và lì xì rơi xuống. Bấm lại để hứng thêm lượt nữa.",
}: { dinh?: boolean; nut?: string; loiChuc?: string; tieuDe?: string; loiMoi?: string } = {}) {
  const [lan, datLan] = useState(0)
  const { goc, tat, doi } = useHieuUng("xu-roi")
  return (
    <div
      ref={goc}
      className="t365-tet-xu-roi"
      data-dinh={dinh || undefined}
      data-tat={tat || undefined}
    >
      {!dinh && (
        <div className="chu">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
        </div>
      )}
      <button type="button" className="nhan" onClick={() => datLan(lan + 1)}>
        <Gift />
        {nut}
      </button>
      <p className="chuc" role="status">
        <span hidden={!lan}>{loiChuc}</span>
      </p>
      <div className="lop" key={lan} data-roi={lan > 0 || undefined} aria-hidden="true">
        {HAT.map((h, i) => (
          <i key={i} style={h}>
            <b />
          </i>
        ))}
      </div>
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Tắt xu rơi
        </span>
        <span className="bat">
          <Play />
          Bật xu rơi
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-xu-roi {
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
  align-content: center;
  justify-items: center;
  min-height: max(100%, 580px);
  padding: 40px 16px 150px;
  background: url(/tet/son-mai.svg), radial-gradient(circle at 50% 40%, #1f6146, #0e3527 62%, #08241a);
  color: #fff;
  text-align: center;
  &:not([data-dinh])::after { content: ""; position: absolute; z-index: -1; inset: auto 0 0; height: 84px; background: linear-gradient(#8f1a1c, #5d0b10); box-shadow: inset 0 4px 0 var(--vang); }
  & h2 { color: var(--vang); font: 600 clamp(42px, 6cqw, 78px)/1.12 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .chu p { max-width: 42ch; margin: 12px auto 0; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .nhan { position: relative; z-index: 2; display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 28px; border-radius: 999px; background: linear-gradient(#ffdf7d, #f2b632); box-shadow: 0 5px 0 #a3660c, 0 14px 22px #0006; color: var(--son-dam); font-size: 18px; font-weight: 600; transition: transform .1s; }
  & .nhan:hover { background: linear-gradient(#ffe89c, #f7c948); }
  & .nhan:active { transform: translateY(4px); }
  & .chu + .nhan { margin-top: 28px; }
  & .chuc { min-height: 28px; margin-top: 20px; color: #ffe9b0; font-size: 18px; line-height: 28px; }
  & .lop { position: absolute; z-index: 1; inset: 0; overflow: hidden; visibility: hidden; }
  & .lop[data-roi] { visibility: visible; }
  & .lop i { position: absolute; top: 0; left: var(--x); height: calc(100% - 14px - var(--n)); }
  & .lop[data-roi] i { animation: t365-tet-xu-xuong var(--t) var(--d) both; }
  & .lop b { position: absolute; bottom: 0; left: 0; width: 42px; height: 42px; margin-left: -21px; background: url(/tet/dong-xu.svg) center / contain; transform: rotate(var(--q)); }
  & .lop[data-roi] b { animation: t365-tet-xu-xoay calc(var(--t) * .72) linear var(--d) both; }
  & .lop i:nth-child(3n) b { width: 30px; height: 30px; }
  & .lop i:nth-child(4n) b { width: 46px; height: 64px; background-image: url(/tet/li-xi-nho.svg); }
  &[data-dinh] { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 12px; overflow: visible; width: auto; min-height: 0; padding: 0; background: none; color: inherit; container-type: normal; isolation: auto; }
  &[data-dinh] .lop { position: fixed; z-index: 30; }
  &[data-dinh] .lop[data-roi] { animation: t365-tet-xu-tan .6s 3s forwards; }
  &[data-dinh] .tat { position: static; }
  &[data-dinh] .chuc { min-height: 0; margin: 0; color: inherit; }
  @container (max-width: 820px) { .lop i:nth-child(n + 17) { display: none; } }
}
@media (max-width: 767px) { .t365-tet-xu-roi .lop i:nth-child(n + 17) { display: none; } }
@keyframes t365-tet-xu-xuong { 0% { transform: translateY(-110%); animation-timing-function: cubic-bezier(.5, .05, .9, .6); } 72% { transform: none; animation-timing-function: ease-out; } 82% { transform: translateY(-7%); animation-timing-function: ease-in; } 91% { transform: none; animation-timing-function: ease-out; } 95% { transform: translateY(-1.6%); animation-timing-function: ease-in; } 100% { transform: none; } }
@keyframes t365-tet-xu-xoay { from { transform: rotate(-160deg) rotateY(900deg); } to { transform: rotate(var(--q)) rotateY(0); } }
@keyframes t365-tet-xu-tan { to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-xu-roi, .t365-tet-xu-roi *, .t365-tet-xu-roi *::before, .t365-tet-xu-roi *::after { animation: none !important; transition: none !important; }
  .t365-tet-xu-roi[data-dinh] .lop, .t365-tet-xu-roi .tat { display: none; }
}
`}</style>
    </div>
  )
}
