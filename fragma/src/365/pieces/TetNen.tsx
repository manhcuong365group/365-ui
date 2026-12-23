import { useState, type ReactNode } from "react"

type Hoa = "mai" | "dao"

export default function TetNen({
  hoa = "mai",
  tieuDe = "Tết về bên hiên nhà",
  loiMoi = "Hình nền có lớp xa, lớp gần và cánh hoa rơi. Đặt nội dung của trang lên trên.",
  children,
}: { hoa?: Hoa; tieuDe?: string; loiMoi?: string; children?: ReactNode } = {}) {
  const [chon, datChon] = useState(hoa)
  return (
    <div className="t365-tet-nen" data-hoa={chon}>
      <div className="lop" aria-hidden="true">
        <i className="xa" />
        <i className="gan" />
        <i className="truoc" />
      </div>
      <div className="roi" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="trong">
        <h2>{tieuDe}</h2>
        <p>{loiMoi}</p>
        {children}
        <div className="doi" role="group" aria-label="Loại hoa">
          <button type="button" aria-pressed={chon === "mai"} onClick={() => datChon("mai")}>
            <img src="/tet/bong-mai.svg" alt="" width={96} height={96} />
            Hoa mai
          </button>
          <button type="button" aria-pressed={chon === "dao"} onClick={() => datChon("dao")}>
            <img src="/tet/bong-dao.svg" alt="" width={96} height={96} />
            Hoa đào
          </button>
        </div>
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-nen {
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
  --canh: url(/tet/canh-mai.svg);
  --cham: url(/tet/canh-roi-mai.svg);
  display: grid;
  min-height: max(100%, 620px);
  background: radial-gradient(circle at 24% 88%, #ef8a35, transparent 46%), linear-gradient(200deg, #7d0d14, #b3141c 55%, #d9482b);
  color: #fff;
  &[data-hoa="dao"] { --canh: url(/tet/canh-dao.svg); --cham: url(/tet/canh-roi-dao.svg); background: radial-gradient(circle at 24% 88%, #fff, transparent 50%), linear-gradient(200deg, #b9d6c0, #dfe9dc 45%, #fbe4e4); color: var(--muc); }
  &::before { content: ""; position: absolute; inset: 0; background: url(/tet/son-mai.svg); mask: linear-gradient(200deg, #000, transparent 60%); }
  &[data-hoa="dao"]::before { background: url(/tet/giay-do.svg); }
  & .lop i { position: absolute; aspect-ratio: 900 / 680; background: var(--canh) center / contain no-repeat; }
  & .xa { top: -40px; left: 14%; width: 520px; opacity: .55; filter: blur(4px); }
  & .gan { top: -50px; right: -70px; width: min(74%, 900px); filter: drop-shadow(0 22px 18px #3d040859); }
  & .truoc { bottom: -210px; left: -230px; width: 760px; transform: rotate(180deg); filter: blur(7px); opacity: .9; }
  & .trong { position: relative; z-index: 1; align-self: center; width: min(1296px, 100% - 48px); margin: 0 auto; padding: 120px 0 96px; }
  & h2 { max-width: 9em; color: var(--vang); font: 600 clamp(42px, 6.4cqw, 84px)/1.14 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-wrap: balance; }
  &[data-hoa="dao"] h2 { color: #a3123f; }
  & p { max-width: 38ch; margin-top: 12px; font-size: 18px; line-height: 28px; }
  & .doi { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  & button { display: flex; align-items: center; gap: 8px; min-height: 52px; padding: 0 20px 0 10px; border-radius: 999px; background: #fffaf0; box-shadow: 0 8px 16px #3d040840; color: var(--muc); font-weight: 600; }
  & button img { width: 34px; height: 34px; }
  & button:hover { background: #ffeec2; }
  & button[aria-pressed="true"] { box-shadow: 0 0 0 4px var(--vang), 0 8px 16px #3d040840; }
  &[data-hoa="dao"] button[aria-pressed="true"] { box-shadow: 0 0 0 4px #d42e64, 0 8px 16px #3d040826; }
  & .roi { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  & .roi i { position: absolute; top: -40px; width: 18px; height: 22px; background: url(/tet/canh-roi-mai.svg) center / contain no-repeat; animation: t365-tet-roi 13s linear infinite; }
  & .roi i:nth-child(1) { left: 12%; animation-delay: -2s; }
  & .roi i:nth-child(2) { left: 31%; width: 12px; animation-duration: 17s; animation-delay: -9s; }
  & .roi i:nth-child(3) { left: 48%; animation-duration: 15s; animation-delay: -5s; }
  & .roi i:nth-child(4) { left: 63%; width: 13px; animation-duration: 19s; animation-delay: -13s; }
  & .roi i:nth-child(5) { left: 77%; width: 22px; animation-duration: 12s; animation-delay: -7s; }
  & .roi i:nth-child(6) { left: 91%; width: 14px; animation-duration: 16s; animation-delay: -11s; }
  & .roi i { background-image: var(--cham); }
  @container (max-width: 820px) {
    .trong { width: calc(100% - 32px); padding: 250px 0 96px; }
    .xa { left: -10%; width: 340px; }
    .gan { top: -40px; right: -110px; width: 440px; }
    .truoc { bottom: -130px; left: -190px; width: 460px; }
  }
}
@keyframes t365-tet-roi { from { transform: translate(0, 0) rotate(0); } to { transform: translate(-90px, 900px) rotate(620deg); } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-nen, .t365-tet-nen * { animation: none !important; transition: none !important; }
  .t365-tet-nen .roi { display: none; }
}
`}</style>
    </div>
  )
}
