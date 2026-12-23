import {
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Images,
  ListChecks,
  MessageCircle,
  Phone,
  ReceiptText,
  ShoppingBag,
} from "lucide-react"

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
export type CauHoi = { hoi: string; dap: string }
function Hoi({ cau }: { cau: CauHoi[] }) {
  return (
    <div className="hoi">
      {cau.map((c, i) => (
        <details key={c.hoi} open={!i}>
          <summary>
            <h3>{c.hoi}</h3>
            <ChevronDown />
          </summary>
          <p>{c.dap}</p>
        </details>
      ))}
    </div>
  )
}
type Anh = { src: string; alt: string; nhan: string }
type Gia = { goi: string; gia: number[] }
// Dữ liệu mẫu: giá tham khảo trên auto365.vn ngày 22/12/2026. Ảnh trước và sau là hình vẽ ví dụ. Dịch vụ phim, PPF, đổi màu của auto365 dùng hotline 0365 365 365.
const GOM = [
  "Kiểm tra kính và gioăng trước khi dán",
  "Tháo, che nội thất, vệ sinh kính",
  "Dán theo đúng khuôn kính của xe",
  "Kiểm tra bọt và mép phim, giao phiếu bảo hành",
]
const GIA: Gia[] = [
  { goi: "3M Ceramic NR", gia: [5900000, 7900000, 9500000] },
  { goi: "Crystalline Hybrid", gia: [9000000, 10800000, 12500000] },
  { goi: "3M Crystalline CR BLK", gia: [12200000, 14800000, 17600000] },
]
const BUOC = [
  { ten: "Hỏi giá", chu: "Gọi hoặc nhắn Zalo, cho biết dòng xe." },
  { ten: "Chọn gói", chu: "Xem mẫu phim và giá theo cỡ xe." },
  { ten: "Dán tại xưởng", chu: "Bạn ngồi chờ hoặc gửi xe." },
  { ten: "Nhận xe", chu: "Cùng kiểm tra, nhận phiếu bảo hành." },
]
const ANH: Anh[] = [
  {
    src: "/anh365/bmw-330i-truoc.webp",
    alt: "BMW 330i trước khi dán phim",
    nhan: "Trước khi dán",
  },
  { src: "/anh365/bmw-330i-sau.webp", alt: "BMW 330i sau khi dán phim", nhan: "Sau khi dán" },
]
const SAN_PHAM: SanPham[] = [
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
  },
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
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
  },
]
const CAU: CauHoi[] = [
  {
    hoi: "Dán phim mất bao lâu?",
    dap: "Câu trả lời mẫu. Ghi thời gian thật theo cỡ xe và gói phim.",
  },
  {
    hoi: "Sau khi dán cần lưu ý gì?",
    dap: "Câu trả lời mẫu. Ghi số ngày chưa hạ kính và cách lau kính theo hướng dẫn của hãng phim.",
  },
]
const tienGon = (n: number) => n.toLocaleString("vi-VN") + " đ"

