import { useEffect, useRef, useState } from "react"
import { MessageCircle, Phone, X } from "lucide-react"

const KHOA = "x365.tat.hop-chao"
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")

/** Hộp chào Tết ở góc trái dưới. Vào trang chỉ thấy huy hiệu nhỏ, khách bấm mới mở. Thêm dinh để ghim vào màn hình; khách ẩn thì hết phiên mới hiện lại. */
export default function TetHopChao({
  tieuDe = "Chúc mừng năm mới",
  loiChuc = "Năm Đinh Mùi, chúc anh chị đi đâu cũng êm, về nhà là vui.",
  ghiChu = "Lịch mẫu: nghỉ từ 05/02, mở lại 11/02 (mùng 6).",
  moSan = false,
  dinh = false,
  anh = "/anh365/bmw-330i-goc-ngoai.webp",
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  loiChuc?: string
  ghiChu?: string
  moSan?: boolean
  dinh?: boolean
  anh?: string
  dienThoai?: string
  zalo?: string
} = {}) {
  const [mo, datMo] = useState(moSan)
  const [an, datAn] = useState(false)
  const huy = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    try {
      if (dinh && sessionStorage.getItem(KHOA)) datAn(true)
    } catch {
      /* Trình duyệt chặn bộ nhớ thì huy hiệu hiện lại ở trang sau. */
    }
  }, [dinh])
  function tat() {
    datAn(true)
    try {
      if (dinh) sessionStorage.setItem(KHOA, "1")
    } catch {
      /* Như trên. */
    }
  }
  function gap() {
    datMo(false)
    huy.current!.focus()
  }
  return (
    <div className="t365-tet-hop-chao" data-dinh={dinh || undefined}>
      {!dinh && <img className="hinh nen" src={anh} alt="" width={800} height={533} />}
      <div
        className="goc"
        hidden={an}
        onKeyDown={(e) => {
          if (e.key === "Escape" && mo) gap()
        }}
      >
        <div className="hop" role="region" aria-label="Lời chào Tết" hidden={!mo}>
          <img className="hinh hoa" src="/tet/nhanh-mai.svg" alt="" width={460} height={300} />
          <button type="button" className="gap" aria-label="Thu gọn lời chào" onClick={gap}>
            <X />
          </button>
          <h2>{tieuDe}</h2>
          <p>{loiChuc}</p>
          <p className="ghi">{ghiChu}</p>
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
        </div>
        <div className="hieu">
          <button
            type="button"
            className="mo"
            ref={huy}
            aria-expanded={mo}
            onClick={() => datMo(!mo)}
          >
            <img src="/tet/de.svg" alt="" width={460} height={420} />
            Chào Tết
          </button>
          <button type="button" className="an" aria-label="Ẩn huy hiệu Tết" onClick={tat}>
            <X />
          </button>
        </div>
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-hop-chao {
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
  min-height: max(100%, 580px);
  background: var(--muc);
  & .nen { inset: 0; width: 100%; height: 100%; object-fit: cover; }
  & .goc { position: absolute; z-index: 1; left: 24px; bottom: 24px; width: 348px; max-width: calc(100% - 32px); }
  & .hop { position: relative; margin-bottom: 14px; padding: 96px 22px 22px; border: 2px solid #e7b33c; border-radius: 18px; background: linear-gradient(#0000 78px, #fffaf0 78px), url(/tet/son-mai.svg), linear-gradient(100deg, #a30f19, #cf2229); box-shadow: 0 18px 34px #2a171273; animation: t365-tet-chao-mo .25s ease-out; }
  & .hop::after { content: ""; position: absolute; bottom: -11px; left: 38px; width: 20px; height: 20px; border: solid #e7b33c; border-width: 0 2px 2px 0; background: #fffaf0; transform: rotate(45deg); }
  & .hoa { top: -26px; left: -30px; width: 165px; height: auto; transform: scaleX(-1); filter: drop-shadow(0 6px 5px #3d040859); }
  & .gap { position: absolute; top: 8px; right: 8px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; color: #fff; }
  & .gap:hover { background: #ffffff33; }
  & h2 { color: var(--son); font: 600 30px/36px "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .hop > p { margin-top: 6px; }
  & .hop .ghi { color: #6b4a3a; font-size: 14px; line-height: 20px; }
  & .nuts { display: grid; gap: 8px; margin-top: 16px; }
  & .nut { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 46px; border-radius: 10px; box-shadow: inset 0 0 0 2px var(--son); color: var(--son); font-weight: 600; }
  & .nut:hover { background: #ffeec2; }
  & .nut[data-kieu="chinh"] { background: var(--son); color: #fff; }
  & .nut[data-kieu="chinh"]:hover { background: var(--son-dam); }
  & .hieu { display: flex; align-items: center; width: fit-content; border-radius: 999px; background: url(/tet/son-mai.svg), linear-gradient(100deg, #a30f19, #cf2229); box-shadow: 0 0 0 2px #e7b33c, 0 10px 18px #2a171273; color: #fff; }
  & .mo { display: flex; align-items: center; gap: 10px; min-height: 60px; padding: 4px 8px 4px 4px; border-radius: 999px; font: 600 20px/1.2 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .mo img { width: 52px; height: 52px; padding: 6px; border-radius: 50%; background: #ffeec2; object-fit: contain; }
  & .mo:hover img { background: #ffdf7d; }
  & .an { display: grid; place-items: center; width: 44px; height: 44px; margin-right: 6px; border-radius: 50%; }
  & .an:hover { background: #ffffff33; }
  & .an svg { width: 18px; height: 18px; }
  &[data-dinh] { position: fixed; z-index: 38; inset: auto auto 0 0; overflow: visible; width: auto; min-height: 0; background: none; container-type: normal; }
  &[data-dinh] .goc { left: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); max-width: calc(100vw - 32px); }
  @container (max-width: 820px) { .goc { left: 16px; bottom: 16px; } }
}
@media (max-width: 767px) { .t365-tet-hop-chao[data-dinh] .goc { bottom: calc(84px + env(safe-area-inset-bottom)); } }
@keyframes t365-tet-chao-mo { from { opacity: 0; transform: translateY(12px); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-hop-chao, .t365-tet-hop-chao *, .t365-tet-hop-chao *::before, .t365-tet-hop-chao *::after { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
