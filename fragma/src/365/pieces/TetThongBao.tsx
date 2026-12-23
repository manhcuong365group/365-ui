type Ngay = { thu: string; duong: string; am: string; nghi?: boolean }

export default function TetThongBao({
  tieuDe = "Lịch nghỉ Tết Đinh Mùi",
  noiDung = "Nghỉ từ 05/02 đến hết 10/02/2027. Mở lại sáng 11/02, mùng 6 Tết.",
  ghiChu = "Lịch mẫu, sửa theo lịch thật của từng chi nhánh.",
  moSan = true,
  lich = [
    { thu: "Thứ Năm", duong: "04/02", am: "28 Tết" },
    { thu: "Thứ Sáu", duong: "05/02", am: "29 Tết", nghi: true },
    { thu: "Thứ Bảy", duong: "06/02", am: "Mùng 1", nghi: true },
    { thu: "Chủ Nhật", duong: "07/02", am: "Mùng 2", nghi: true },
    { thu: "Thứ Hai", duong: "08/02", am: "Mùng 3", nghi: true },
    { thu: "Thứ Ba", duong: "09/02", am: "Mùng 4", nghi: true },
    { thu: "Thứ Tư", duong: "10/02", am: "Mùng 5", nghi: true },
    { thu: "Thứ Năm", duong: "11/02", am: "Mùng 6" },
  ],
}: {
  tieuDe?: string
  noiDung?: string
  ghiChu?: string
  moSan?: boolean
  lich?: Ngay[]
} = {}) {
  return (
    <div className="t365-tet-thong-bao">
      <details open={moSan}>
        <summary>
          <img src="/tet/de.svg" alt="" width={460} height={420} />
          <span className="tin">
            <b>{tieuDe}</b>
            <span>{noiDung}</span>
          </span>
          <span className="mo">Xem từng ngày</span>
        </summary>
        <div className="treo">
          <ol>
            {lich.map((n) => (
              <li key={n.duong} data-nghi={n.nghi || undefined}>
                <span>{n.thu}</span>
                <strong>{n.duong}</strong>
                <span>{n.am}</span>
                <em>{n.nghi ? "Nghỉ" : "Mở cửa"}</em>
              </li>
            ))}
          </ol>
          <p>{ghiChu}</p>
          <img className="hinh canh" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
        </div>
      </details>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-thong-bao {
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
  background: url(/tet/lang-que.svg) 50% 100% / max(100%, 900px) auto no-repeat, var(--giay) url(/tet/giay-do.svg);
  & summary { position: relative; z-index: 1; display: flex; align-items: center; gap: 16px; min-height: 76px; padding: 8px max(24px, calc(50% - 648px)); background: url(/tet/son-mai.svg), linear-gradient(90deg, #a5101a, #c3202a 50%, #a5101a); border-bottom: 5px solid #e7ab33; color: #fff; cursor: pointer; list-style: none; }
  & summary::-webkit-details-marker { display: none; }
  & summary img { flex: none; width: 64px; height: auto; }
  & .tin { flex: 1; min-width: 0; }
  & .tin b { display: block; color: var(--vang); font: 600 24px/30px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .tin span { display: block; }
  & .mo { flex: none; display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 16px; border: 2px solid var(--vang); border-radius: 12px; background: var(--son-dam); font-weight: 600; }
  & .mo::after { content: ""; width: 9px; height: 9px; margin-top: -4px; border: solid; border-width: 0 2px 2px 0; transform: rotate(45deg); }
  & [open] .mo::after { margin-top: 5px; transform: rotate(225deg); }
  & summary:hover .mo { background: #54070d; }
  & summary:focus-visible { outline-color: #fff; outline-offset: -8px; box-shadow: none; }
  & .treo { position: relative; padding: 88px max(24px, calc(50% - 648px)) 300px; }
  & ol { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 16px; }
  & li { position: relative; display: grid; justify-items: center; padding: 26px 4px 0; border-radius: 6px 6px 10px 10px; background: #fffdf7; box-shadow: 0 2px 0 #d9c69c, 0 5px 0 #fffdf7, 0 7px 0 #d9c69c, 0 20px 20px -6px #5b2a1259; text-align: center; }
  & li::before { content: ""; position: absolute; inset: 0 0 auto; height: 14px; border-radius: 6px 6px 0 0; background: radial-gradient(circle at 25% 50%, #fff 3px, transparent 4px), radial-gradient(circle at 75% 50%, #fff 3px, transparent 4px), var(--la); }
  & li[data-nghi]::before { background: radial-gradient(circle at 25% 50%, #fff 3px, transparent 4px), radial-gradient(circle at 75% 50%, #fff 3px, transparent 4px), var(--son); }
  & li strong { color: var(--la); font: 600 36px/44px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & li[data-nghi] strong { color: var(--son); }
  & li em { justify-self: stretch; margin: 10px -4px 0; padding: 8px 0; border-radius: 0 0 10px 10px; background: #e3edd6; color: #1d4a24; font-style: normal; font-weight: 600; }
  & li[data-nghi] em { background: #fbe1da; color: #96101a; }
  & .treo p { position: relative; z-index: 1; margin-top: 36px; text-align: center; }
  & .canh { top: -40px; right: -40px; width: min(46%, 600px); height: auto; filter: drop-shadow(0 14px 10px #4d060b33); }
  @container (max-width: 820px) {
    summary { flex-wrap: wrap; gap: 8px 12px; padding: 12px 16px; }
    summary img { width: 56px; }
    .mo { flex: 1 1 100%; justify-content: center; }
    .treo { padding: 72px 16px 230px; }
    ol { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 8px; }
    li strong { font-size: 27px; line-height: 36px; }
    li, .treo p { font-size: 14px; line-height: 20px; }
    .canh { width: 260px; right: -60px; }
  }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-thong-bao, .t365-tet-thong-bao * { animation: none !important; transition: none !important; }
  .t365-tet-thong-bao .roi { display: none; }
}
`}</style>
    </div>
  )
}
