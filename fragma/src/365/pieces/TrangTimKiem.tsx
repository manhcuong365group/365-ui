import { useState } from "react"
import { MessageCircle, Phone, Search, SearchX } from "lucide-react"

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
export type SanPham = {
  ten: string
  href: string
  anh: string
  /** Số tiền. Bỏ trống thì hiện Liên hệ. */ gia?: number
  nhom?: string
}
const tien = (n?: number) => (n ? n.toLocaleString("vi-VN") + " đ" : "Liên hệ")
function The({ sp }: { sp: SanPham }) {
  return (
    <article className="sp">
      <img src={sp.anh} alt="" width={480} height={480} loading="lazy" />
      <h3>
        <a href={sp.href}>{sp.ten}</a>
      </h3>
      <p className="gia">{tien(sp.gia)}</p>
    </article>
  )
}
type Bai = { ten: string; href: string; anh: string; tomTat: string }
// Dữ liệu mẫu: tên, ảnh và giá trên auto365.vn ngày 22/12/2026.
const SAN_PHAM: SanPham[] = [
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
  },
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
  },
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
  },
]
const BAI: Bai[] = [
  {
    ten: "Đèn phá sương LED hay halogen, loại nào phù hợp khi đi mưa?",
    href: "/den-pha-suong",
    anh: "/anh365/den-pha-suong-led-hay-halogen.webp",
    tomTat: "So sánh hai loại đèn phá sương khi đi đường mưa.",
  },
  {
    ten: "Bi gầm ô tô đi mưa nhiều cần kiểm tra khả năng chống nước thế nào?",
    href: "/bi-gam-di-mua",
    anh: "/anh365/bi-gam-o-to-di-mua-nhieu-kiem-tra-chong-nuoc.webp",
    tomTat: "Những chỗ cần xem trước mùa mưa.",
  },
]
const thuong = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d")

/** Trang tìm kiếm: gõ không dấu vẫn ra, chia sản phẩm và bài viết. Không thấy thì mời gọi hoặc nhắn Zalo. */
export default function TrangTimKiem({
  cau: dau = "",
  goiY = ["đèn gầm", "bi led", "camera"],
  sanPham = SAN_PHAM,
  bai = BAI,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: { cau?: string; goiY?: string[]; sanPham?: SanPham[]; bai?: Bai[] } & Partial<LienHe> = {}) {
  const [cau, go] = useState(dau)
  const tu = thuong(cau).split(/\s+/).filter(Boolean)
  const khop = (x: { ten: string }) => tu.every((t) => thuong(x.ten).includes(t))
  const [sp, bv] = [sanPham.filter(khop), bai.filter(khop)]
  return (
    <div className="t365-tim-kiem">
      <div className="rong">
        <h1>Tìm kiếm</h1>
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <label>
            <Search />
            <input
              type="search"
              name="q"
              aria-label="Tên sản phẩm hoặc bài viết"
              placeholder="Tên sản phẩm, bài viết"
              autoComplete="off"
              value={cau}
              onChange={(e) => go(e.target.value)}
            />
          </label>
          <button type="submit" className="nut" data-kieu="chinh">
            Tìm
          </button>
        </form>
        <div className="goi-y" role="group" aria-label="Gợi ý từ khoá">
          {goiY.map((g) => (
            <button type="button" key={g} onClick={() => go(g)}>
              {g}
            </button>
          ))}
        </div>
        <p className="phu dem" role="status">
          {sp.length} sản phẩm, {bv.length} bài viết
        </p>
        <section hidden={!sp.length}>
          <div className="dau-khoi">
            <h2>Sản phẩm</h2>
          </div>
          <div className="luoi">
            {sp.map((s) => (
              <The key={s.href} sp={s} />
            ))}
          </div>
        </section>
        <section hidden={!bv.length}>
          <div className="dau-khoi">
            <h2>Bài viết</h2>
          </div>
          <ul className="bai">
            {bv.map((b) => (
              <li key={b.href}>
                <img src={b.anh} alt="" width={828} height={466} loading="lazy" />
                <div>
                  <h3>
                    <a href={b.href}>{b.ten}</a>
                  </h3>
                  <p className="phu">{b.tomTat}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="het" hidden={sp.length + bv.length > 0}>
          <SearchX />
          <h2>Chưa thấy kết quả</h2>
          <p className="phu">Thử từ ngắn hơn, hoặc hỏi cửa hàng về món bạn cần.</p>
          <NutGoi dienThoai={dienThoai} zalo={zalo} />
        </section>
      </div>
      <style>{`

.t365-tim-kiem {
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
  & .sp { position: relative; display: flex; flex-direction: column; min-width: 0; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & .sp:hover { border-color: var(--vien-o); }

  & .sp img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; background: #ffffff; }
  & .sp h3 { display: -webkit-box; min-height: 40px; margin: 12px 12px 0; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; font-size: 14px; font-weight: 500; line-height: 20px; overflow-wrap: anywhere; }
  & .sp a { outline: none; }
  & .sp a::after { content: ""; position: absolute; inset: 0; }
  & .sp:hover a { color: var(--dam); }
  & .sp:has(a:focus-visible) { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 2px; }
  & .sp .gia { margin: auto 12px 12px; padding-top: 4px; color: var(--shop-price, var(--dam)); font-weight: 600; font-variant-numeric: tabular-nums; }
  padding-block: 24px 40px;
  & form { display: flex; gap: 8px; max-width: 720px; margin-top: 16px; }
  & form label { display: flex; flex: 1; align-items: center; gap: 12px; min-width: 0; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 12px; }
  & form label:focus-within { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); }
  & form svg { width: 20px; height: 20px; color: var(--phu); }
  & input { width: 100%; min-width: 0; height: 50px; border: 0; background: none; font-size: 16px; outline: none; }
  & form .nut { min-height: 52px; padding-inline: 24px; }
  & .goi-y { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  & .goi-y button { min-height: 44px; padding: 0 16px; border-radius: 99px; background: var(--mo); font-size: 14px; }
  & .goi-y button:hover { color: var(--dam); }
  & .dem { margin-block: 16px 24px; }
  & section + section { margin-top: 32px; }
  & .bai { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  & .bai li { position: relative; display: grid; grid-template-columns: 200px minmax(0, 1fr); align-items: center; overflow: hidden; padding: 12px; border: 1px solid var(--vien); border-radius: 12px; }
  & .bai li[hidden] { display: none; }
  & .bai img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 8px; }
  & .bai div { display: grid; align-content: center; gap: 4px; padding-left: 16px; }
  & .bai a::after { content: ""; position: absolute; inset: 0; }
  & .bai li:hover a { color: var(--dam); }
  & .het { display: grid; justify-items: center; gap: 8px; padding: 48px 16px; border: 1px dashed var(--vien-o); border-radius: 12px; text-align: center; }
  & .het > svg { width: 40px; height: 40px; color: var(--phu); }
  & .het .nuts { margin-top: 12px; }
  @container (max-width: 900px) { .bai { grid-template-columns: minmax(0, 1fr); } }
  @container (max-width: 640px) {
    .bai li { grid-template-columns: 128px minmax(0, 1fr); }
    .bai h3 { font-size: 14px; line-height: 20px; }
    .bai .phu { display: none; }
    form .nut { padding-inline: 16px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-tim-kiem * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
