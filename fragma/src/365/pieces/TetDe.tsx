import { Pause, Play } from "lucide-react"
import { useHieuUng } from "../hieu-ung"

const CANH = [0, 72, 144, 216, 288]

/** Dê Đinh Mùi vẽ bằng SVG: chớp mắt, vẫy tai, gật đầu, ngoáy đuôi. Thêm gon để chỉ lấy con dê, đặt vào khung rộng bao nhiêu cũng được. */
export default function TetDe({
  gon = false,
  tieuDe = "Dê con gật đầu chào khách",
  loiMoi = "Đặt cạnh lời chúc, trang cảm ơn hoặc trang 404 trong mấy ngày Tết.",
}: { gon?: boolean; tieuDe?: string; loiMoi?: string } = {}) {
  const { goc, tat, doi } = useHieuUng("de")
  return (
    <div ref={goc} className="t365-tet-de" data-gon={gon || undefined} data-tat={tat || undefined}>
      <section>
        {!gon && (
          <div className="chu">
            <h2>{tieuDe}</h2>
            <p>{loiMoi}</p>
          </div>
        )}
        <div className="con">
          <svg viewBox="0 0 360 400" role="img" aria-label="Dê con đeo yếm đỏ, tai cài hoa mai">
            <ellipse cx="180" cy="386" rx="118" ry="11" fill="#2a1712" opacity=".22" />
            <g
              stroke="#2a1712"
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="#fbeecb"
            >
              <path
                className="duoi"
                d="M264 268Q296 232 312 250Q322 268 304 280Q286 292 262 292Z"
                fill="#f2b632"
              />
              <path d="M108 316L112 380H138L140 322ZM252 316L248 380H222L220 322Z" fill="#dfa94a" />
              <path d="M180 212C240 204 290 232 288 288C290 338 246 354 180 354C114 354 70 338 72 288C70 232 120 204 180 212Z" />
              <path d="M140 326L144 382H172L172 336ZM220 326L216 382H188L188 336Z" />
              <path
                d="M112 368H138V382H113ZM248 368H222V382H247ZM143 366H172V382H144ZM217 366H188V382H216Z"
                fill="#2a1712"
              />
            </g>
            <path
              d="M112 296a16 16 0 1 1-14-22a27 27 0 0 1 27 27a37 37 0 0 1-22 32M248 296a16 16 0 1 0 14-22a27 27 0 0 0-27 27a37 37 0 0 0 22 32"
              fill="none"
              stroke="#b3141c"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M128 232Q180 266 232 232L240 270Q212 326 180 330Q148 326 120 270Z"
              fill="#c81e1e"
              stroke="#2a1712"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M134 272Q154 312 180 316Q206 312 226 272"
              fill="none"
              stroke="#f7c948"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="1 9"
            />
            <g
              className="dau"
              stroke="#2a1712"
              strokeWidth="6"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M150 88C146 42 112 14 70 22C96 36 104 64 116 104Z" fill="#c9822b" />
              <path d="M210 88C214 42 248 14 290 22C264 36 256 64 244 104Z" fill="#c9822b" />
              <path
                d="M106 50L128 40M112 70L140 58M118 90L148 76M254 50L232 40M248 70L220 58M242 90L212 76"
                fill="none"
                strokeWidth="4"
              />
              <g className="tai">
                <path d="M112 122C80 96 40 98 20 124C38 152 80 158 112 144Z" fill="#fbeecb" />
                <path
                  d="M100 128C78 114 54 114 40 125C56 138 80 142 100 137Z"
                  fill="#f0a08a"
                  stroke="none"
                />
              </g>
              <g className="tai ben">
                <path d="M248 122C280 96 320 98 340 124C322 152 280 158 248 144Z" fill="#fbeecb" />
                <path
                  d="M260 128C282 114 306 114 320 125C304 138 280 142 260 137Z"
                  fill="#f0a08a"
                  stroke="none"
                />
              </g>
              <path d="M160 236Q162 268 182 288Q194 266 200 236Z" fill="#f2b632" />
              <path
                d="M180 66C230 66 260 96 256 138C253 172 234 184 228 206C221 236 202 246 180 246C158 246 139 236 132 206C126 184 107 172 104 138C100 96 130 66 180 66Z"
                fill="#fbeecb"
              />
              <path
                d="M146 78Q156 112 170 94Q178 118 190 94Q206 112 214 78Q180 56 146 78Z"
                fill="#f2b632"
              />
              <g stroke="none">
                <ellipse cx="180" cy="208" rx="36" ry="28" fill="#fffaf0" />
                <circle cx="128" cy="174" r="12" fill="#ef8d7a" opacity=".6" />
                <circle cx="232" cy="174" r="12" fill="#ef8d7a" opacity=".6" />
                <path
                  d="M166 192Q180 184 194 192Q190 206 180 208Q170 206 166 192Z"
                  fill="#2a1712"
                />
              </g>
              <path
                d="M180 208V216Q170 228 158 219M180 216Q190 228 202 219"
                fill="none"
                strokeWidth="4.5"
              />
              <g className="mat" stroke="none">
                <ellipse cx="146" cy="146" rx="12" ry="14" fill="#2a1712" />
                <ellipse cx="214" cy="146" rx="12" ry="14" fill="#2a1712" />
                <circle cx="150" cy="141" r="4.5" fill="#fff" />
                <circle cx="218" cy="141" r="4.5" fill="#fff" />
              </g>
              <g transform="translate(246 92)" strokeWidth="2" stroke="#b86a12">
                {CANH.map((q) => (
                  <path
                    key={q}
                    transform={"rotate(" + q + ")"}
                    d="M0 -2C-14 -9 -14 -26 0 -28C14 -26 14 -9 0 -2Z"
                    fill="#ffcf3a"
                  />
                ))}
                <circle r="5" fill="#c2410c" />
              </g>
            </g>
            <circle cx="180" cy="300" r="15" fill="#f7c948" stroke="#2a1712" strokeWidth="5" />
            <path
              d="M180 302V311M171 298H189"
              stroke="#2a1712"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>
      <button type="button" className="tat" onClick={doi}>
        <span className="dang">
          <Pause />
          Cho dê đứng yên
        </span>
        <span className="bat">
          <Play />
          Cho dê cử động
        </span>
      </button>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-de {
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
  min-height: max(100%, 580px);
  background: linear-gradient(#fbf0d6, #f4d99a);
  & section { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); align-items: end; gap: 24px; width: min(1200px, 100% - 48px); margin: 0 auto; }
  &:not([data-gon])::before { content: ""; position: absolute; z-index: -1; inset: auto -10% 0; height: 118px; border-radius: 50% 50% 0 0 / 60px 60px 0 0; background: linear-gradient(#3f7a35, #24572a); }
  & .chu { align-self: center; padding: 40px 0 110px; }
  & h2 { max-width: 8em; color: var(--son); font: 600 clamp(42px, 5.8cqw, 76px)/1.12 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  & p { max-width: 36ch; margin-top: 12px; font-size: 18px; line-height: 28px; }
  & .con { position: relative; justify-self: center; width: min(100%, 430px); margin-bottom: 34px; }
  &:not([data-gon]) .con::before { content: ""; position: absolute; z-index: -1; inset: -6% -10% auto; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(#e4472f 0 56.5%, #f7c94866 57% 69.5%, #0000 70%); }
  & .con svg { display: block; width: 100%; height: auto; }
  & .con :is(.dau, .tai, .mat, .duoi) { animation: 6s ease-in-out infinite; }
  & .con .dau { transform-origin: 180px 236px; animation-name: t365-tet-de-gat; }
  & .con .tai { transform-origin: 112px 132px; animation-name: t365-tet-de-tai; animation-duration: 4.4s; }
  & .con .ben { transform-origin: 248px 132px; animation-direction: reverse; animation-delay: -1.3s; }
  & .con .mat { transform-origin: 180px 148px; animation-name: t365-tet-de-chop; animation-duration: 3.8s; }
  & .con .duoi { transform-origin: 266px 280px; animation-name: t365-tet-de-duoi; animation-duration: 2.8s; }
  &[data-tat] .con *, &[data-dung] .con * { animation-play-state: paused !important; }
  &[data-tat] .con * { animation: none !important; }
  &[data-gon] { display: block; min-height: 0; background: none; }
  &[data-gon] section { display: block; width: 100%; }
  &[data-gon] .con { width: 100%; margin: 0; }
  &[data-gon] .tat { position: static; margin: 8px auto 0; display: block; }
  @container (max-width: 820px) {
    section { grid-template-columns: minmax(0, 1fr); align-content: space-between; justify-items: center; width: calc(100% - 32px); }
    .chu { padding: 36px 0 0; text-align: center; }
    .con { width: 280px; margin-bottom: 76px; }
  }
}
@keyframes t365-tet-de-gat { 0%, 58%, 78%, 100% { transform: none; } 63% { transform: translateY(13px) rotate(-2deg); } 68% { transform: translateY(-3px); } 73% { transform: translateY(11px) rotate(2deg); } }
@keyframes t365-tet-de-tai { 0%, 40%, 66%, 100% { transform: none; } 45% { transform: rotate(-20deg); } 50% { transform: rotate(9deg); } 55% { transform: rotate(-15deg); } 60% { transform: rotate(5deg); } }
@keyframes t365-tet-de-chop { 0%, 90%, 97%, 100% { transform: none; } 93% { transform: scaleY(.06); } }
@keyframes t365-tet-de-duoi { 0%, 50%, 100% { transform: none; } 56%, 72%, 88% { transform: rotate(-16deg); } 64%, 80%, 94% { transform: rotate(8deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-de, .t365-tet-de *, .t365-tet-de *::before, .t365-tet-de *::after { animation: none !important; transition: none !important; }
  .t365-tet-de .tat { display: none; }
}
`}</style>
    </div>
  )
}
