import { ChevronLeft, ChevronRight, House } from "lucide-react"

export type Cap = { ten: string; href?: string }
// Dữ liệu mẫu: đường dẫn trên auto365.vn
const CAP: Cap[] = [
  { ten: "Trang chủ", href: "/" },
  { ten: "Nâng cấp ánh sáng", href: "/nang-cap-anh-sang" },
  { ten: "Bi LED", href: "/bi-led" },
  { ten: "Bi LED X-Light V30 Ultra 2026" },
]

/** Đầu trang danh mục, sản phẩm, bài viết. Điện thoại chỉ giữ một link về cấp trên. Dữ liệu cho Google phải khớp chữ đang hiện. */
export function DuongDanWeb({ cap = CAP }: { cap?: Cap[] }) {
  const tren = cap[cap.length - 2]
  return (
    <nav className="duong-dan" aria-label="Đường dẫn trang">
      <ol>
        {cap.map((c, i) => (
          <li key={c.ten}>
            {i > 0 && <ChevronRight />}
            {c.href ? (
              <a href={c.href}>
                {!i && <House />}
                {c.ten}
              </a>
            ) : (
              <span aria-current="page">{c.ten}</span>
            )}
          </li>
        ))}
      </ol>
      {tren && (
        <a className="ve" href={tren.href}>
          <ChevronLeft />
          {tren.ten}
        </a>
      )}
    </nav>
  )
}

export default function DauSanPham({ cap = CAP }: { cap?: Cap[] } = {}) {
  return (
    <div className="t365-duong-dan-web">
      <section>
        <DuongDanWeb cap={cap} />
        <div className="hang">
          <img src="/anh365/bi-led-v30-ultra.webp" alt="" width={480} height={480} />
          <div>
            <h2>{cap[cap.length - 1].ten}</h2>
            <p>11.000.000 đ</p>
          </div>
        </div>
      </section>
      <style>{`

.t365-duong-dan-web {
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
  display: grid;
  align-content: center;
  justify-items: center;
  padding: 16px;
  & > section { width: min(100%, 960px); }
  & ol { margin: 0; padding: 0; list-style: none; }
  & ol { display: flex; flex-wrap: wrap; align-items: center; }
  & li { display: flex; align-items: center; min-width: 0; color: var(--phu); }
  & li > svg { width: 14px; height: 14px; }
  & nav a, & nav span { display: flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 8px; }
  & li:first-child a { padding-left: 0; }
  & nav a:hover { color: var(--dam); text-decoration: underline; text-underline-offset: 4px; }
  & nav [aria-current] { color: var(--chu); font-weight: 500; }
  & .ve { display: none; }
  & .hang { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); align-items: center; gap: 24px; margin-top: 8px; }
  & img { display: block; width: 100%; height: auto; border: 1px solid var(--vien); border-radius: 12px; }
  & h2 { font-size: 24px; font-weight: 600; line-height: 32px; text-wrap: balance; }
  & .hang p { margin-top: 8px; color: var(--shop-price, var(--dam)); font-size: 20px; font-weight: 600; line-height: 28px; font-variant-numeric: tabular-nums; }
  @container (max-width: 560px) {
    ol { display: none; }
    nav .ve { display: inline-flex; padding: 0; color: var(--phu); font-weight: 500; }
    .hang { gap: 16px; margin-top: 0; }
    h2 { font-size: 20px; line-height: 28px; }
  }
}
@media (prefers-reduced-motion: reduce) {
  .t365-duong-dan-web * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
