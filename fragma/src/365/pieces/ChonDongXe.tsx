import { useState } from "react"
import { ArrowRight, Car } from "lucide-react"

/** Hãng, dòng xe và các năm. Lấy từ dữ liệu của web. */
export type Hang = { ten: string; dong: { ten: string; nam: string[] }[] }
// Dữ liệu mẫu, năm chỉ là ví dụ.
const XE: Hang[] = [
  {
    ten: "Toyota",
    dong: [
      { ten: "Vios", nam: ["2023", "2024"] },
      { ten: "Corolla Cross", nam: ["2024", "2025"] },
    ],
  },
  {
    ten: "Mazda",
    dong: [
      { ten: "CX-5", nam: ["2023", "2024", "2025"] },
      { ten: "Mazda3", nam: ["2024"] },
    ],
  },
  {
    ten: "Hyundai",
    dong: [
      { ten: "Creta", nam: ["2024", "2025"] },
      { ten: "Accent", nam: ["2024"] },
    ],
  },
]

/** Chọn hãng, dòng, năm rồi xem món hợp xe. Ô sau chỉ mở khi đã chọn ô trước. Có `href` thì chuyển sang trang đó kèm ?hang=&dong=&nam=. */
export default function ChonDongXe({
  tieuDe = "Tìm món hợp xe của bạn",
  moTa = "Chọn đủ ba ô để xem đúng loại cho đời xe.",
  xe = XE,
  anh = { src: "/anh365/khoang-thi-cong.webp", alt: "Khoang thi công ở xưởng Auto365" },
  href,
}: {
  tieuDe?: string
  moTa?: string
  xe?: Hang[]
  anh?: { src: string; alt: string }
  href?: string
} = {}) {
  const [hang, chonHang] = useState("")
  const [dong, chonDong] = useState("")
  const [nam, chonNam] = useState("")
  const [xong, bao] = useState("")
  const cacDong = xe.find((h) => h.ten === hang)?.dong ?? []
  const cacNam = cacDong.find((d) => d.ten === dong)?.nam ?? []
  return (
    <div className="t365-chon-xe">
      <section className="rong">
        <div className="chu">
          <h2>
            <Car />
            {tieuDe}
          </h2>
          <p>{moTa}</p>
        </div>
        <form
          action={href}
          onSubmit={(e) => {
            if (href) return
            e.preventDefault()
            bao("Đang xem món cho " + [hang, dong, nam].join(" "))
          }}
        >
          <label>
            <span>Hãng xe</span>
            <select
              name="hang"
              required
              value={hang}
              onChange={(e) => (chonHang(e.target.value), chonDong(""), chonNam(""), bao(""))}
            >
              <option value="">Chọn hãng</option>
              {xe.map((h) => (
                <option key={h.ten}>{h.ten}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Dòng xe</span>
            <select
              name="dong"
              required
              disabled={!hang}
              value={dong}
              onChange={(e) => (chonDong(e.target.value), chonNam(""), bao(""))}
            >
              <option value="">Chọn dòng</option>
              {cacDong.map((d) => (
                <option key={d.ten}>{d.ten}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Năm sản xuất</span>
            <select
              name="nam"
              required
              disabled={!dong}
              value={nam}
              onChange={(e) => (chonNam(e.target.value), bao(""))}
            >
              <option value="">Chọn năm</option>
              {cacNam.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="nut" data-kieu="chinh">
            Xem món hợp xe
            <ArrowRight />
          </button>
          <p role="status">{xong}</p>
        </form>
        {anh && <img src={anh.src} alt={anh.alt} width={1000} height={667} />}
      </section>
      <style>{`

.t365-chon-xe {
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  padding-block: 24px;
  background: var(--mo);
  & section { display: grid; gap: 16px; }
  & h2 { display: flex; align-items: center; gap: 12px; }
  & h2 svg { width: 28px; height: 28px; color: var(--dam); }
  & .chu p { margin-top: 4px; color: var(--phu); }
  & form { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) auto; align-items: end; gap: 12px; padding: 16px; border-radius: 12px; background: var(--the); box-shadow: 0 1px 3px #10182826; }
  & section > img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; }
  @container (min-width: 801px) {
    section:has(> img) { grid-template: auto 1fr / minmax(0, 1fr) minmax(0, 1fr); gap: 20px 32px; padding-block: 16px; }
    section > img { grid-area: 1 / 2 / span 2; min-height: 440px; }
    section:has(> img) h2 { font-size: 30px; line-height: 38px; }
    section:has(> img) form { grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: center; gap: 20px 16px; padding: 24px; }
    section:has(> img) form > :is(label:first-child, .nut) { grid-column: 1 / -1; }
  }
  & label { display: grid; gap: 4px; font-size: 14px; line-height: 20px; }
  & label span { font-weight: 600; }
  & select { width: 100%; min-width: 0; height: 48px; padding: 0 12px; border: 1px solid var(--vien-o); border-radius: 12px; background: var(--the); font-size: 16px; text-overflow: ellipsis; }
  & select:disabled { background: var(--mo); color: var(--phu); cursor: not-allowed; }
  & .nut { min-height: 48px; }
  & form p { grid-column: 1 / -1; color: var(--dam); font-weight: 600; }
  & form p:empty { display: none; }
  @container (max-width: 800px) {
    form { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    form > :is(label:first-child, .nut) { grid-column: 1 / -1; }
    section > img { height: auto; aspect-ratio: 16 / 9; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-chon-xe * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
