import { useEffect, useState } from "react"
import { ArrowRight, X } from "lucide-react"

const KHOA = "x365.tat.thanh-uu-dai"

/** Thanh ưu đãi mỏng có đếm ngược và nút đóng. Thêm dinh để dính đầu trang; khách đóng thì ẩn tới hết phiên. */
export default function TetThanhUuDai({
  den = "2027-02-06T00:00:00+07:00",
  chu = "Ưu đãi mẫu: kiểm tra đèn trước chuyến về quê",
  moc = "tới mùng 1 Tết",
  daToi = "Chúc mừng năm mới Đinh Mùi",
  nut = "Xem ưu đãi",
  link = "/uu-dai-tet",
  dinh = false,
  anh = "/anh365/gle450-goc-ngoai.webp",
}: {
  den?: string
  chu?: string
  moc?: string
  daToi?: string
  nut?: string
  link?: string
  dinh?: boolean
  anh?: string
} = {}) {
  const [con, datCon] = useState(() => Math.max(0, Date.parse(den) - Date.now()))
  const [dong, datDong] = useState(false)
  useEffect(() => {
    const nhip = setInterval(() => datCon(Math.max(0, Date.parse(den) - Date.now())), 1000)
    return () => clearInterval(nhip)
  }, [den])
  useEffect(() => {
    try {
      if (dinh && sessionStorage.getItem(KHOA)) datDong(true)
    } catch {
      /* Trình duyệt chặn bộ nhớ thì thanh hiện lại ở trang sau. */
    }
  }, [dinh])
  function tat() {
    datDong(true)
    try {
      if (dinh) sessionStorage.setItem(KHOA, "1")
    } catch {
      /* Như trên. */
    }
  }
  const giay = Math.floor(con / 1000)
  const o = [
    [Math.floor(giay / 86400), "ngày"],
    [Math.floor(giay / 3600) % 24, "giờ"],
    [Math.floor(giay / 60) % 60, "phút"],
    [giay % 60, "giây"],
  ] as const
  return (
    <div
      className="t365-tet-thanh-uu-dai"
      data-dinh={dinh || undefined}
      data-het={!giay || undefined}
    >
      <div className="thanh" role="region" aria-label="Ưu đãi Tết" hidden={dong}>
        <img className="bao" src="/tet/li-xi-nho.svg" alt="" width={60} height={84} />
        <p>{giay ? chu : daToi}</p>
        <div className="dem" role="timer">
          {o.map(([so, ten]) => (
            <span key={ten}>
              <strong>{String(so).padStart(2, "0")}</strong>
              {ten}
            </span>
          ))}
          <em>{moc}</em>
        </div>
        <a href={link}>
          {nut}
          <ArrowRight />
        </a>
        <button type="button" aria-label="Đóng thanh ưu đãi" onClick={tat}>
          <X />
        </button>
      </div>
      {!dinh && <img className="nen" src={anh} alt="" width={1000} height={666} />}
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-thanh-uu-dai {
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
  display: flex;
  flex-direction: column;
  background: var(--muc);
  & .nen { flex: none; width: 100%; height: 560px; object-fit: cover; object-position: 50% 70%; }
  & .thanh { flex: none; position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; gap: 20px; min-height: 64px; padding: 6px 60px 6px 24px; border-bottom: 3px solid var(--vang); background: url(/tet/son-mai.svg), linear-gradient(100deg, #8f0d16, #c3202a 50%, #8f0d16); box-shadow: 0 6px 14px #3d040859; color: #fff; }
  & .thanh[hidden] { display: none; }
  & .bao { align-self: flex-start; width: 44px; height: auto; margin: 4px 0 -34px; transform: rotate(-9deg); filter: drop-shadow(0 6px 5px #3d040880); }
  & p { font-size: 18px; font-weight: 600; line-height: 24px; }
  & .dem { display: flex; align-items: center; gap: 6px; font-size: 14px; line-height: 16px; }
  & .dem span { display: grid; justify-items: center; min-width: 46px; padding: 3px 4px 4px; border-top: 4px solid var(--vang); border-radius: 5px; background: #fffaf0; color: #5d4338; font-size: 12px; }
  & .dem strong { color: var(--son); font: 600 22px/24px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; font-variant-numeric: tabular-nums; }
  & .dem em { margin-left: 4px; color: #ffe9b0; font-style: normal; }
  &[data-het] .dem { display: none; }
  & a { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 18px; border-radius: 10px; background: var(--vang); color: var(--son-dam); font-weight: 600; white-space: nowrap; }
  & a:hover { background: #ffe089; }
  & button { position: absolute; top: 50%; right: 8px; display: grid; place-items: center; width: 44px; height: 44px; margin-top: -22px; border-radius: 50%; }
  & button:hover { background: #ffffff2e; }
  & .thanh :focus-visible { outline-color: #fff; box-shadow: 0 0 0 5px var(--muc); }
  &[data-dinh] { position: sticky; z-index: 45; top: 0; display: block; overflow: visible; min-height: 0; background: none; }
  @container (max-width: 1000px) { .bao, .dem em { display: none; } .thanh { gap: 14px; } p { font-size: 16px; } }
  @container (max-width: 700px) {
    .thanh { flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 8px 12px 10px; }
    p { flex: 1 0 100%; padding-right: 44px; font-size: 15px; line-height: 22px; min-height: 36px; align-content: center; }
    button { top: 4px; right: 4px; margin: 0; }
    .dem { gap: 4px; }
    .dem span { min-width: 42px; }
    a { padding: 0 14px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tet-thanh-uu-dai, .t365-tet-thanh-uu-dai *, .t365-tet-thanh-uu-dai *::before, .t365-tet-thanh-uu-dai *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
