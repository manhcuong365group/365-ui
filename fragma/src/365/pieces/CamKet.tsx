import type { ComponentType } from "react"
import { BadgeCheck, MapPin, MessageCircle, ShieldCheck } from "lucide-react"

export type Muc = { ten: string; chu: string; icon: ComponentType; href?: string }
// Dữ liệu mẫu: cam kết trên trang chủ auto365.vn ngày 22/12/2026. Chỉ ghi điều cửa hàng làm được thật.
const MUC: Muc[] = [
  { ten: "Hàng chính hãng", chu: "Bảo hành theo hãng, có phiếu", icon: BadgeCheck },
  {
    ten: "Lắp đặt tại chi nhánh",
    chu: "Kỹ thuật viên lắp và kiểm tra xe",
    icon: MapPin,
    href: "/chi-nhanh",
  },
  {
    ten: "Bảo hành điện tử",
    chu: "Tra cứu theo biển số",
    icon: ShieldCheck,
    href: "/he-thong-bao-hanh",
  },
  {
    ten: "Tư vấn qua Zalo",
    chu: "Gửi dòng xe, nhận báo giá",
    icon: MessageCircle,
    href: "https://zalo.me/0365365911",
  },
]

/** Ba hoặc bốn điều cửa hàng cam kết. Mục có trang riêng thì cả ô là link. */
export default function CamKet({ muc = MUC }: { muc?: Muc[] } = {}) {
  return (
    <div className="t365-cam-ket">
      <section aria-label="Cam kết của cửa hàng">
        <ul>
          {muc.map(({ ten, chu, icon: Icon, href }) => (
            <li key={ten}>
              <Icon />
              <div>
                <h3>{href ? <a href={href}>{ten}</a> : ten}</h3>
                <p>{chu}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <style>{`

.t365-cam-ket {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
  --tren: var(--color-primary-fg,#ffffff);
  --nut: color-mix(in srgb, var(--chinh) 85%, black);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --the: var(--color-surface,#ffffff);
  --mo: var(--color-surface-muted,#eaf2f2);
  --vien: var(--color-border,#dfe9ea);
  --vien-o: var(--color-border-strong,#c5d6d8);
  --do: var(--color-danger-hover,#b91c1c);
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--the);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  text-align: left;
  &, & *, & *::before, & *::after { box-sizing: border-box; }
  & h2, & h3, & p, & ul, & dl, & dd, & fieldset { margin: 0; padding: 0; border: 0; color: inherit; font: inherit; letter-spacing: 0; list-style: none; }
  & button, & input, & select, & textarea { margin: 0; color: inherit; font: inherit; }
  & button { padding: 0; border: 0; background: none; cursor: pointer; }
  & a { color: inherit; text-decoration: none; }
  & svg { flex: none; width: 16px; height: 16px; }
  & :focus-visible { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 1px; }
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 16px;
  & > section { width: min(100%, 1080px); }
  & ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1px; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--vien); }
  & li { position: relative; display: flex; gap: 12px; padding: 16px; background: var(--the); }
  & li:has(a):hover { background: var(--nhat); }
  & li > svg { width: 24px; height: 24px; color: var(--dam); }
  & h3 { font-weight: 600; }
  & a { outline: none; }
  & a::after { content: ""; position: absolute; inset: 0; }
  & li:has(a:focus-visible) { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: -3px; }
  & p { color: var(--phu); font-size: 13px; line-height: 18px; text-wrap: pretty; }
  @container (max-width: 480px) {
    ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    li { display: grid; align-content: start; gap: 8px; padding: 12px; }
  }
  padding: 24px 16px;
  & > section { width: min(100%, 1296px); }
  & ul { grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 0; border: 0; background: linear-gradient(100deg, var(--chinh), color-mix(in srgb, var(--chinh) 62%, black)); box-shadow: 0 20px 36px -18px color-mix(in srgb, var(--chinh) 60%, black); color: #fff; }
  & li { align-items: center; gap: 16px; padding: 28px 24px 28px 32px; background: none; }
  & li + li::before { content: ""; position: absolute; top: 20%; bottom: 20%; left: 0; width: 2px; background: #ffffff59; transform: skewX(-14deg); }
  & li:has(a):hover { background: #0000002e; }
  & li > svg { width: 56px; height: 56px; padding: 13px; border-radius: 50%; background: #fff; box-shadow: 0 6px 14px #00000040; }
  & h3 { font-size: 18px; line-height: 24px; }
  & p { margin-top: 2px; color: #fff; font-size: 14px; line-height: 20px; }
  & li:has(a:focus-visible) { outline-color: #fff; }
  @container (max-width: 1040px) { ul { grid-template-columns: repeat(2, minmax(0, 1fr)); } li:nth-child(odd)::before { display: none; } }
  @container (max-width: 520px) {
    li { gap: 12px; padding: 20px 14px; }
    li > svg { width: 48px; height: 48px; padding: 11px; }
    h3 { font-size: 16px; line-height: 22px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-cam-ket * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
