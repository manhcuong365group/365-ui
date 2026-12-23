import { Check, Copy } from "lucide-react"
import { useState } from "react"

export default function TetThiep({
  khach = "anh Minh",
  loiChuc = "Năm Đinh Mùi, kính chúc gia đình mình dồi dào sức khoẻ, đi đâu cũng bình an, về nhà là có nhau. Cảm ơn đã tin và gửi xe cho chúng tôi trong năm qua.",
  kyTen = "Auto365",
}: { khach?: string; loiChuc?: string; kyTen?: string } = {}) {
  const [ten, datTen] = useState(khach)
  const [tin, datTin] = useState("")
  async function chep() {
    try {
      await navigator.clipboard.writeText("Kính gửi " + ten + ",\n" + loiChuc + "\n" + kyTen)
      datTin("Đã chép, dán vào Zalo để gửi")
    } catch {
      datTin("Trình duyệt chặn chép. Bôi đen lời chúc rồi chép tay.")
    }
  }
  return (
    <div className="t365-tet-thiep">
      <div className="ban">
        <div className="bia">
          <img className="hinh canh" src="/tet/canh-mai.svg" alt="" width={900} height={680} />
          <img className="hinh de" src="/tet/de.svg" alt="" width={460} height={420} />
          <strong>Chúc mừng năm mới</strong>
          <span>Đinh Mùi 2027</span>
        </div>
        <div className="loi">
          <h2>
            Kính gửi <b>{ten}</b>,
          </h2>
          <p>{loiChuc}</p>
          <p className="ky">{kyTen}</p>
          <img className="hinh hoa" src="/tet/canh-dao.svg" alt="" width={900} height={680} />
        </div>
      </div>
      <div className="viet">
        <label>
          Tên khách trên thiệp
          <input
            value={ten}
            maxLength={40}
            autoComplete="off"
            onChange={(e) => datTen(e.target.value)}
          />
        </label>
        <button type="button" onClick={chep}>
          {tin.startsWith("Đã") ? <Check /> : <Copy />}
          Chép lời chúc
        </button>
        <p role="status">{tin}</p>
      </div>
      <style>{`
@font-face { font-family: "Phudu"; src: url(/tet/phudu-viet.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; }
@font-face { font-family: "Phudu"; src: url(/tet/phudu-latin.woff2) format("woff2"); font-weight: 300 900; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F; }
.t365-tet-thiep {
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
  align-content: center;
  justify-items: center;
  gap: 28px;
  padding: 40px 24px 28px;
  background: repeating-linear-gradient(90deg, #0000 0 118px, #3b18091f 118px 120px), linear-gradient(#8a4a22, #5b2a12);
  & .ban { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: min(1040px, 100%); min-height: 470px; border-radius: 10px; box-shadow: 0 34px 44px -14px #1f0a03cc; }
  & .bia { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; padding: 0 20px 30px; border-radius: 10px 0 0 10px; background: url(/tet/son-mai.svg), linear-gradient(90deg, #a5101a, #c3202a 82%, #7d0d14); color: #fff; text-align: center; }
  & .bia::after { content: ""; position: absolute; inset: 14px; border: 2px solid var(--vang); border-radius: 4px; pointer-events: none; }
  & .bia .canh { top: -34px; right: -40px; width: 420px; height: auto; filter: drop-shadow(0 10px 8px #3d040880); }
  & .bia .de { left: 50%; bottom: 120px; width: 200px; height: auto; margin-left: -136px; }
  & .bia strong { color: var(--vang); font: 600 clamp(30px, 3.6cqw, 42px)/1.2 "Phudu", var(--font-inter, "Inter Variable"), sans-serif; }
  & .bia span { font-size: 18px; font-weight: 600; line-height: 28px; }
  & .loi { position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: center; padding: 40px 48px 120px; border-radius: 0 10px 10px 0; background: linear-gradient(90deg, #c9ab6d8c, transparent 12%), #fdf6e6 url(/tet/giay-do.svg); }
  & h2 { color: var(--son); font-size: 24px; font-weight: 600; line-height: 32px; overflow-wrap: anywhere; }
  & h2 b { font-weight: 600; }
  & .loi p { margin-top: 14px; font-size: 18px; line-height: 30px; text-wrap: pretty; }
  & .loi .ky { color: var(--son); font-weight: 600; }
  & .hoa { right: -50px; bottom: -30px; width: 330px; height: auto; transform: scaleY(-1); }
  & .viet { display: grid; grid-template-columns: minmax(0, 300px) auto; align-items: end; gap: 0 12px; color: #fff; }
  & label { font-weight: 600; }
  & input { display: block; width: 100%; min-height: 48px; margin-top: 4px; padding: 0 14px; border: 2px solid #e7bf62; border-radius: 12px; background: #fffaf0; color: var(--muc); font-weight: 400; }
  & button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border-radius: 12px; background: var(--vang); color: var(--son-dam); font-weight: 600; }
  & button:hover { background: #ffd970; }
  & .viet p { grid-column: 1 / -1; min-height: 24px; margin-top: 8px; }
  @container (max-width: 820px) {
    .ban { grid-template-columns: minmax(0, 1fr); }
    .bia { min-height: 380px; border-radius: 10px 10px 0 0; }
    .bia .canh { width: 300px; }
    .bia .de { width: 176px; }
    .loi { padding: 28px 24px 110px; border-radius: 0 0 10px 10px; background: linear-gradient(#c9ab6d8c, transparent 24px), #fdf6e6 url(/tet/giay-do.svg); }
    .loi p { font-size: 17px; line-height: 27px; }
    .hoa { width: 240px; }
    .viet { grid-template-columns: minmax(0, 1fr); gap: 12px; width: 100%; }
    .viet p { margin: 0; }
  }
}
@keyframes t365-tet-lac { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }
@media (prefers-reduced-motion: reduce) {
  .t365-tet-thiep, .t365-tet-thiep * { animation: none !important; transition: none !important; }
  .t365-tet-thiep .roi { display: none; }
}
`}</style>
    </div>
  )
}
