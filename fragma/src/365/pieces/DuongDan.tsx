import { useEffect, useRef, useState, type RefObject } from "react"
import { ChevronRight, Ellipsis } from "lucide-react"

export type Cap = { ten: string; href?: string }
/** Bấm ra ngoài khối thì gọi dong. */
function useNgoai(o: RefObject<HTMLElement | null>, mo: boolean, dong: () => void) {
  useEffect(() => {
    if (!mo) return
    const bam = (e: PointerEvent) => !o.current?.contains(e.target as Node) && dong()
    document.addEventListener("pointerdown", bam)
    return () => document.removeEventListener("pointerdown", bam)
  })
}

/** Đường dẫn trang. Trên 3 cấp hoặc màn hình hẹp thì các cấp giữa gom vào nút ba chấm. Mục cuối là trang đang xem. */
export function DuongDan({ cap }: { cap: Cap[] }) {
  const [mo, datMo] = useState(false)
  const goc = useRef<HTMLLIElement>(null)
  const nut = useRef<HTMLButtonElement>(null)
  useNgoai(goc, mo, () => datMo(false))
  const giua = cap.slice(1, -1)
  const cuoi = cap[cap.length - 1]
  const link = (c: Cap) => <a href={c.href}>{c.ten}</a>
  return (
    <nav aria-label="Đường dẫn trang">
      <ol data-gom={giua.length > 2}>
        <li>{link(cap[0])}</li>
        {!!giua.length && (
          <li
            className="gom"
            ref={goc}
            onKeyDown={(e) => {
              if (e.key !== "Escape" || !mo) return
              e.preventDefault()
              e.stopPropagation()
              datMo(false)
              nut.current?.focus()
            }}
          >
            <ChevronRight />
            <button
              type="button"
              ref={nut}
              aria-label={"Xem " + giua.length + " cấp ở giữa"}
              aria-expanded={mo}
              onClick={() => datMo(!mo)}
            >
              <Ellipsis />
            </button>
            {mo && (
              <ul>
                {giua.map((c) => (
                  <li key={c.ten}>{link(c)}</li>
                ))}
              </ul>
            )}
          </li>
        )}
        {giua.map((c) => (
          <li className="giua" key={c.ten}>
            <ChevronRight />
            {link(c)}
          </li>
        ))}
        <li>
          <ChevronRight />
          <span aria-current="page" title={cuoi.ten}>
            {cuoi.ten}
          </span>
        </li>
      </ol>
    </nav>
  )
}

export default function ViDu({
  cap = [
    { ten: "Kho", href: "#kho" },
    { ten: "Phiếu nhập", href: "#phieu-nhap" },
    { ten: "PN-1024" },
  ],
}: { cap?: Cap[] } = {}) {
  return (
    <div className="t365-duong-dan">
      <section className="khung">
        <DuongDan cap={cap} />
        <h2>{cap[cap.length - 1].ten}</h2>
        <p>Vật tư Minh An, Kho Hà Nội, 22/12/2026</p>
        <dl>
          <div>
            <dt>Số tiền</dt>
            <dd>48.500.000 đ</dd>
          </div>
          <div>
            <dt>Trạng thái</dt>
            <dd>Chờ duyệt</dd>
          </div>
        </dl>
      </section>
      <style>{`

.t365-duong-dan {
  --chinh: var(--color-primary,#0d9488);
  --dam: var(--color-primary-hover,#0f766e);
  --nhat: var(--color-primary-soft,#f0fdfa);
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
  background: var(--color-canvas,#f3f8f8);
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
  & > section { width: min(100%, 720px); }
  & .khung { overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 1px 2px #1018280a; }
  & ol { margin: 0; padding: 0; list-style: none; }
  & .khung { overflow: visible; }
  & nav { padding: 4px 16px 0; }
  & ol { display: flex; align-items: center; }
  & ol > li { display: flex; flex: none; align-items: center; color: var(--phu); }
  & ol > li:last-child { flex: 0 1 auto; min-width: 0; }
  & li svg { width: 14px; height: 14px; }
  & nav a, & nav button, & nav span { display: flex; align-items: center; min-height: 44px; padding: 0 8px; border-radius: 8px; }
  & nav li:first-child > a { margin-left: -8px; }
  & nav a:hover { color: var(--dam); text-decoration: underline; text-underline-offset: 4px; }
  & nav button { justify-content: center; min-width: 44px; }
  & nav button:hover { color: var(--chu); }
  & nav [aria-current] { display: block; overflow: hidden; color: var(--chu); font-weight: 500; line-height: 44px; text-overflow: ellipsis; white-space: nowrap; }
  & .gom { position: relative; }
  & ol:not([data-gom="true"]) .gom, & [data-gom="true"] .giua { display: none; }
  & .gom ul { position: absolute; top: 100%; left: 0; z-index: 50; min-width: 200px; padding: 4px; border: 1px solid var(--vien); border-radius: 12px; background: var(--the); box-shadow: 0 8px 24px #1018281f; }
  & .gom ul a { margin: 0 !important; color: var(--chu); }
  & .gom ul a:hover { background: var(--mo); text-decoration: none; }
  & h2 { padding: 0 16px; font-size: 20px; font-weight: 600; line-height: 28px; overflow-wrap: anywhere; }
  & section > p { padding: 4px 16px 16px; color: var(--phu); }
  & dl { display: flex; gap: 48px; padding: 12px 16px; border-top: 1px solid var(--vien); }
  & dt { color: var(--phu); font-size: 13px; }
  & dd { font-weight: 600; font-variant-numeric: tabular-nums; }
  @container (max-width: 480px) { ol .gom { display: flex !important; } ol .giua { display: none !important; } }
}
@media (prefers-reduced-motion: reduce) {
  .t365-duong-dan * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
