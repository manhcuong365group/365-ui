import { useState } from "react"
import { ArrowRight, Check, ImageOff, ShoppingCart } from "lucide-react"

export type SanPham = {
  ten: string
  href: string
  anh?: string
  /** Số tiền. Bỏ trống thì hiện Liên hệ. */
  gia?: number
  giaCu?: number
  nhan?: string
  hetHang?: boolean
}

// Dữ liệu mẫu: tên, ảnh và giá trên auto365.vn ngày 22/12/2026. Lấy lại từ kho dữ liệu của web khi dùng thật.
const SAN_PHAM: SanPham[] = [
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
    nhan: "Mới",
  },
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
  },
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
    nhan: "Mới",
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
  },
]
const tien = (n: number) => n.toLocaleString("vi-VN") + " đ"

/** Một thẻ. Bấm ảnh hoặc tên mở trang sản phẩm, nút thêm vào giỏ bấm riêng. */
export function The({ sp, onThem }: { sp: SanPham; onThem?: (sp: SanPham) => void }) {
  const [xong, dat] = useState(false)
  const [hong, bao] = useState(false)
  const giam =
    sp.gia && sp.giaCu && sp.giaCu > sp.gia ? Math.round((1 - sp.gia / sp.giaCu) * 100) : 0
  const nhan = sp.hetHang ? "Hết hàng" : giam ? "Giảm " + giam + "%" : sp.nhan
  return (
    <article data-het={sp.hetHang}>
      <div className="anh">
        {sp.anh && !hong ? (
          <img
            src={sp.anh}
            alt=""
            width={480}
            height={480}
            loading="lazy"
            onError={() => bao(true)}
          />
        ) : (
          <span>
            <ImageOff />
            Chưa có ảnh
          </span>
        )}
        {nhan && <p>{nhan}</p>}
      </div>
      <h3>
        <a href={sp.href}>{sp.ten}</a>
      </h3>
      <p className="gia">
        {sp.gia ? tien(sp.gia) : "Liên hệ"}
        {!!giam && <s>{tien(sp.giaCu!)}</s>}
      </p>
      {sp.gia && !sp.hetHang ? (
        <button
          type="button"
          className="nut"
          data-kieu="chinh"
          aria-label={"Thêm " + sp.ten + " vào giỏ"}
          onClick={() => {
            dat(true)
            setTimeout(() => dat(false), 1600)
            onThem?.(sp)
          }}
        >
          {xong ? <Check /> : <ShoppingCart />}
          <span role="status">{xong ? "Đã thêm" : "Thêm vào giỏ"}</span>
        </button>
      ) : (
        <a className="nut" href={sp.href} aria-label={"Hỏi về " + sp.ten}>
          {sp.hetHang ? "Hỏi ngày có hàng" : "Hỏi giá"}
        </a>
      )}
    </article>
  )
}

