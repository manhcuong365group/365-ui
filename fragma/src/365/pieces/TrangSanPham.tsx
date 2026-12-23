import { useState } from "react"
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  FileText,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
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
type Anh = { src: string; alt: string }
type Loai = { ten: string; gia?: number }
// Dữ liệu mẫu: tên, ảnh và giá trên auto365.vn ngày 22/12/2026. Phân loại, thông số và mô tả là ví dụ.
const ANH: Anh[] = [
  { src: "/anh365/bi-led-v30-ultra.webp", alt: "Hộp và hai bi LED X-Light V30 Ultra" },
  { src: "/anh365/xuong-dan-phim.webp", alt: "Xe trong xưởng lắp đặt" },
  { src: "/anh365/den-pha-suong-led-hay-halogen.webp", alt: "Ánh đèn khi đi đường mưa" },
]
const LOAI: Loai[] = [
  { ten: "Một cặp", gia: 11000000 },
  { ten: "Hai cặp (mẫu)", gia: 21000000 },
  { ten: "Theo xe" },
]
const THONG_SO = [
  { ten: "Hãng", chu: "X-Light" },
  { ten: "Vị trí lắp", chu: "Cụm đèn pha (ví dụ)" },
  { ten: "Một bộ gồm", chu: "2 bi, 2 bộ nguồn (ví dụ)" },
  { ten: "Bảo hành", chu: "Ghi thời hạn thật của hãng" },
]
const LIEN_QUAN: SanPham[] = [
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
    ten: "Camera hành trình 70mai 4K A810S",
    href: "/camera-hanh-trinh-70mai-4k-a810s",
    anh: "/anh365/camera-70mai-a810s.webp",
    gia: 4290000,
  },
  { ten: "Sản phẩm mẫu 4", href: "/mau-4", anh: "/anh365/bi-led-titan-black.webp" },
]
const CAU: CauHoi[] = [
  {
    hoi: "Xe của tôi có lắp được không?",
    dap: "Gọi hoặc nhắn Zalo kèm hãng, dòng xe và năm sản xuất. Nhân viên kiểm tra rồi mới báo giá.",
  },
  { hoi: "Lắp mất bao lâu?", dap: "Tuỳ xe và cụm đèn. Nhân viên báo thời gian khi biết đời xe." },
]
const CAM_KET = [
  { ten: "Hàng chính hãng, có phiếu" },
  { ten: "Bảo hành theo hãng" },
  { ten: "Lắp tại chi nhánh" },
]
const HINH = [BadgeCheck, ShieldCheck, MapPin]

