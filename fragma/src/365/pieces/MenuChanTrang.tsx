import type { ComponentType } from "react"
import { FileText, MapPin, MessageCircle, Phone } from "lucide-react"

export type Muc = { ten: string; icon: ComponentType; href: string; chinh?: boolean }

/** Thanh dính đáy điện thoại, tối đa 5 mục, một mục chính tô màu. Máy tính tự ẩn. */
export function MenuChanTrang({
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
  chiDuong = "/chi-nhanh",
  baoGia = "#bao-gia",
}: {
  dienThoai?: string
  zalo?: string
  chiDuong?: string
  baoGia?: string
}) {
  const muc: Muc[] = [
    { ten: "Gọi", icon: Phone, href: "tel:" + dienThoai },
    { ten: "Zalo", icon: MessageCircle, href: zalo },
    { ten: "Chỉ đường", icon: MapPin, href: chiDuong },
    { ten: "Báo giá", icon: FileText, href: baoGia, chinh: true },
  ]
  return (
    <nav className="day" aria-label="Liên hệ nhanh">
      {muc.map(({ ten, icon: Icon, href, chinh }) => (
        <a
          key={ten}
          href={href}
          data-chinh={chinh}
          {...(href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
        >
          <Icon />
          {ten}
        </a>
      ))}
    </nav>
  )
}

/** Trang sản phẩm trên điện thoại. Dữ liệu mẫu theo auto365.vn ngày 22/12/2026. */
export default function ViDu({
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: { dienThoai?: string; zalo?: string } = {}) {
  return (
    <div className="t365-chan-trang">
      <div className="may">
        <main>
          <img src="/anh365/bi-led-v30-ultra.webp" alt="" width={480} height={480} />
          <h2>Bi LED X-Light V30 Ultra 2026</h2>
          <p>11.000.000 đ</p>
        </main>
        <MenuChanTrang dienThoai={dienThoai} zalo={zalo} />
      </div>
      <style>{`

.t365-chan-trang {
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
  & > section { width: min(100%, 390px); }
  & .may { position: relative; display: flex; flex-direction: column; width: min(100%, 390px); height: 440px; overflow: hidden; border: 1px solid var(--vien); border-radius: 16px; background: var(--color-canvas,#f3f8f8); box-shadow: 0 1px 2px #1018280a; }
  & .may { background: var(--the); }
  & main { flex: 1; min-height: 0; padding: 16px; overflow-y: auto; }
  & img { display: block; width: 100%; height: 252px; border: 1px solid var(--vien); border-radius: 12px; object-fit: contain; }
  & h2 { margin-top: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & main p { color: var(--shop-price, var(--dam)); font-size: 16px; font-weight: 600; line-height: 24px; }
  /* Trong web: position: fixed; bottom: 0, ẩn từ 768px và chừa padding-bottom cho body. */
  & .day { display: flex; gap: 4px; padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); border-top: 1px solid var(--vien); background: var(--the); box-shadow: 0 -4px 16px #1018280d; }
  & .day a { display: grid; flex: 1 1 0; justify-items: center; align-content: center; gap: 2px; min-width: 0; min-height: 48px; border-radius: 12px; font-size: 12px; font-weight: 500; line-height: 16px; white-space: nowrap; }
  & .day a:hover { background: var(--mo); }
  & .day svg { width: 20px; height: 20px; color: var(--dam); }
  & .day [data-chinh="true"] { flex-grow: 1.4; background: var(--nut); color: var(--tren); font-weight: 600; }
  & .day [data-chinh="true"]:hover { background: color-mix(in srgb, var(--chinh) 74%, black); }
  & .day [data-chinh="true"] svg { color: inherit; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chan-trang * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
