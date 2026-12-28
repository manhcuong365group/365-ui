import type { CSSProperties } from "react"
import { Pause, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

// Quả pháo ở hai bên, giữa trống cho chữ: vị trí ngang, cao, cỡ, lúc nổ.
const PHAO = [
  ["9%", "15%", 1, 0],
  ["90%", "18%", 1.05, 1.1],
  ["26%", "24%", 0.66, 2.1],
  ["74%", "12%", 0.7, 3],
  ["15%", "42%", 0.74, 4],
  ["84%", "44%", 0.8, 5],
].map(([x, y, s, d]) => ({ "--x": x, "--y": y, "--s": s, "--d": d + "s" })) as CSSProperties[]

/** Pháo hoa giao thừa. Thêm dinh để bắn ba lượt ở hai lề trang rồi tự hết. */
export default function TetPhaoHoa({
  dinh = false,
  tieuDe = "Giao thừa Đinh Mùi",
  loiMoi = "0 giờ thứ Bảy, 06/02/2027. Chúc cả nhà năm mới bình an.",
}: { dinh?: boolean; tieuDe?: string; loiMoi?: string } = {}) {
  const { goc, tat, doi } = useHieuUng("phao-hoa")
  return (
    <div
      ref={goc}
      className="t365-tet-phao-hoa"
      data-dinh={dinh || undefined}
      data-tat={tat || undefined}
    >
      <div className="lop" aria-hidden="true">
        {PHAO.map((p, i) => (
          <i key={i} style={p}>
            <b className="len" />
            <b className="loe" />
            <b className="no" />
            <b className="no trong" />
          </i>
        ))}
      </div>
      {!dinh && (
        <>
          <div className="chu">
            <h2>{tieuDe}</h2>
            <p>{loiMoi}</p>
          </div>
          <img className="hinh pho" src="/tet/pho-dem.svg" alt="" width={1600} height={260} />
          <div className="nuoc" aria-hidden="true">
            <img src="/tet/pho-dem.svg" alt="" width={1600} height={260} />
          </div>
        </>
      )}
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Tắt pháo hoa
        </span>
        <span className="bat">
          <Play />
          Bật pháo hoa
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-phao-hoa {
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
  min-height: max(100%, 660px);
  background: linear-gradient(#0b0a20, #1e1440 42%, #5a2147 70%, #b4512f 84%);
  color: #fff;
  & .chu { position: relative; z-index: 1; align-self: center; justify-self: center; max-width: 560px; padding: 40px 16px 250px; text-align: center; }
  & h2 { color: var(--vang); font: 600 clamp(44px, 5.8cqw, 80px)/1.12 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & .chu p { margin-top: 12px; font-size: 18px; line-height: 28px; text-wrap: balance; }
  & .pho { left: 0; bottom: 96px; width: 100%; height: 240px; object-fit: cover; object-position: 70% 100%; }
  & .nuoc { position: absolute; inset: auto 0 0; height: 96px; overflow: hidden; background: linear-gradient(#5b2b3f, #120d26); }
  & .nuoc img { width: 100%; height: 240px; object-fit: cover; object-position: 70% 100%; opacity: .3; filter: blur(2px); transform: scaleY(-1); }
  & .nuoc::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(#0000 0 7px, #ffc97a1f 7px 8px); }
  & .lop { position: absolute; inset: 0; overflow: hidden; }
  & .lop i { position: absolute; top: var(--y); left: var(--x); width: 0; height: 0; }
  & .lop b { position: absolute; opacity: 0; animation: 6s linear var(--d) infinite backwards; }
  & .no { width: calc(380px * var(--s)); aspect-ratio: 1; margin: calc(-180px * var(--s)) 0 0 calc(-190px * var(--s)); background: url(/tet/phao-hoa-vang.svg) center / contain no-repeat; animation-name: t365-tet-phao-no !important; }
  & .lop .trong { animation-name: t365-tet-phao-trong !important; }
  & i:nth-child(3n + 2) .no, & i:nth-child(3n) .trong { background-image: url(/tet/phao-hoa-hong.svg); }
  & i:nth-child(3n) .no:not(.trong), & i:nth-child(3n + 1) .trong { background-image: url(/tet/phao-hoa-ngoc.svg); }
  & .loe { width: 260px; height: 260px; margin: -130px 0 0 -130px; background: radial-gradient(#ffe9b0b3, #ffb04733 40%, #ffb04700 68%); animation-name: t365-tet-phao-loe !important; }
  & .len { width: 3px; height: 74px; margin-left: -1px; border-radius: 3px; background: linear-gradient(#fff3c4, #ffb04700); animation-name: t365-tet-phao-len !important; }
  &[data-dinh] { position: fixed; z-index: 30; inset: 0; width: auto; min-height: 0; background: none; pointer-events: none; }
  &[data-dinh] .lop b { animation-iteration-count: 3; }
  &[data-dinh] .tat { pointer-events: auto; animation: t365-tet-phao-het .4s 24s forwards; }
  @container (max-width: 820px) {
    .lop i { scale: .62; }
    .lop i:nth-child(n + 5) { display: none; }
    .chu { padding-top: 150px; }
    .pho, .nuoc img { height: 170px; }
  }
}
body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-phao-hoa[data-dinh] .tat { bottom: 92px; }
@media (max-width: 767px) { .t365-tet-phao-hoa[data-dinh] .tat { bottom: calc(84px + env(safe-area-inset-bottom)); } body:has(.t365-tet-hop-chao[data-dinh]) .t365-tet-phao-hoa[data-dinh] .tat { bottom: calc(160px + env(safe-area-inset-bottom)); } }
@keyframes t365-tet-phao-len { 0% { opacity: 0; transform: translateY(420px); } 4% { opacity: 1; } 15% { opacity: .9; transform: translateY(10px) scaleY(.5); } 17%, 100% { opacity: 0; transform: translateY(0) scaleY(.2); } }
@keyframes t365-tet-phao-loe { 0%, 15% { opacity: 0; transform: scale(.3); } 18% { opacity: .75; } 34%, 100% { opacity: 0; transform: scale(1.5); } }
@keyframes t365-tet-phao-no { 0%, 15% { opacity: 0; transform: scale(.03); animation-timing-function: cubic-bezier(.08, .75, .25, 1); } 17% { opacity: 1; } 38% { opacity: 1; transform: scale(.94); animation-timing-function: ease-in; } 62%, 100% { opacity: 0; transform: translateY(26px) scale(1.02); } }
@keyframes t365-tet-phao-trong { 0%, 17% { opacity: 0; transform: rotate(17deg) scale(.03); animation-timing-function: cubic-bezier(.08, .75, .25, 1); } 19% { opacity: 1; } 40% { opacity: 1; transform: rotate(17deg) scale(.5); } 48% { opacity: .35; } 55% { opacity: .9; } 72%, 100% { opacity: 0; transform: translateY(30px) rotate(17deg) scale(.58); } }
@keyframes t365-tet-phao-het { to { opacity: 0; visibility: hidden; } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-phao-hoa, .t365-tet-phao-hoa *, .t365-tet-phao-hoa *::before, .t365-tet-phao-hoa *::after { animation: none !important; transition: none !important; }
  .t365-tet-phao-hoa:not([data-dinh]) i:nth-child(-n + 2) .no { opacity: 1; }
  .t365-tet-phao-hoa i .trong { transform: rotate(17deg) scale(.5); }
  .t365-tet-phao-hoa .tat { display: none; }
}
`}</style>
    </div>
  )
}
