import { useState } from "react"
import {
  ArrowRight,
  CalendarCheck,
  Car,
  CircleHelp,
  LayoutGrid,
  MessageCircle,
  Newspaper,
  Phone,
  ShoppingBag,
  ChevronDown,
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
type O = { ten: string; href: string; anh: string }
// Dữ liệu mẫu: ảnh, tên và giá sản phẩm trên auto365.vn ngày 22/12/2026. Thay bằng dữ liệu của web.
const DANH_MUC: O[] = [
  { ten: "Phim cách nhiệt", href: "/phim-cach-nhiet", anh: "/anh365/xuong-dan-phim.webp" },
  { ten: "Bi LED", href: "/bi-led", anh: "/anh365/bi-led-v30-ultra.webp" },
  { ten: "Đèn gầm", href: "/den-gam", anh: "/anh365/den-gam-f30-ultra.webp" },
  { ten: "Camera hành trình", href: "/camera-hanh-trinh", anh: "/anh365/camera-70mai-a810s.webp" },
]
const SAN_PHAM: SanPham[] = [
  {
    ten: "Bi LED X-Light V30 Ultra 2026",
    href: "/bi-led-x-light-v30-ultra",
    anh: "/anh365/bi-led-v30-ultra.webp",
    gia: 11000000,
    nhom: "Độ đèn",
  },
  {
    ten: "Bi LED Titan Black 2026",
    href: "/bi-led-titan-black-2026",
    anh: "/anh365/bi-led-titan-black.webp",
    gia: 6500000,
    nhom: "Độ đèn",
  },
  {
    ten: "Đèn gầm dạng rời X-Light F30 Ultra",
    href: "/x-light-f30-ultra",
    anh: "/anh365/den-gam-f30-ultra.webp",
    gia: 4800000,
    nhom: "Độ đèn",
  },
  {
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
    nhom: "Lắp camera",
  },
]
const BUOC = [
  { ten: "Gọi hoặc nhắn Zalo", chu: "Cho biết dòng xe, đời xe và việc cần làm." },
  { ten: "Nhận báo giá", chu: "Giá theo đúng xe, ghi rõ từng món." },
  { ten: "Lắp tại chi nhánh", chu: "Kỹ thuật viên làm, bạn xem trực tiếp." },
  { ten: "Kiểm tra và nhận xe", chu: "Chạy thử, nhận phiếu bảo hành." },
]
const BAI: O[] = [
  {
    ten: "Bi gầm ô tô đi mưa nhiều cần kiểm tra khả năng chống nước thế nào?",
    href: "/bi-gam-di-mua",
    anh: "/anh365/bi-gam-o-to-di-mua-nhieu-kiem-tra-chong-nuoc.webp",
  },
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
const CAU: CauHoi[] = [
  {
    hoi: "Làm sao để được tư vấn đúng đời xe?",
    dap: "Gọi hotline hoặc nhắn Zalo, cho biết hãng, dòng xe và năm sản xuất. Nhân viên báo cấu hình và chi phí cho đúng xe đó.",
  },
  {
    hoi: "Lắp đặt ở đâu?",
    dap: "Lắp tại chi nhánh gần bạn. Xem địa chỉ và giờ mở cửa ở trang Chi nhánh.",
  },
  {
    hoi: "Xem giá ở đâu?",
    dap: "Mỗi trang sản phẩm ghi giá niêm yết. Món chưa có giá thì hiện Liên hệ.",
  },
]
const DU = { danhMuc: DANH_MUC, sanPham: SAN_PHAM, buoc: BUOC, bai: BAI, cau: CAU }

/** Trang chủ web bán hàng: banner, danh mục có ảnh, sản phẩm theo việc cần làm, bốn bước, bài viết, hỏi đáp, liên hệ. */
export default function TrangChu({
  tenWeb = "Cửa hàng mẫu",
  tieuDe = "Phim cách nhiệt, đèn và camera cho xe của bạn",
  gioiThieu = "Xem giá theo từng món, gọi hoặc nhắn Zalo để chọn đúng loại cho đời xe.",
  anh = "/anh365/xuong-dan-phim.webp",
  danhMuc = DU.danhMuc,
  sanPham = DU.sanPham,
  buoc = DU.buoc,
  bai = DU.bai,
  cau = DU.cau,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  tenWeb?: string
  tieuDe?: string
  gioiThieu?: string
  anh?: string
  danhMuc?: O[]
  sanPham?: SanPham[]
  buoc?: { ten: string; chu: string }[]
  bai?: O[]
  cau?: CauHoi[]
} & Partial<LienHe> = {}) {
  const nhom = ["Tất cả", ...new Set(sanPham.map((s) => s.nhom!))]
  const [dang, chon] = useState(0)
  return (
    <div className="t365-trang-chu">
      <header className="thanh">
        <div className="rong">
          <a className="ten" href="/">
            <Car />
            {tenWeb}
          </a>
          <nav aria-label="Danh mục chính">
            {danhMuc.map((d) => (
              <a key={d.href} href={d.href}>
                {d.ten}
              </a>
            ))}
          </nav>
          <a className="goi" href={"tel:" + dienThoai}>
            <Phone />
            {soDep(dienThoai)}
          </a>
        </div>
      </header>
      <section className="banner">
        <div className="rong">
          <div>
            <h1>{tieuDe}</h1>
            <p>{gioiThieu}</p>
            <NutGoi dienThoai={dienThoai} zalo={zalo} />
          </div>
          <img src={anh} alt="Xe trong xưởng" width={800} height={533} />
        </div>
      </section>
      <section className="khoi">
        <div className="rong">
          <div className="dau-khoi">
            <h2>
              <LayoutGrid />
              Danh mục
            </h2>
          </div>
          <ul className="luoi muc">
            {danhMuc.map((d) => (
              <li key={d.href}>
                <img src={d.anh} alt="" width={480} height={360} loading="lazy" />
                <a href={d.href}>
                  {d.ten}
                  <ArrowRight />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="khoi">
        <div className="rong">
          <div className="dau-khoi">
            <h2>
              <ShoppingBag />
              Sản phẩm theo việc cần làm
            </h2>
            <div className="chon" role="group" aria-label="Việc cần làm">
              {nhom.map((n, i) => (
                <button type="button" key={n} aria-pressed={i === dang} onClick={() => chon(i)}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="luoi">
            {sanPham
              .filter((s) => !dang || s.nhom === nhom[dang])
              .map((s) => (
                <The key={s.href} sp={s} />
              ))}
          </div>
        </div>
      </section>
      <section className="khoi nen-mo">
        <div className="rong">
          <div className="dau-khoi">
            <h2>
              <CalendarCheck />
              Từ lúc gọi đến lúc nhận xe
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
        </div>
      </section>
      <section className="khoi">
        <div className="rong">
          <div className="dau-khoi">
            <h2>
              <Newspaper />
              Bài viết
            </h2>
            <a href="/bai-viet">
              Xem tất cả
              <ArrowRight />
            </a>
          </div>
          <ul className="bai">
            {bai.map((b) => (
              <li key={b.href}>
                <img src={b.anh} alt="" width={828} height={466} loading="lazy" />
                <h3>
                  <a href={b.href}>{b.ten}</a>
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="khoi">
        <div className="rong hai">
          <div>
            <div className="dau-khoi">
              <h2>
                <CircleHelp />
                Câu hỏi thường gặp
              </h2>
            </div>
            <p className="phu">Chưa thấy câu của bạn? Gọi hoặc nhắn cửa hàng.</p>
            <NutGoi dienThoai={dienThoai} zalo={zalo} />
          </div>
          <Hoi cau={cau} />
        </div>
      </section>
      <footer>
        <div className="rong">
          <b>{tenWeb}</b>
          <p>Địa chỉ mẫu: số 1 đường Ví Dụ. Mở cửa 8:00 đến 17:30.</p>
          <a href={"tel:" + dienThoai}>{soDep(dienThoai)}</a>
        </div>
      </footer>
      <style>{`

.t365-trang-chu {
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
  & .hoi { border: 1px solid var(--vien); border-radius: 12px; background: var(--the); }
  & .hoi details + details { border-top: 1px solid var(--vien); }
  & .hoi summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 52px; padding: 12px 16px; font-weight: 600; cursor: pointer; list-style: none; }
  & .hoi summary::-webkit-details-marker { display: none; }
  & .hoi summary svg { color: var(--phu); transition: rotate .2s; }
  & .hoi [open] summary svg { rotate: 180deg; }
  & .hoi p { max-width: 75ch; padding: 0 16px 16px; color: var(--phu); }
  & .thanh { border-bottom: 1px solid var(--vien); }
  & .thanh .rong { display: flex; align-items: center; gap: 24px; min-height: 64px; }
  & .ten { display: flex; align-items: center; gap: 8px; min-height: 44px; font-size: 18px; font-weight: 600; white-space: nowrap; }
  & .ten svg { width: 24px; height: 24px; color: var(--dam); }
  & nav { display: flex; flex: 1; gap: 4px; min-width: 0; font-size: 14px; }
  & nav a { display: flex; align-items: center; min-height: 44px; padding: 0 12px; border-radius: 8px; font-weight: 500; white-space: nowrap; }
  & nav a:hover { background: var(--mo); }
  & .goi { display: flex; align-items: center; gap: 8px; min-height: 44px; color: var(--dam); font-weight: 600; white-space: nowrap; }
  & .banner { background: var(--mo); }
  & .banner .rong { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; gap: 40px; padding-block: 32px; }
  & .banner p { max-width: 48ch; margin: 12px 0 24px; color: var(--phu); }
  & .banner img { width: 100%; height: 100%; max-height: 420px; object-fit: cover; border-radius: 12px; }
  & .muc li { position: relative; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; }
  & .muc img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; }
  & .muc a { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0 16px; font-weight: 600; }
  & .muc a::after, & .bai a::after { content: ""; position: absolute; inset: 0; }
  & .muc li:hover a, & .bai li:hover a { color: var(--dam); }
  & .chon { display: flex; flex-wrap: wrap; gap: 8px; }
  & .chon button { min-height: 44px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 99px; font-size: 14px; font-weight: 500; }
  & .chon [aria-pressed="true"] { border-color: transparent; background: var(--nut); color: var(--tren); }
  & .nen-mo { background: var(--mo); }
  & .buoc li { padding: 16px; border-radius: 12px; background: var(--the); }
  & .buoc b { display: grid; place-items: center; width: 32px; height: 32px; margin-bottom: 12px; border-radius: 50%; background: var(--nhat); color: var(--dam); }
  & .bai { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  & .bai li { position: relative; }
  & .bai img { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 12px; }
  & .bai h3 { margin-top: 12px; text-wrap: pretty; }
  & .hai { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: start; gap: 32px; }
  & .hai .nuts { margin-top: 16px; }
  & footer { margin-top: 24px; border-top: 1px solid var(--vien); background: var(--mo); }
  & footer .rong { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 24px; padding-block: 16px; font-size: 14px; }
  & footer p { flex: 1 1 260px; }
  & footer a { display: flex; align-items: center; min-height: 44px; color: var(--dam); font-weight: 600; }
  @container (max-width: 900px) {
    .thanh .rong { flex-wrap: wrap; justify-content: space-between; gap: 0 16px; padding-block: 8px 0; }
    nav { flex: 1 0 100%; order: 1; margin-inline: -12px; overflow-x: auto; scrollbar-width: none; }
    .banner .rong { grid-template-columns: minmax(0, 1fr); gap: 20px; padding-block: 24px; }
    .banner img { aspect-ratio: 16 / 9; }
    .hai { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  }
  @container (max-width: 640px) {
    .buoc { grid-template-columns: minmax(0, 1fr); }
    .buoc li { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 0 12px; }
    .buoc b { grid-row: span 2; margin: 0; }
    .muc a { padding: 0 12px; font-size: 14px; }
    .bai { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .bai li { display: grid; grid-template-columns: 120px minmax(0, 1fr); align-items: center; gap: 12px; }
    .bai h3 { margin: 0; font-size: 14px; line-height: 20px; }
    footer .rong { padding-bottom: 24px; }
  }
  --dem: #14181d;
  & .thanh { border: 0; background: var(--dem); color: #fff; }
  & .thanh .rong { min-height: 72px; }
  & .thanh .ten svg { padding: 5px; width: 36px; height: 36px; border-radius: 10px; background: var(--nut); color: var(--tren); }
  & nav a:hover { background: #ffffff24; }
  & .thanh :focus-visible { outline-color: #fff; }
  & .thanh .goi { padding: 0 16px; border-radius: 12px; background: var(--nut); color: var(--tren); }
  & .thanh .goi:hover { background: color-mix(in srgb, var(--chinh) 74%, black); }
  & .banner { position: relative; overflow: hidden; background: linear-gradient(105deg, #2a323b, var(--dem) 55%); color: #fff; }
  & .banner .rong { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); min-height: 500px; padding-block: 56px; }
  & .banner .rong > div { position: relative; z-index: 1; }
  & .banner img { position: absolute; top: 0; right: 0; width: 54%; height: 100%; max-height: none; border-radius: 0; clip-path: polygon(130px 0, 100% 0, 100% 100%, 0 100%); }
  & .banner::after { content: ""; position: absolute; top: 0; right: 0; width: 54%; height: 100%; background: var(--chinh); clip-path: polygon(112px 0, 130px 0, 0 100%, -18px 100%); }
  & h1 { font-size: 46px; line-height: 56px; }
  & .banner p { max-width: 42ch; margin: 16px 0 28px; color: #d5dbe1; font-size: 18px; line-height: 28px; }
  & .banner .nut { min-height: 52px; padding: 0 22px; }
  & .banner .nut:not([data-kieu]) { border-color: #ffffff8c; background: var(--dem); color: #fff; }
  & .banner .nut:not([data-kieu]):hover { background: #333c46; }
  & .banner .nut:focus-visible { outline-color: #fff; }
  & .khoi { padding-block: 40px; }
  & .khoi h2 { font-size: 28px; line-height: 36px; }
  & .muc li { border: 0; background: var(--dem); box-shadow: 0 16px 28px -14px #10182859; }
  & .muc img { transition: transform .3s; }
  & .muc li:hover img { transform: scale(1.05); }
  & .muc a, & .muc li:hover a { position: relative; min-height: 60px; border-top: 4px solid var(--chinh); background: var(--dem); color: #fff; font-size: 18px; }
  & .muc a::after { top: -300px; }
  & .sp { border: 0; box-shadow: 0 1px 2px #10182826, 0 14px 28px -14px #1018284d; }
  & .sp h3 { min-height: 48px; margin: 16px 16px 0; font-size: 16px; font-weight: 600; line-height: 24px; }
  & .sp .gia { margin: auto 16px 16px; font-size: 22px; line-height: 30px; }
  & .nen-mo { background: linear-gradient(105deg, #2a323b, var(--dem) 60%); color: #fff; }
  & .nen-mo .dau-khoi h2 svg { color: #fff; }
  & .buoc li { padding: 24px; background: #ffffff14; border-top: 4px solid var(--chinh); }
  & .buoc b { width: 48px; height: 48px; margin-bottom: 16px; background: var(--nut); color: var(--tren); font-size: 22px; }
  & .buoc h3 { font-size: 18px; }
  & .buoc .phu { margin-top: 4px; color: #d5dbe1; }
  & .bai h3 { font-size: 18px; line-height: 26px; }
  & footer { border: 0; background: var(--dem); color: #fff; }
  & footer a { color: #fff; text-decoration: underline; text-underline-offset: 4px; }
  @container (max-width: 900px) {
    .thanh .rong { min-height: 0; }
    .banner .rong { grid-template-columns: minmax(0, 1fr); min-height: 0; padding-block: 28px 0; }
    .banner img { position: static; width: 100cqw; max-width: none; height: auto; margin-left: calc(50% - 50cqw); aspect-ratio: 16 / 10; clip-path: polygon(0 44px, 100% 0, 100% 100%, 0 100%); }
    .banner::after { display: none; }
    h1 { font-size: 34px; line-height: 42px; }
  }
  @container (max-width: 640px) {
    .thanh .goi { padding: 0 12px; }
    h1 { font-size: 30px; line-height: 38px; }
    .banner p { margin: 12px 0 20px; font-size: 16px; line-height: 24px; }
    .khoi { padding-block: 28px; }
    .khoi h2 { font-size: 22px; line-height: 30px; }
    .muc a, .muc li:hover a { min-height: 52px; padding: 0 12px; font-size: 15px; }
    .sp h3 { min-height: 40px; margin: 12px 10px 0; font-size: 14px; line-height: 20px; }
    .sp .gia { margin: auto 10px 12px; font-size: 18px; line-height: 26px; }
    .buoc li { grid-template-columns: 48px minmax(0, 1fr); padding: 16px; }
    .bai h3 { font-size: 15px; line-height: 21px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-trang-chu * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
