import { MessageCircle, Phone } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

export default function TetBanner({
  tieuDe = "Xe đẹp đón Tết",
  loiMoi = "Dán phim, lắp đèn, gắn camera trước ngày cả nhà lên đường về quê.",
  ghiChu = "Lịch mẫu: nhận xe đến hết 28 Tết (04/02/2027).",
  anh = "/anh365/bmw-330i-goc-ngoai.webp",
  moTaAnh = "BMW 330i màu xám tại xưởng Auto365",
  chuThich = "BMW 330i sau khi dán phim tại xưởng",
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  loiMoi?: string
  ghiChu?: string
  anh?: string
  moTaAnh?: string
  chuThich?: string
  dienThoai?: string
  zalo?: string
} = {}) {
  return (
    <div className="t365-tet-banner">
      <img className="hinh lang" src="/tet/lang-que.svg" alt="" width={1600} height={480} />
      <section>
        <div className="chu">
          <h2>{tieuDe}</h2>
          <p>{loiMoi}</p>
          <div className="nuts">
            <a className="nut" data-kieu="chinh" href={"tel:" + dienThoai}>
              <Phone />
              Gọi {soDep(dienThoai)}
            </a>
            <a className="nut" href={zalo} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Nhắn Zalo
            </a>
          </div>
          <p className="ghi">{ghiChu}</p>
        </div>
        <figure>
          <img src={anh} alt={moTaAnh} width={800} height={533} />
          <figcaption>{chuThich}</figcaption>
        </figure>
      </section>
      <img className="hinh de" src="/tet/de.svg" alt="" width={460} height={420} />
      <img className="hinh canh" src="/tet/canh-mai.svg" alt="" width={900} height={680} />
      <div className="roi" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-banner {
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
  background: linear-gradient(#8a0c15, #c3202a 62%, #e2552f);
  color: #fff;
  &::before { content: ""; position: absolute; inset: 0; background: url(/tet/son-mai.svg); mask: linear-gradient(#000 40%, transparent 80%); }
  & .lang { left: 0; bottom: 0; width: 100%; height: min(58%, 440px); object-fit: cover; object-position: 50% 100%; }
  & section { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; gap: 56px; width: min(1296px, 100% - 48px); margin: 0 auto; padding: 56px 0 168px; }
  & h2 { color: var(--vang); font: 600 clamp(48px, 7cqw, 92px)/1.12 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; text-shadow: 0 3px 0 #5d070d; text-wrap: balance; }
  & .chu p { max-width: 34ch; margin-top: 16px; font-size: 20px; line-height: 30px; text-wrap: pretty; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  & .chu .ghi { max-width: none; margin-top: 16px; font-size: 14px; line-height: 20px; }
  & .nut:not([data-kieu]) { background: #6b0a11; }
  & .nut:not([data-kieu]):hover { background: #54070d; }
  & figure { position: relative; padding: 18px 18px 0; background: #fdf4e0 url(/tet/giay-do.svg); box-shadow: 0 30px 40px -12px #3d0408b3; color: var(--muc); }
  & figure::before, & figure::after { content: ""; position: absolute; left: -16px; right: -16px; height: 16px; border-radius: 8px; background: linear-gradient(#a8612d, #5a2a12 60%, #3b1809); box-shadow: inset 14px 0 0 -2px #e0a83a, inset -14px 0 0 -2px #e0a83a, 0 6px 8px #3d040866; }
  & figure::before { top: -10px; }
  & figure::after { bottom: -10px; }
  & figure img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
  & figcaption { padding: 12px 4px 20px; font-size: 14px; line-height: 20px; }
  & .canh { z-index: 2; top: -56px; right: -56px; width: min(44%, 640px); height: auto; filter: drop-shadow(0 18px 14px #3d040880); }
  & .de { left: max(24px, calc(50% - 648px)); bottom: 14px; width: 176px; height: auto; }
  & .roi { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  & .roi i { position: absolute; top: -40px; width: 18px; height: 22px; background: url(/tet/canh-roi-mai.svg) center / contain no-repeat; animation: t365-tet-roi 13s linear infinite; }
  & .roi i:nth-child(1) { left: 12%; animation-delay: -2s; }
  & .roi i:nth-child(2) { left: 31%; width: 12px; animation-duration: 17s; animation-delay: -9s; }
  & .roi i:nth-child(3) { left: 48%; animation-duration: 15s; animation-delay: -5s; }
  & .roi i:nth-child(4) { left: 63%; width: 13px; animation-duration: 19s; animation-delay: -13s; }
  & .roi i:nth-child(5) { left: 77%; width: 22px; animation-duration: 12s; animation-delay: -7s; }
  & .roi i:nth-child(6) { left: 91%; width: 14px; animation-duration: 16s; animation-delay: -11s; }
  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border: 2px solid var(--vang); border-radius: 12px; color: #fff; font-weight: 600; white-space: nowrap; transition: transform .15s, background-color .15s; }
  & .nut:hover { background: #ffffff1f; }
  & .nut:active { transform: translateY(1px); }
  & .nut[data-kieu="chinh"] { background: var(--vang); color: var(--son-dam); }
  & .nut[data-kieu="chinh"]:hover { background: #ffd970; }
  @container (max-width: 820px) {
    section { grid-template-columns: minmax(0, 1fr); gap: 40px; width: calc(100% - 32px); padding: 96px 0 176px; }
    h2 { font-size: clamp(44px, 14cqw, 72px); }
    .chu p { font-size: 18px; line-height: 27px; }
    figure { margin: 0 12px; padding: 12px 12px 0; }
    .nuts .nut { flex: 1 1 auto; }
    .canh { top: -52px; right: -64px; width: 230px; }
    .de { left: 16px; width: 148px; }
    .lang { height: 300px; }
  }
}
@keyframes t365-tet-roi { from { transform: translate(0, 0) rotate(0); } to { transform: translate(-90px, 900px) rotate(620deg); } }
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-banner, .t365-tet-banner * { animation: none !important; transition: none !important; }
  .t365-tet-banner .roi { display: none; }
}
`}</style>
    </div>
  )
}