/** Trang một dịch vụ: gồm những gì, giá theo cỡ xe, bốn bước, trước và sau, sản phẩm đi kèm, hỏi đáp gần cuối. */
export default function TrangDichVu({
  tieuDe = "Dán phim cách nhiệt ô tô",
  gioiThieu = "Dán tại xưởng, chọn gói theo cỡ xe. Giá bên dưới là giá tham khảo, gọi để chốt cho đúng xe.",
  anh = { src: "/anh365/xuong-dan-phim.webp", alt: "Xe trong xưởng dán phim" },
  cap = [
    { ten: "Trang chủ", href: "/" },
    { ten: "Dịch vụ", href: "/dich-vu" },
    { ten: "Dán phim cách nhiệt" },
  ],
  gom = GOM,
  coXe = ["Minicar", "Sedan", "SUV / MPV"],
  gia = GIA,
  buoc = BUOC,
  truocSau = ANH,
  sanPham = SAN_PHAM,
  cau = CAU,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  gioiThieu?: string
  anh?: { src: string; alt: string }
  cap?: Cap[]
  gom?: string[]
  coXe?: string[]
  gia?: Gia[]
  buoc?: { ten: string; chu: string }[]
  truocSau?: Anh[]
  sanPham?: SanPham[]
  cau?: CauHoi[]
} & Partial<LienHe> = {}) {
  return (
    <div className="t365-dich-vu">
      <div className="rong">
        <Bac cap={cap} />
        <header>
          <div>
            <h1>{tieuDe}</h1>
            <p>{gioiThieu}</p>
            <NutGoi dienThoai={dienThoai} zalo={zalo} />
          </div>
          <img src={anh.src} alt={anh.alt} width={800} height={533} />
        </header>
        <div className="hai">
          <section>
            <div className="dau-khoi">
              <h2>
                <ListChecks />
                Gồm những gì
              </h2>
            </div>
            <ul className="gom">
              {gom.map((g) => (
                <li key={g}>
                  <Check />
                  {g}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <div className="dau-khoi">
              <h2>
                <ReceiptText />
                Giá theo cỡ xe
              </h2>
            </div>
            <div className="bang" tabIndex={0} role="region" aria-label="Bảng giá theo cỡ xe">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Gói</th>
                    {coXe.map((c) => (
                      <th scope="col" key={c}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gia.map((g) => (
                    <tr key={g.goi}>
                      <th scope="row">{g.goi}</th>
                      {g.gia.map((n, i) => (
                        <td key={coXe[i]}>{tienGon(n)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <CalendarCheck />
              Bốn bước
            </h2>
          </div>
          <ol className="luoi buoc">
            {buoc.map((b, i) => (
              <li key={b.ten}>
                <b aria-hidden="true">{i + 1}</b>
                <h3>{b.ten}</h3>
                <p className="phu">{b.chu}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <Images />
              Trước và sau
            </h2>
          </div>
          <div className="cap-anh">
            {truocSau.map((a) => (
              <figure key={a.nhan}>
                <img src={a.src} alt={a.alt} width={640} height={360} loading="lazy" />
                <figcaption>{a.nhan}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <ShoppingBag />
              Hay lắp cùng lúc
            </h2>
          </div>
          <div className="luoi">
            {sanPham.map((s) => (
              <The key={s.href} sp={s} />
            ))}
          </div>
        </section>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <CircleHelp />
              Câu hỏi thường gặp
            </h2>
          </div>
          <Hoi cau={cau} />
        </section>
      </div>
      <style>{`

.t365-dich-vu {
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
  & .hoi { border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & .hoi details + details { border-top: 1px solid var(--vien); }
  & .hoi summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 52px; padding: 12px 16px; font-weight: 600; cursor: pointer; list-style: none; }
  & .hoi summary::-webkit-details-marker { display: none; }
  & .hoi summary svg { color: var(--phu); transition: rotate .2s; }
  & .hoi [open] summary svg { rotate: 180deg; }
  & .hoi p { max-width: 75ch; padding: 0 16px 16px; color: var(--phu); }
  padding-bottom: 24px;
  & header { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); overflow: hidden; border-radius: 12px; background: var(--mo); }
  & header > div { align-self: center; padding: 40px; }
  & header p { margin: 12px 0 24px; color: var(--phu); text-wrap: pretty; }
  & header img { width: 100%; height: 100%; max-height: 400px; object-fit: cover; }
  & .hai { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 40px; padding-block: 40px 24px; }
  & .gom li { display: flex; gap: 12px; padding-block: 10px; }
  & .gom li + li { border-top: 1px solid var(--vien); }
  & .gom svg { width: 20px; height: 20px; margin-top: 2px; color: var(--dam); }
  & .bang { overflow-x: auto; border: 1px solid var(--vien); border-radius: 12px; }
  & table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 20px; }
  & th, & td { padding: 14px 16px; text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
  & th:first-child { text-align: left; white-space: normal; }
  & th { font-weight: 600; }
  & thead { background: var(--mo); }
  & tbody tr + tr > * { border-top: 1px solid var(--vien); }
  & .buoc li { padding: 16px; border: 1px solid var(--vien); border-radius: 12px; }
  & .buoc b { display: grid; place-items: center; width: 32px; height: 32px; margin-bottom: 12px; border-radius: 50%; background: var(--nhat); color: var(--dam); }
  & .cap-anh { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  & figure { position: relative; overflow: hidden; border-radius: 12px; }
  & figure img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
  & figcaption { position: absolute; bottom: 12px; left: 12px; padding: 4px 12px; border-radius: 99px; background: #0f1b28cc; color: #ffffff; font-size: 14px; font-weight: 600; line-height: 20px; }
  @container (max-width: 900px) {
    header, .hai { grid-template-columns: minmax(0, 1fr); }
    header > div { padding: 24px; }
    header img { order: -1; aspect-ratio: 16 / 9; }
    .hai { gap: 24px; padding-block: 24px 16px; }
  }
  @container (max-width: 640px) {
    header > div { padding: 16px; }
    .cap-anh { gap: 8px; }
    figcaption { bottom: 8px; left: 8px; padding: 2px 8px; font-size: 12px; }
    .buoc { grid-template-columns: minmax(0, 1fr); }
    .buoc li { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 0 12px; }
    .buoc b { grid-row: span 2; margin: 0; }
    /* Tên gói nằm một hàng riêng, giá các cỡ xe chia đều bên dưới. */
    :is(thead, tbody, table) { display: block; }
    tr { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); padding: 4px; }
    th, td { padding: 8px; text-align: left; }
    tbody th { grid-column: 1 / -1; padding-bottom: 0; font-size: 16px; }
    thead th:first-child { display: none; }
    tbody tr + tr > * { border: 0; }
    tbody tr + tr { border-top: 1px solid var(--vien); }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-dich-vu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
