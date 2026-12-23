import { useState } from "react"
import { ChevronRight, SlidersHorizontal, X } from "lucide-react"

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
type Cap = { ten: string; href?: string }
function Bac({ cap }: { cap: Cap[] }) {
  return (
    <nav className="bac" aria-label="Đường dẫn trang">
      <ol>
        {cap.map((c, i) => (
          <li key={c.ten}>
            {i > 0 && <ChevronRight />}
            {c.href ? <a href={c.href}>{c.ten}</a> : <span aria-current="page">{c.ten}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
type Hang = SanPham & { hang: string }
// Dữ liệu mẫu: bốn sản phẩm đầu lấy tên, ảnh, giá trên auto365.vn ngày 22/12/2026. Bốn dòng ghi "mẫu" là ví dụ.
const SAN_PHAM: Hang[] = [
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
    hang: "X-Light",
  },
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
    hang: "X-Light",
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
    hang: "Titan",
  },
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
    hang: "70mai",
  },
  {
    ten: "Sản phẩm mẫu 5, bi LED",
    href: "/mau-5",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 5200000,
    hang: "Titan",
  },
  {
    ten: "Sản phẩm mẫu 6, đèn gầm",
    href: "/mau-6",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 3600000,
    hang: "X-Light",
  },
  {
    ten: "Sản phẩm mẫu 7, camera",
    href: "/mau-7",
    anh: "/anh365/camera-70mai-a810s.webp",
    hang: "70mai",
  },
  {
    ten: "Sản phẩm mẫu 8, bi LED",
    href: "/mau-8",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 9800000,
    hang: "X-Light",
  },
]
const GIA = [
  { ten: "Mọi giá", tu: 0, den: 0 },
  { ten: "Dưới 5 triệu", tu: 1, den: 5000000 },
  { ten: "5 đến 10 triệu", tu: 5000000, den: 10000000 },
  { ten: "Trên 10 triệu", tu: 10000000, den: 1e12 },
]

/** Trang danh mục: lọc theo hãng và khoảng giá, sắp xếp. Điện thoại gom bộ lọc vào một nút. */
export default function TrangDanhMuc({
  tieuDe = "Đèn và camera ô tô",
  gioiThieu = "Giá niêm yết theo từng món. Gọi hoặc nhắn Zalo để hỏi món hợp đời xe.",
  cap = [{ ten: "Trang chủ", href: "/" }, { ten: "Đèn và camera ô tô" }],
  sanPham = SAN_PHAM,
}: { tieuDe?: string; gioiThieu?: string; cap?: Cap[]; sanPham?: Hang[] } = {}) {
  const [hang, chonHang] = useState<string[]>([])
  const [gia, chonGia] = useState(0)
  const [xep, doiXep] = useState("")
  const [mo, dat] = useState(false)
  const cacHang = [...new Set(sanPham.map((s) => s.hang))]
  const hien = sanPham
    .filter(
      (s) =>
        (!hang.length || hang.includes(s.hang)) &&
        (!gia || (!!s.gia && s.gia >= GIA[gia].tu && s.gia < GIA[gia].den)),
    )
    .sort((a, b) => (xep ? ((a.gia ?? 1e12) - (b.gia ?? 1e12)) * (xep === "tang" ? 1 : -1) : 0))
  const boLoc = () => (chonHang([]), chonGia(0))
  return (
    <div className="t365-danh-muc">
      <div className="rong">
        <Bac cap={cap} />
        <h1>{tieuDe}</h1>
        <p className="phu">{gioiThieu}</p>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="cong-cu">
            <button type="button" className="nut mo" aria-expanded={mo} onClick={() => dat(!mo)}>
              <SlidersHorizontal />
              Bộ lọc
            </button>
            <p role="status">{hien.length} sản phẩm</p>
            <label>
              <span>Sắp xếp</span>
              <select name="xep" value={xep} onChange={(e) => doiXep(e.target.value)}>
                <option value="">Mặc định</option>
                <option value="tang">Giá thấp trước</option>
                <option value="giam">Giá cao trước</option>
              </select>
            </label>
          </div>
          <div className="cot">
            <aside aria-label="Bộ lọc" data-mo={mo}>
              <fieldset>
                <legend>Hãng</legend>
                {cacHang.map((h) => (
                  <label key={h}>
                    <input
                      type="checkbox"
                      name="hang[]"
                      value={h}
                      checked={hang.includes(h)}
                      onChange={() =>
                        chonHang(hang.includes(h) ? hang.filter((x) => x !== h) : [...hang, h])
                      }
                    />
                    {h}
                    <small>{sanPham.filter((s) => s.hang === h).length}</small>
                  </label>
                ))}
              </fieldset>
              <fieldset>
                <legend>Khoảng giá</legend>
                {GIA.map((g, i) => (
                  <label key={g.ten}>
                    <input
                      type="radio"
                      name="gia"
                      value={i}
                      checked={gia === i}
                      onChange={() => chonGia(i)}
                    />
                    {g.ten}
                  </label>
                ))}
              </fieldset>
              <button type="button" className="nut bo" onClick={boLoc}>
                <X />
                Bỏ lọc
              </button>
            </aside>
            <div>
              <div className="luoi" hidden={!hien.length}>
                {hien.map((s) => (
                  <The key={s.href} sp={s} />
                ))}
              </div>
              <div className="het" hidden={hien.length > 0}>
                <h2>Không có món nào khớp</h2>
                <p className="phu">Bỏ bớt một điều kiện lọc, hoặc gọi cửa hàng để hỏi món khác.</p>
                <button type="button" className="nut bo" onClick={boLoc}>
                  Bỏ lọc
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
      <style>{`

.t365-danh-muc {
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
  & .bac { padding-top: 8px; font-size: 14px; line-height: 20px; }
  & .bac ol { display: flex; align-items: center; gap: 8px; color: var(--phu); }
  & .bac li { display: flex; flex: none; align-items: center; gap: 8px; white-space: nowrap; }
  & .bac li:last-child { flex: 0 1 auto; min-width: 0; }
  & .bac span { overflow: hidden; text-overflow: ellipsis; }
  & .bac a { display: inline-flex; align-items: center; min-height: 44px; }
  & .bac a:hover { color: var(--dam); text-decoration: underline; text-underline-offset: 4px; }
  & .bac [aria-current] { color: var(--chu); }
  padding-bottom: 32px;
  & h1 + .phu { margin-top: 4px; }
  & .cong-cu { display: flex; align-items: center; gap: 12px 16px; margin: 16px 0; padding-block: 8px; border-block: 1px solid var(--vien); font-size: 14px; }
  & .cong-cu p { flex: 1; }
  & .cong-cu label { display: flex; align-items: center; gap: 8px; color: var(--phu); }
  & select { min-height: 44px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); color: var(--chu); font-weight: 500; }
  & .mo { display: none; }
  & .cot { display: grid; grid-template-columns: 240px minmax(0, 1fr); align-items: start; gap: 24px; }
  & aside { display: grid; gap: 24px; }
  & fieldset { min-width: 0; }
  & legend { margin-bottom: 4px; padding: 0; font-weight: 600; }
  & aside label { display: flex; align-items: center; gap: 12px; min-height: 44px; font-size: 14px; cursor: pointer; }
  & aside label:hover { color: var(--dam); }
  & aside input { width: 20px; height: 20px; accent-color: var(--nut); }
  & small { margin-left: auto; color: var(--phu); font-size: 14px; }
  & .luoi { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  & .het { display: grid; justify-items: center; gap: 8px; padding: 48px 16px; border: 1px dashed var(--vien-o); border-radius: 12px; text-align: center; }
  & .het .nut { margin-top: 8px; }
  @container (max-width: 900px) {
    .mo { display: inline-flex; }
    .cong-cu p { text-align: center; }
    .cong-cu label span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .cot { grid-template-columns: minmax(0, 1fr); gap: 16px; }
    aside { display: none; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 16px; border-radius: 12px; background: var(--mo); }
    aside[data-mo="true"] { display: grid; }
    aside .nut { grid-column: 1 / -1; }
    .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-danh-muc * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
