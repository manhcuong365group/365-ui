import { useEffect, useRef, useState } from "react"
import { ArrowRight, MessageCircle, Minus, Phone, Plus, ShoppingCart, Trash2 } from "lucide-react"

/** 0365365911 thành 0365 365 911, 19009365 thành 1900 9365. */
const soDep = (s: string) =>
  s.length === 10
    ? s.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")
    : s.replace(/^(1[89]00)(\d+)$/, "$1 $2")
type LienHe = { dienThoai: string; zalo: string }
/** Web chỉ mời gọi hotline và nhắn Zalo. */
function NutGoi({ dienThoai, zalo }: LienHe) {
  return (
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
  )
}
export type Dong = { ma: string; ten: string; href: string; anh: string; gia: number; so: number }
// Dữ liệu mẫu: tên, ảnh và giá trên auto365.vn ngày 22/12/2026.
const DONG: Dong[] = [
  {
    ma: "SP01",
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
    so: 1,
  },
  {
    ma: "SP02",
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
    so: 2,
  },
]
export type SanPham = { ten: string; href: string; anh: string; gia?: number }
const GOI_Y: SanPham[] = [
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
  },
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
  },
]
const tien = (n: number) => n.toLocaleString("vi-VN") + " đ"

/** Giỏ hàng: đổi số lượng, bỏ món có hoàn tác. Khách chốt đơn bằng cách gọi hoặc nhắn Zalo, web không thu tiền. */
export default function TrangGioHang({
  dong: dau = DONG,
  goiY = GOI_Y,
  tiepTuc = "/",
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
  onDoi,
}: {
  dong?: Dong[]
  goiY?: SanPham[]
  tiepTuc?: string
  onDoi?: (dong: Dong[]) => void
} & Partial<LienHe> = {}) {
  const [dong, dat] = useState(dau)
  const [bo, ghi] = useState<{ ten: string; cu: Dong[] }>()
  const tin = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (bo) tin.current?.focus()
  }, [bo])
  const doi = (moi: Dong[]) => (dat(moi), onDoi?.(moi))
  const them = (ma: string, n: number) =>
    doi(dong.map((d) => (d.ma === ma ? { ...d, so: Math.min(99, Math.max(1, d.so + n)) } : d)))
  return (
    <div className="t365-gio-hang">
      <div className="rong">
        <h1>Giỏ hàng</h1>
        <p className="bao" role="status" tabIndex={-1} ref={tin} hidden={!bo}>
          {bo && (
            <>
              <span>Đã bỏ {bo.ten}</span>
              <button type="button" className="nut" onClick={() => (doi(bo.cu), ghi(undefined))}>
                Hoàn tác
              </button>
            </>
          )}
        </p>
        <div className="cot" hidden={!dong.length}>
          <ul className="dong">
            {dong.map((d) => (
              <li key={d.ma} data-gia={d.gia}>
                <img src={d.anh} alt="" width={96} height={96} />
                <div>
                  <h2>
                    <a href={d.href}>{d.ten}</a>
                  </h2>
                  <p className="phu">{tien(d.gia)}</p>
                </div>
                <div className="so" role="group" aria-label={"Số lượng " + d.ten}>
                  <button
                    type="button"
                    aria-label="Bớt một"
                    disabled={d.so < 2}
                    onClick={() => them(d.ma, -1)}
                  >
                    <Minus />
                  </button>
                  <b aria-live="polite">{d.so}</b>
                  <button type="button" aria-label="Thêm một" onClick={() => them(d.ma, 1)}>
                    <Plus />
                  </button>
                </div>
                <p className="gia">{tien(d.gia * d.so)}</p>
                <button
                  type="button"
                  className="xoa"
                  aria-label={"Bỏ " + d.ten}
                  onClick={() => (
                    ghi({ ten: d.ten, cu: dong }),
                    doi(dong.filter((x) => x.ma !== d.ma))
                  )}
                >
                  <Trash2 />
                </button>
              </li>
            ))}
          </ul>
          <aside aria-label="Tổng cộng">
            <dl>
              <div>
                <dt>Tạm tính</dt>
                <dd className="tong">{tien(dong.reduce((s, d) => s + d.gia * d.so, 0))}</dd>
              </div>
              <div>
                <dt>Công lắp</dt>
                <dd>Báo khi gọi</dd>
              </div>
            </dl>
            <NutGoi dienThoai={dienThoai} zalo={zalo} />
            <p className="phu">Gọi hoặc nhắn để chốt đơn. Chưa thanh toán trên web.</p>
          </aside>
        </div>
        <div className="trong" hidden={!!dong.length}>
          <ShoppingCart />
          <h2>Giỏ hàng đang trống</h2>
          <p className="phu">Chọn món rồi quay lại đây để xem tổng tiền.</p>
          <a className="nut" data-kieu="chinh" href={tiepTuc}>
            Xem sản phẩm
            <ArrowRight />
          </a>
        </div>
        {!!goiY.length && (
          <section className="them">
            <h2>Hay lắp cùng</h2>
            <div className="luoi">
              {goiY.map((sp) => (
                <article className="sp" key={sp.href}>
                  <img src={sp.anh} alt="" width={480} height={480} loading="lazy" />
                  <h3>
                    <a href={sp.href}>{sp.ten}</a>
                  </h3>
                  <p className="gia">{sp.gia ? tien(sp.gia) : "Liên hệ"}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
      <style>{`

.t365-gio-hang {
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
  & [hidden] { display: none !important; }
  font-size: 16px;
  line-height: 24px;
  & h1 { margin: 0; font-size: 30px; font-weight: 600; line-height: 38px; letter-spacing: 0; text-wrap: balance; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & h3 { font-weight: 600; }
  & figure { margin: 0; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & img { display: block; max-width: 100%; }
  & .rong { width: 100%; max-width: 1296px; margin-inline: auto; padding-inline: 24px; }
  & .khoi { padding-block: 24px; }
  & .phu { color: var(--phu); font-size: 14px; line-height: 20px; }
  & .dau-khoi { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; margin-bottom: 16px; }
  & .dau-khoi h2 { display: flex; align-items: center; gap: 10px; }
  & .dau-khoi h2 svg { width: 22px; height: 22px; color: var(--dam); }
  & .dau-khoi > a { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--dam); font-size: 14px; font-weight: 600; }
  & .nuts { display: flex; flex-wrap: wrap; gap: 12px; }
  & .luoi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
  & .nut { min-height: 44px; font-size: 14px; }
  @container (max-width: 900px) { .rong { padding-inline: 16px; } .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 640px) {
    h1 { font-size: 24px; line-height: 32px; }
    h2 { font-size: 20px; line-height: 28px; }
    .rong { padding-inline: 12px; }
    .khoi { padding-block: 16px; }
    .luoi { gap: 12px; }
    .nuts .nut { flex: 1 1 auto; }
  }
  padding-block: 24px 40px;
  & h2 { font-size: 16px; line-height: 24px; }
  & h2 a { display: inline-flex; align-items: center; min-height: 44px; }
  & .bao { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 12px; padding: 8px 8px 8px 16px; border-radius: 12px; background: var(--mo); font-size: 14px; outline: none; }
  & .cot { display: grid; grid-template-columns: minmax(0, 1fr) 340px; align-items: start; gap: 32px; margin-top: 16px; }
  & .dong { border-top: 1px solid var(--vien); }
  & .dong li { display: grid; grid-template-columns: 96px minmax(0, 1fr) auto 130px 44px; align-items: center; gap: 16px; padding-block: 16px; border-bottom: 1px solid var(--vien); }
  & .dong img { border: 1px solid var(--vien); border-radius: 12px; }
  & .dong a:hover { color: var(--dam); }
  & .so { display: flex; align-items: center; border: 1px solid var(--vien-o); border-radius: 12px; }
  & .so button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; }
  & .so button:hover { background: var(--mo); }
  & .so button:disabled { opacity: .4; cursor: not-allowed; }
  & .so b { min-width: 28px; font-weight: 600; text-align: center; font-variant-numeric: tabular-nums; }
  & .gia { font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }
  & .xoa { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; color: var(--phu); }
  & .xoa:hover { background: var(--mo); color: var(--do); }
  & aside { display: grid; gap: 16px; padding: 20px; border-radius: 12px; background: var(--mo); }
  & aside .nut { flex: 1 1 100%; min-height: 48px; }
  & dl div { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; padding-block: 4px; }
  & .tong { font-size: 20px; font-weight: 600; line-height: 28px; font-variant-numeric: tabular-nums; }
  & .trong { display: grid; justify-items: center; gap: 8px; padding: 64px 16px; text-align: center; }
  & .trong > svg { width: 40px; height: 40px; color: var(--phu); }
  & .trong h2 { font-size: 20px; line-height: 28px; }
  & .trong .nut { margin-top: 12px; }
  & .them { margin-top: 32px; }
  & .them h2 { margin-bottom: 12px; font-size: 20px; line-height: 28px; }
  & .them .luoi { grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); }
  & .sp { position: relative; display: grid; grid-template-columns: 112px minmax(0, 1fr); align-content: center; gap: 4px 16px; padding: 12px; border: 1px solid var(--vien); border-radius: 12px; }
  & .sp:hover { border-color: var(--vien-o); }
  & .sp img { grid-row: span 2; width: 112px; height: 112px; object-fit: contain; }
  & .sp h3 { align-self: end; }
  & .sp a::after { content: ""; position: absolute; inset: 0; }
  & .sp .gia { grid-area: auto; justify-self: start; color: var(--dam); }
  @container (max-width: 900px) { .cot { grid-template-columns: minmax(0, 1fr); gap: 16px; } }
  @container (max-width: 640px) {
    .dong li { grid-template-columns: 72px minmax(0, 1fr) 44px; gap: 8px 12px; }
    .dong img { width: 72px; height: 72px; }
    .dong li > :nth-child(2) { grid-column: 2; }
    .xoa { grid-area: 1 / 3; }
    .so { grid-area: 2 / 1 / auto / 3; justify-self: start; }
    .gia { grid-area: 2 / 2 / auto / 4; justify-self: end; }
  }
}
@keyframes t365-quay { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) {
  .t365-gio-hang * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