export default function TheSanPham({
  tieuDe = "Đèn và camera hành trình",
  xemTatCa = "/nang-cap-anh-sang",
  sanPham = SAN_PHAM,
  onThem,
}: {
  tieuDe?: string
  xemTatCa?: string
  sanPham?: SanPham[]
  onThem?: (sp: SanPham) => void
} = {}) {
  return (
    <div className="t365-san-pham">
      <header>
        <h2>{tieuDe}</h2>
        <a href={xemTatCa}>
          Xem tất cả
          <ArrowRight />
        </a>
      </header>
      <div className="luoi">
        {sanPham.map((sp) => (
          <The key={sp.href} sp={sp} onThem={onThem} />
        ))}
      </div>
      <style>{`
.t365-san-pham {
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
  padding: 16px;
  & header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 8px; }
  & h2 { font-size: 20px; font-weight: 600; line-height: 28px; }
  & header a { display: flex; flex: none; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-weight: 600; }
  & header a:hover { text-decoration: underline; text-underline-offset: 4px; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & article { position: relative; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); transition: box-shadow .2s; }
  & article:hover { box-shadow: 0 8px 24px #1018281a; }
  & article:has(h3 a:focus-visible) { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 2px; }
  & .anh { position: relative; aspect-ratio: 1; background: #ffffff; }
  & .anh img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  & .anh span { display: grid; place-content: center; justify-items: center; gap: 8px; height: 100%; background: var(--mo); color: var(--phu); font-size: 13px; }
  & .anh p { position: absolute; bottom: 8px; left: 12px; padding: 2px 8px; border-radius: 99px; background: var(--nut); color: var(--tren); font-size: 12px; font-weight: 600; line-height: 18px; }
  & [data-het="true"] img { opacity: .5; }
  & [data-het="true"] .anh p { background: var(--chu); color: #ffffff; }
  & h3 { display: -webkit-box; min-height: 40px; margin: 12px 12px 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow-wrap: anywhere; font-weight: 500; }
  & h3 a { outline: none; }
  & h3 a::after { content: ""; position: absolute; inset: 0; }
  & article:hover h3 a { color: var(--dam); }
  & .gia { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px; margin: 4px 12px 12px; color: var(--shop-price, var(--dam)); font-size: 16px; font-weight: 600; line-height: 24px; font-variant-numeric: tabular-nums; }
  & s { color: var(--phu); font-size: 13px; font-weight: 400; }
  & article .nut { position: relative; z-index: 1; margin: auto 12px 12px; padding: 0 8px; }
  @container (max-width: 800px) { .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }

  & .nut { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 40px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280d; font-weight: 600; white-space: nowrap; transition: background-color .15s, border-color .15s; }
  & .nut:hover { background: var(--mo); }
  & .nut[data-kieu="chinh"] { border-color: transparent; background: var(--nut); color: var(--tren); }
  & .nut[data-kieu="chinh"]:hover { background: color-mix(in srgb, var(--chinh) 74%, black); }
  & .nut[data-kieu="xoa"] { border-color: transparent; background: var(--color-danger,#dc2626); color: #ffffff; }
  & .nut[data-kieu="xoa"]:hover { background: var(--do); }
  & .nut[data-kieu="chim"] { border-color: transparent; background: none; box-shadow: none; }
  & .nut[data-kieu="chim"]:hover { background: var(--mo); }
  & .nut:disabled, & .nut[aria-disabled="true"] { opacity: .55; cursor: not-allowed; }
  & .quay { animation: t365-quay .8s linear infinite; }
  @media (pointer: coarse) { & .nut { min-height: 44px; } }
  @container (max-width: 640px) { .nut { min-height: 44px; } }

  @container (max-width: 480px) {
    article .nut { margin: auto 8px 8px; }
    h3 { margin: 8px 8px 0; }
    .gia { margin: 4px 8px 8px; }
  }
  --dem: #14181d;
  padding: 40px max(16px, calc(50% - 648px)) 32px;
  background: linear-gradient(var(--chinh) 0 6px, transparent 6px), linear-gradient(105deg, #2a323b, var(--dem) 55%) 0 0 / 100% 300px no-repeat, var(--the);
  & header { margin-bottom: 24px; color: #fff; }
  & h2 { font-size: 32px; line-height: 40px; }
  & header a { padding: 0 16px; border: 1px solid #ffffff73; border-radius: 12px; color: #fff; }
  & header a:hover { background: #ffffff1f; text-decoration: none; }
  & header a:focus-visible { outline-color: #fff; }
  & article { border: 0; box-shadow: 0 1px 2px #10182826, 0 16px 32px -12px #10182840; transition: transform .2s, box-shadow .2s; }
  & article:hover { transform: translateY(-4px); box-shadow: 0 2px 4px #10182826, 0 24px 40px -12px #10182859; }
  & .anh { overflow: hidden; }
  & .anh img { transition: transform .3s; }
  & article:hover .anh img { transform: scale(1.05); }
  & .anh p { bottom: 0; left: 0; padding: 6px 22px 6px 14px; border-radius: 0; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 100%, 0 100%); font-size: 14px; line-height: 20px; }
  & h3 { min-height: 48px; margin: 16px 16px 0; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .gia { margin: 8px 16px 16px; font-size: 24px; line-height: 32px; }
  & article .nut { min-height: 48px; margin: auto 16px 16px; font-size: 16px; }
  @container (max-width: 640px) {
    header { margin-bottom: 16px; }
    h2 { font-size: 24px; line-height: 32px; }
    h3 { min-height: 40px; margin: 12px 10px 0; font-size: 14px; line-height: 20px; }
    .gia { margin: 6px 10px 10px; font-size: 18px; line-height: 26px; }
    article .nut { margin: auto 10px 10px; padding: 0 4px; font-size: 14px; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .t365-san-pham * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
