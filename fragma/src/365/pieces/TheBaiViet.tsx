import { useState } from "react"
import { ArrowRight, ImageOff } from "lucide-react"

export type BaiViet = {
  ten: string
  href: string
  anh?: string
  muc: string
  /** yyyy-mm-dd */
  ngay: string
  tomTat?: string
}
// Dữ liệu mẫu: bài viết trên auto365.vn/tin-tuc ngày 22/12/2026
const BAI: BaiViet[] = [
  {
    ten: "Phim cách nhiệt 3M Hyundai Creta: Bảng giá và cách chọn gói phù hợp",
    href: "/phim-cach-nhiet-3m-hyundai-creta",
    anh: "/anh365/phim-cach-nhiet-3m-hyundai-creta.webp",
    muc: "Phim cách nhiệt",
    ngay: "2026-12-22",
    tomTat:
      "Tổng hợp bảng giá 6 gói phim cách nhiệt 3M Hyundai Creta, hướng dẫn phối mã phim theo từng vị trí.",
  },
  {
    ten: "Đèn phá sương LED hay halogen: Loại nào phù hợp khi đi mưa?",
    href: "/den-pha-suong-led-hay-halogen",
    anh: "/anh365/den-pha-suong-led-hay-halogen.webp",
    muc: "Ánh sáng ô tô",
    ngay: "2026-12-22",
    tomTat:
      "So sánh đèn phá sương LED và halogen khi đi mưa qua vùng sáng, nhiệt màu, khả năng tương thích.",
  },
  {
    ten: "Bi gầm ô tô đi mưa nhiều: Cần kiểm tra khả năng chống nước thế nào?",
    href: "/bi-gam-o-to-di-mua-nhieu-kiem-tra-chong-nuoc",
    anh: "/anh365/bi-gam-o-to-di-mua-nhieu-kiem-tra-chong-nuoc.webp",
    muc: "Ánh sáng ô tô",
    ngay: "2026-12-21",
    tomTat:
      "Bi gầm ô tô đi mưa nhiều cần kiểm tra cấp IP, thân đèn, gioăng, thông hơi và giắc điện.",
  },
]

/** Cả thẻ bấm được qua link ở tiêu đề. Ảnh hỏng thì hiện khung xám, thẻ không vỡ. */
export function The({ bai }: { bai: BaiViet }) {
  const [hong, bao] = useState(false)
  return (
    <article>
      <div className="anh">
        {bai.anh && !hong ? (
          <img
            src={bai.anh}
            alt=""
            width={828}
            height={466}
            loading="lazy"
            onError={() => bao(true)}
          />
        ) : (
          <ImageOff />
        )}
      </div>
      <p className="phu">
        <span>{bai.muc}</span>
        <time dateTime={bai.ngay}>{bai.ngay.split("-").reverse().join("/")}</time>
      </p>
      <h3>
        <a href={bai.href}>{bai.ten}</a>
      </h3>
      {bai.tomTat && <p className="tom-tat">{bai.tomTat}</p>}
    </article>
  )
}

export default function TheBaiViet({
  tieuDe = "Tin mới",
  xemTatCa = "/tin-tuc",
  bai = BAI,
}: { tieuDe?: string; xemTatCa?: string; bai?: BaiViet[] } = {}) {
  return (
    <div className="t365-bai-viet">
      <header>
        <h2>{tieuDe}</h2>
        <a href={xemTatCa}>
          Xem tất cả
          <ArrowRight />
        </a>
      </header>
      <div className="luoi">
        {bai.map((b) => (
          <The key={b.href} bai={b} />
        ))}
      </div>
      <style>{`

.t365-bai-viet {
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
  & .luoi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  & article { position: relative; overflow: hidden; padding-bottom: 16px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); transition: box-shadow .2s; }
  & article:hover { box-shadow: 0 8px 24px #1018281a; }
  & article:has(a:focus-visible) { outline: 3px solid color-mix(in srgb, var(--dam) 60%, transparent); outline-offset: 2px; }
  & .anh { display: grid; place-items: center; overflow: hidden; aspect-ratio: 16 / 9; background: var(--mo); color: var(--phu); }
  & .anh img { display: block; width: 100%; height: 100%; object-fit: cover; }
  & .anh svg { width: 24px; height: 24px; }
  & article > :not(.anh) { margin-right: 16px; margin-left: 16px; }
  & .phu { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 12px; margin-top: 12px; color: var(--phu); font-size: 13px; }
  & .phu span { color: var(--dam); font-weight: 600; }
  & h3 { display: -webkit-box; margin-top: 4px; overflow: hidden; font-size: 16px; font-weight: 600; line-height: 24px; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow-wrap: anywhere; }
  & h3 a { outline: none; }
  & h3 a::after { content: ""; position: absolute; inset: 0; }
  & article:hover h3 { color: var(--dam); }
  & .tom-tat { display: -webkit-box; margin-top: 8px; overflow: hidden; color: var(--phu); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  @container (max-width: 800px) {
    .luoi { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    article { display: grid; grid-template-columns: minmax(128px, 40%) minmax(0, 1fr); align-content: center; padding: 12px; }
    article > :not(.anh) { grid-column: 2; margin-right: 0; margin-left: 12px; }
    .anh { grid-row: 1 / 5; align-self: center; border-radius: 8px; }
    .phu { margin-top: 0; }
    h3 { font-size: 14px; line-height: 20px; }
    .tom-tat { display: none; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-bai-viet * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