/** Trang chi tiết sản phẩm. Chỉ có gọi hotline và nhắn Zalo, không có form. Điện thoại có thanh gọi dính đáy. */
export default function TrangSanPham({
  ten = "Bi LED X-Light V30 Ultra 2026",
  ma = "SP01",
  tomTat = "Bi LED thay cho đèn pha nguyên bản. Nhân viên kiểm tra cụm đèn của xe trước khi báo giá.",
  cap = [
    { ten: "Trang chủ", href: "/" },
    { ten: "Bi LED", href: "/bi-led" },
    { ten: "Bi LED X-Light V30 Ultra 2026" },
  ],
  anh = ANH,
  loai = LOAI,
  thongSo = THONG_SO,
  moTa = [
    "Đoạn mô tả mẫu. Viết sản phẩm này giải quyết việc gì, hợp với xe nào và khác bản cũ ở đâu.",
    "Đoạn mẫu thứ hai. Ghi điều cần biết trước khi lắp, ví dụ phải tháo cụm đèn hay không.",
  ],
  lienQuan = LIEN_QUAN,
  cau = CAU,
  dienThoai = "0365365911",
  zalo = "https://zalo.me/0365365911",
}: {
  ten?: string
  ma?: string
  tomTat?: string
  cap?: Cap[]
  anh?: Anh[]
  loai?: Loai[]
  thongSo?: { ten: string; chu: string }[]
  moTa?: string[]
  lienQuan?: SanPham[]
  cau?: CauHoi[]
} & Partial<LienHe> = {}) {
  const [so, xem] = useState(0)
  const [dang, chon] = useState(0)
  return (
    <div className="t365-chi-tiet">
      <div className="rong">
        <Bac cap={cap} />
        <div className="chinh">
          <div className="anh">
            <img src={anh[so].src} alt={anh[so].alt} width={640} height={640} />
            <div className="nho" role="group" aria-label="Ảnh sản phẩm">
              {anh.map((a, i) => (
                <button
                  type="button"
                  key={a.src}
                  aria-label={"Ảnh " + (i + 1) + ": " + a.alt}
                  aria-pressed={i === so}
                  onClick={() => xem(i)}
                >
                  <img src={a.src} alt="" width={80} height={80} />
                </button>
              ))}
            </div>
          </div>
          <div className="tin">
            <h1>{ten}</h1>
            <p className="phu">Mã {ma}</p>
            <p className="gia" role="status">
              {tien(loai[dang].gia)}
            </p>
            <p>{tomTat}</p>
            <div className="loai" role="group" aria-label="Phân loại">
              {loai.map((l, i) => (
                <button type="button" key={l.ten} aria-pressed={i === dang} onClick={() => chon(i)}>
                  {l.ten}
                </button>
              ))}
            </div>
            <NutGoi dienThoai={dienThoai} zalo={zalo} />
            <ul className="cam-ket">
              {CAM_KET.map((c, i) => {
                const Icon = HINH[i]
                return (
                  <li key={c.ten}>
                    <Icon />
                    {c.ten}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="hai">
          <section>
            <div className="dau-khoi">
              <h2>
                <FileText />
                Mô tả
              </h2>
            </div>
            {moTa.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </section>
          <section>
            <div className="dau-khoi">
              <h2>
                <ListChecks />
                Thông số
              </h2>
            </div>
            <dl>
              {thongSo.map((t) => (
                <div key={t.ten}>
                  <dt>{t.ten}</dt>
                  <dd>{t.chu}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
        <section className="khoi">
          <div className="dau-khoi">
            <h2>
              <ShoppingBag />
              Sản phẩm liên quan
            </h2>
          </div>
          <div className="luoi">
            {lienQuan.map((s) => (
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
      <div className="day" role="group" aria-label="Liên hệ nhanh">
        <NutGoi dienThoai={dienThoai} zalo={zalo} />
      </div>
      <style>{`

.t365-chi-tiet {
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
  & .chinh { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 40px; }
  & .anh { display: grid; grid-template-columns: 80px minmax(0, 1fr); gap: 12px; }
  & .anh > img { width: 100%; height: auto; aspect-ratio: 1; object-fit: contain; border: 1px solid var(--vien); border-radius: 12px; background: #ffffff; }
  & .nho { display: grid; align-content: start; gap: 8px; order: -1; }
  & .nho button { overflow: hidden; width: 80px; height: 80px; border: 1px solid var(--vien); border-radius: 12px; }
  & .nho [aria-pressed="true"] { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); }
  & .nho img { width: 100%; height: 100%; object-fit: cover; }
  & .tin { display: grid; gap: 12px; }
  & .tin .gia { color: var(--shop-price, var(--dam)); font-size: 28px; font-weight: 600; line-height: 36px; font-variant-numeric: tabular-nums; }
  & .loai { display: flex; flex-wrap: wrap; gap: 8px; }
  & .loai button { min-height: 44px; padding: 0 16px; border: 1px solid var(--vien-o); border-radius: 12px; font-size: 14px; font-weight: 500; }
  & .loai [aria-pressed="true"] { border-color: var(--dam); box-shadow: 0 0 0 1px var(--dam); background: var(--nhat); color: var(--dam); }
  & .tin .nuts { margin-top: 8px; }
  & .tin .nuts .nut { flex: 1; min-height: 52px; font-size: 16px; }
  & .cam-ket { display: grid; gap: 8px; margin-top: 8px; padding-top: 16px; border-top: 1px solid var(--vien); font-size: 14px; }
  & .cam-ket li { display: flex; align-items: center; gap: 12px; }
  & .cam-ket svg { width: 20px; height: 20px; color: var(--dam); }
  & .hai { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px; padding-block: 40px 16px; }
  & .hai p + p { margin-top: 12px; }
  & dl { border: 1px solid var(--vien); border-radius: 12px; font-size: 14px; }
  & dl div { display: grid; grid-template-columns: 2fr 3fr; gap: 16px; padding: 12px 16px; }
  & dl div + div { border-top: 1px solid var(--vien); }
  & dt { color: var(--phu); }
  & .day { display: none; }
  @container (max-width: 900px) {
    .chinh, .hai { grid-template-columns: minmax(0, 1fr); gap: 20px; }
    .hai { padding-block: 24px 8px; }
    .anh { grid-template-columns: minmax(0, 1fr); }
    .nho { display: flex; order: 0; }
    .anh > img { max-height: 420px; }
    .tin .nuts { display: none; }
    .day { position: sticky; bottom: 0; z-index: 5; display: block; padding: 8px 12px; border-top: 1px solid var(--vien); background: var(--the); }
    .day .nuts { flex-wrap: nowrap; gap: 8px; }
    .day .nut { flex: 1; min-width: 0; min-height: 48px; }
  }
  @container (max-width: 640px) { .tin .gia { font-size: 24px; line-height: 32px; } .nho button { width: 64px; height: 64px; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chi-tiet * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
