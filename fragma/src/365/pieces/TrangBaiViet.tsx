import {
  ArrowRight,
  ChevronRight,
  List,
  MessageCircle,
  Newspaper,
  Phone,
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
type Muc = { id: string; ten: string; doan: string[] }
type Bai = { ten: string; href: string; anh: string }
// Bài mẫu, ảnh trên auto365.vn. Thay bằng nội dung thật, ghi tên người viết thật.
const MUC: Muc[] = [
  {
    id: "kiem-tra",
    ten: "Kiểm tra gì trước mùa mưa",
    doan: [
      "Đoạn viết mẫu. Mở đầu bằng câu trả lời ngắn nhất cho câu hỏi ở tiêu đề, rồi mới giải thích.",
      "Nhìn mặt kính đèn: có hơi nước đọng bên trong thì ghi lại vị trí và hỏi kỹ thuật viên trước khi lắp thêm.",
    ],
  },
  {
    id: "chon-loai",
    ten: "Chọn loại nào",
    doan: [
      "Đoạn viết mẫu. Nêu hai lựa chọn, mỗi lựa chọn hợp với ai, kèm giá đọc từ trang sản phẩm.",
    ],
  },
  {
    id: "khi-nao-goi",
    ten: "Khi nào nên gọi cửa hàng",
    doan: [
      "Đoạn viết mẫu. Đèn chập chờn, đọng nước nhiều hoặc không rõ đời xe thì gọi hotline để được kiểm tra.",
    ],
  },
]
const SAN_PHAM: SanPham[] = [
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
  },
]
const KHAC: Bai[] = [
  {
    ten: "Đèn phá sương LED hay halogen, loại nào phù hợp khi đi mưa?",
    href: "/den-pha-suong",
    anh: "/anh365/den-pha-suong-led-hay-halogen.webp",
  },
  {
    ten: "Phim cách nhiệt 3M Hyundai Creta: bảng giá và cách chọn gói",
    href: "/phim-3m-creta",
    anh: "/anh365/phim-cach-nhiet-3m-hyundai-creta.webp",
  },
]

/** Trang bài viết: mục lục bên cạnh, sản phẩm nhắc trong bài, bài khác và nút gọi. */
export default function TrangBaiViet({
  tieuDe = "Bi gầm ô tô đi mưa nhiều cần kiểm tra khả năng chống nước thế nào?",
  moDau = "Bài mẫu. Hai câu mở đầu trả lời thẳng câu hỏi, để người đọc lướt qua vẫn có câu trả lời.",
  nguoiViet = "Người viết mẫu",
  ngay = "2026-12-22",
  anh = {
    src: "/anh365/bi-gam-o-to-di-mua-nhieu-kiem-tra-chong-nuoc.webp",
    alt: "Đèn gầm xe đọng nước mưa",
  },
  cap = [
    { ten: "Trang chủ", href: "/" },
    { ten: "Bài viết", href: "/bai-viet" },
    { ten: "Bi gầm đi mưa" },
  ],
  muc = MUC,
  sanPham = SAN_PHAM,
  khac = KHAC,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tieuDe?: string
  moDau?: string
  nguoiViet?: string
  ngay?: string
  anh?: { src: string; alt: string }
  cap?: Cap[]
  muc?: Muc[]
  sanPham?: SanPham[]
  khac?: Bai[]
} & Partial<LienHe> = {}) {
  return (
    <div className="t365-bai">
      <div className="rong">
        <Bac cap={cap} />
        <div className="cot">
          <article className="than">
            <h1>{tieuDe}</h1>
            <p className="phu">
              {nguoiViet}, <time dateTime={ngay}>{ngay.split("-").reverse().join("/")}</time>
            </p>
            <p className="mo-dau">{moDau}</p>
            <img src={anh.src} alt={anh.alt} width={1104} height={600} />
            {muc.map((m) => (
              <section key={m.id} id={m.id}>
                <h2>{m.ten}</h2>
                {m.doan.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </section>
            ))}
            <div className="hoi-them">
              <h2>Cần hỏi cho xe của bạn?</h2>
              <p>Cho biết dòng xe và đời xe, nhân viên trả lời đúng loại xe đó.</p>
              <NutGoi dienThoai={dienThoai} zalo={zalo} />
            </div>
          </article>
          <aside>
            <nav aria-label="Mục lục">
              <h2>
                <List />
                Trong bài
              </h2>
              <ol>
                {muc.map((m) => (
                  <li key={m.id}>
                    <a href={"#" + m.id}>{m.ten}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <section>
              <h2>
                <ShoppingBag />
                Nhắc trong bài
              </h2>
              <div className="luoi">
                {sanPham.map((s) => (
                  <The key={s.href} sp={s} />
                ))}
              </div>
            </section>
          </aside>
        </div>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <Newspaper />
              Đọc thêm
            </h2>
            <a href="/bai-viet">
              Xem tất cả
              <ArrowRight />
            </a>
          </div>
          <ul className="khac">
            {khac.map((b) => (
              <li key={b.href}>
                <img src={b.anh} alt="" width={828} height={466} loading="lazy" />
                <h3>
                  <a href={b.href}>{b.ten}</a>
                </h3>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <style>{`

.t365-bai {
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
  & .cot { display: grid; grid-template-columns: minmax(0, 1fr) 340px; align-items: start; gap: 48px; padding-top: 8px; }
  & .than { max-width: 780px; }
  & .than h1 + .phu { margin-top: 8px; }
  & .mo-dau { margin-block: 16px; font-size: 18px; line-height: 28px; text-wrap: pretty; }
  & .than > img { width: 100%; height: auto; border-radius: 12px; }
  & .than section { margin-top: 32px; scroll-margin-top: 80px; }
  & .than section p { margin-top: 12px; text-wrap: pretty; }
  & .hoi-them { margin-top: 32px; padding: 24px; border-radius: 12px; background: var(--mo); }
  & .hoi-them h2 { font-size: 20px; line-height: 28px; }
  & .hoi-them p { margin: 4px 0 16px; color: var(--phu); }
  & aside { position: sticky; top: 16px; display: grid; gap: 24px; }
  & aside h2 { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; font-size: 16px; line-height: 24px; }
  & aside h2 svg { color: var(--dam); }
  & aside nav ol { border-left: 2px solid var(--vien); }
  & aside nav a { display: flex; align-items: center; min-height: 44px; padding: 4px 16px; color: var(--phu); font-size: 14px; line-height: 20px; }
  & aside nav a:hover { color: var(--dam); }
  & aside .luoi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  & .khac { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  & .khac li { position: relative; display: grid; grid-template-columns: 220px minmax(0, 1fr); align-items: center; gap: 16px; }
  & .khac img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 12px; }
  & .khac a::after { content: ""; position: absolute; inset: 0; }
  & .khac li:hover a { color: var(--dam); }
  & .khoi { padding-block: 40px; }
  @container (max-width: 900px) {
    .cot { grid-template-columns: minmax(0, 1fr); gap: 24px; }
    aside { position: static; }
    .khac { grid-template-columns: minmax(0, 1fr); }
  }
  @container (max-width: 640px) {
    .mo-dau { font-size: 16px; line-height: 24px; }
    .hoi-them { padding: 16px; }
    .khac li { grid-template-columns: 120px minmax(0, 1fr); gap: 12px; }
    .khac h3 { font-size: 14px; line-height: 20px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-bai * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
