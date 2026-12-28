import { useState, type CSSProperties, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

type Hoa = "mai" | "dao" | "ca-hai"
const HOA: [Hoa, string][] = [
  ["ca-hai", "Mai và đào"],
  ["mai", "Hoa mai"],
  ["dao", "Hoa đào"],
]
// Hạt dồn về hai lề, cứ năm hạt mới có một hạt qua giữa trang.
const HAT = Array.from({ length: 18 }, (_, i) => ({
  "--x": (i % 5 === 4 ? 24 + ((i * 29) % 52) : (i % 2) * 80 + ((i * 7) % 19)) + "%",
  "--t": 10 + ((i * 7) % 8) + "s",
  "--d": -((i * 5) % 17) + "s",
  "--s": 0.6 + ((i * 37) % 50) / 100,
})) as CSSProperties[]

/** Hoa rơi theo gió. Thêm dinh để phủ cả trang: hoa nằm dưới nút gọi, không chặn bấm, tự mờ khi khách đang gõ. */
export default function TetHoaRoi({
  hoa = "ca-hai",
  dinh = false,
  anh = "/anh365/khoang-thi-cong.webp",
  tieuDe = "Gió đưa hoa về",
  loiMoi = "Cánh hoa rơi dày ở hai lề, thưa ở giữa để trang vẫn dễ đọc.",
  children,
}: {
  hoa?: Hoa
  dinh?: boolean
  anh?: string
  tieuDe?: string
  loiMoi?: string
  children?: ReactNode
} = {}) {
  const [chon, datChon] = useState(hoa)
  const { goc, tat, doi } = useHieuUng("hoa-roi")
  return (
    <div
      ref={goc}
      className="t365-tet-hoa-roi"
      data-hoa={chon}
      data-dinh={dinh || undefined}
      data-tat={tat || undefined}
    >
      {!dinh && (
        <>
          <img className="hinh nen" src={anh} alt="" width={1000} height={667} />
          <div className="trong">
            <h2>{tieuDe}</h2>
            <p>{loiMoi}</p>
            {children}
            <div className="doi" role="group" aria-label="Loại hoa">
              {HOA.map(([id, ten]) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={chon === id}
                  onClick={() => datChon(id)}
                >
                  {ten}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      <div className="lop" aria-hidden="true">
        <div className="gio">
          {HAT.map((h, i) => (
            <i key={i} style={h}>
              <b />
            </i>
          ))}
        </div>
      </div>
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Tắt hoa rơi
        </span>
        <span className="bat">
          <Play />
          Bật hoa rơi
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-hoa-roi {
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
  min-height: max(100%, 600px);
  background: var(--muc);
  color: #fff;
  & .nen { inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 62%; }
  & .nen + .trong::before { content: ""; position: absolute; z-index: -1; inset: 0 calc(50% - 50cqw); background: linear-gradient(#2a171200, #2a1712e6 62%); }
  & .trong { position: relative; z-index: 2; align-self: end; width: min(1296px, 100% - 48px); margin: 0 auto; padding: 120px 0 80px; }
  & h2 { color: var(--vang); font: 600 clamp(42px, 6cqw, 78px)/1.14 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .trong p { max-width: 40ch; margin-top: 8px; font-size: 18px; line-height: 28px; }
  & .doi { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
  & .doi button { min-height: 44px; padding: 0 18px; border-radius: 999px; background: #2a1712a6; box-shadow: inset 0 0 0 1px #fff9; font-weight: 600; }
  & .doi button:hover { background: #2a1712; }
  & .doi button[aria-pressed="true"] { background: var(--vang); box-shadow: none; color: var(--muc); }
  & .lop { position: absolute; z-index: 1; inset: 0; overflow: hidden; transition: opacity .3s; }
  & .gio { position: absolute; inset: 0; animation: t365-tet-gio 11s ease-in-out infinite; }
  & .lop i { position: absolute; top: 0; left: var(--x); height: 100%; animation: t365-tet-hoa-xuong var(--t) linear var(--d) infinite; }
  & .lop b { display: block; width: calc(30px * var(--s)); aspect-ratio: 24 / 26; background: url(/tet/canh-nho-mai.svg) center / contain no-repeat; animation: t365-tet-hoa-lieng calc(var(--t) / 3) ease-in-out var(--d) infinite; }
  & .lop i:nth-child(3n) b { width: calc(50px * var(--s)); aspect-ratio: 1; background-image: url(/tet/hat-mai.svg); }
  &[data-hoa="dao"] .lop b, &[data-hoa="ca-hai"] .lop i:nth-child(even) b { background-image: url(/tet/canh-nho-dao.svg); }
  &[data-hoa="dao"] .lop i:nth-child(3n) b, &[data-hoa="ca-hai"] .lop i:nth-child(6n) b { background-image: url(/tet/hat-dao.svg); }
  & .tat { left: auto; right: 16px; }
  &[data-dinh] { position: fixed; z-index: 30; inset: 0; width: auto; min-height: 0; background: none; pointer-events: none; }
  &[data-dinh] .tat { right: auto; left: 16px; pointer-events: auto; }
  @container (max-width: 820px) {
    .lop i:nth-child(n + 10) { display: none; }
    .trong { width: calc(100% - 32px); padding-bottom: 88px; }
  }
}
body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-hoa-roi[data-dinh] .tat { bottom: 92px; }
@media (max-width: 767px) { .t365-tet-hoa-roi[data-dinh] .tat { bottom: calc(84px + env(safe-area-inset-bottom)); } body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-hoa-roi[data-dinh] .tat { bottom: calc(160px + env(safe-area-inset-bottom)); } }
body:has(:is(input, textarea, select):focus) .t365-tet-hoa-roi[data-dinh] .lop { opacity: 0; }
@keyframes t365-tet-gio { 0%, 45%, 100% { transform: none; } 62% { transform: translateX(5%) skewX(-7deg); } 76% { transform: translateX(-1%) skewX(2deg); } }
@keyframes t365-tet-hoa-xuong { from { transform: translateY(-6%); } to { transform: translateY(102%); } }
@keyframes t365-tet-hoa-lieng { 0%, 100% { transform: translateX(-20px) rotate(0) rotateX(0); } 50% { transform: translateX(28px) rotate(150deg) rotateX(180deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-hoa-roi, .t365-tet-hoa-roi *, .t365-tet-hoa-roi *::before, .t365-tet-hoa-roi *::after { animation: none !important; transition: none !important; }
  .t365-tet-hoa-roi :is(.lop, .tat) { display: none; }
}
`}</style>
    </div>
  )
}
