/* Dựng từ FolioStack của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"

export type BoAnh = { ten: string; anh: { src: string; alt: string }[] }
// Ảnh ví dụ tự vẽ, thay bằng ảnh thật của cửa hàng.
const xe = (nen: string, son: string, kinh: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 200' preserveAspectRatio='xMidYMid slice'><rect width='320' height='200' fill='" +
      nen +
      "'/><rect y='146' width='320' height='54' fill='silver'/><path d='M32 144v-26q0-12 14-15l38-8 34-31q8-7 20-7h58q14 0 23 9l28 28 32 7q13 3 13 16v27z' fill='" +
      son +
      "'/><path d='M104 92l24-22q5-5 13-5h19v27zM169 65h27q9 0 15 6l20 21h-62z' fill='" +
      kinh +
      "'/><g fill='dimgray'><circle cx='90' cy='146' r='21'/><circle cx='236' cy='146' r='21'/></g><g fill='gainsboro'><circle cx='90' cy='146' r='10'/><circle cx='236' cy='146' r='10'/></g></svg>",
  )

const VI_DU: BoAnh[] = [
  {
    ten: "Xe ví dụ A",
    anh: [
      { src: xe("aliceblue", "slategray", "darkslategray"), alt: "Xe ví dụ A, bên hông" },
      { src: xe("seashell", "slategray", "darkslategray"), alt: "Xe ví dụ A, ngoài trời" },
      { src: xe("gainsboro", "slategray", "darkslategray"), alt: "Xe ví dụ A, trong xưởng" },
    ],
  },
  {
    ten: "Xe ví dụ B",
    anh: [
      { src: xe("honeydew", "indianred", "lightskyblue"), alt: "Xe ví dụ B, trước khi làm" },
      { src: xe("honeydew", "indianred", "darkslategray"), alt: "Xe ví dụ B, sau khi làm" },
    ],
  },
]

/** Bộ ảnh theo từng xe. Bấm ảnh lớn để xem to; ← → chuyển ảnh, Esc đóng. */
export default function BoAnhXe({ bo = VI_DU }: { bo?: BoAnh[] } = {}) {
  const [xeDang, chonXe] = useState(0)
  const [so, chon] = useState(0)
  const [to, mo] = useState(false)
  const nutTo = useRef<HTMLButtonElement>(null)
  const khung = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (to) khung.current?.focus({ preventScroll: true })
  }, [to])
  const dang = bo[Math.min(xeDang, bo.length - 1)]
  if (!dang?.anh.length) return null
  const n = dang.anh.length
  const i = Math.min(so, n - 1)
  const anh = dang.anh[i]
  const di = (d: number) => chon((i + d + n) % n)
  function dong() {
    mo(false)
    requestAnimationFrame(() => nutTo.current?.focus({ preventScroll: true }))
  }
  return (
    <div className="t365-bo-anh">
      <section inert={to}>
        {bo.length > 1 && (
          <nav aria-label="Chọn xe">
            {bo.map((b, k) => (
              <button
                type="button"
                key={b.ten}
                aria-pressed={k === xeDang}
                onClick={() => {
                  chonXe(k)
                  chon(0)
                }}
              >
                {b.ten}
              </button>
            ))}
          </nav>
        )}
        <button
          type="button"
          ref={nutTo}
          className="lon"
          aria-label={"Xem to: " + anh.alt}
          onClick={() => mo(true)}
        >
          <img src={anh.src} alt="" />
          <span>
            <Expand />
            {i + 1}/{n}
          </span>
        </button>
        <div className="nho">
          {dang.anh.map((a, k) => (
            <button
              type="button"
              key={k}
              aria-label={"Ảnh " + (k + 1) + ": " + a.alt}
              aria-pressed={k === i}
              onClick={() => chon(k)}
            >
              <img src={a.src} alt="" />
            </button>
          ))}
        </div>
      </section>
      {to && (
        <div
          ref={khung}
          className="xem"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh to"
          tabIndex={-1}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault()
              e.stopPropagation()
              dong()
            }
            if (e.key === "ArrowRight") di(1)
            if (e.key === "ArrowLeft") di(-1)
            if (e.key === "Tab") {
              // Giữ phím Tab trong khung ảnh to.
              const nut = [...e.currentTarget.querySelectorAll("button")]
              const cho = nut.indexOf(document.activeElement as HTMLButtonElement)
              e.preventDefault()
              nut[(cho + (e.shiftKey ? -1 : 1) + nut.length) % nut.length].focus()
            }
          }}
        >
          <img src={anh.src} alt={anh.alt} />
          <p role="status">
            {i + 1}/{n}. {anh.alt}
          </p>
          <button type="button" className="dong" aria-label="Đóng" onClick={dong}>
            <X />
          </button>
          {n > 1 && (
            <>
              <button type="button" className="lui" aria-label="Ảnh trước" onClick={() => di(-1)}>
                <ChevronLeft />
              </button>
              <button type="button" className="toi" aria-label="Ảnh sau" onClick={() => di(1)}>
                <ChevronRight />
              </button>
            </>
          )}
        </div>
      )}
      <style>{`
.t365-bo-anh {
  --chinh: var(--color-primary,#d0161d);
  --dam: var(--color-primary-hover,#c1141b);
  --nhat: var(--color-primary-soft,#fdf0f0);
  --tren: var(--color-primary-fg,#ffffff);
  --chu: var(--color-fg,#14282b);
  --phu: var(--color-fg-muted,#5b6f72);
  --nen: var(--color-surface,#ffffff);
  --vien: var(--color-border,#dfe9ea);
  position: relative;
  container-type: inline-size;
  width: 100%;
  min-height: 100%;
  background: var(--nen);
  color: var(--chu);
  font: 400 14px/20px var(--font-inter, "Inter Variable"), Inter, system-ui, sans-serif;
  &, & *, & *::before { box-sizing: border-box; }
  & button, & input { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; }
  & button { cursor: pointer; }
  & :focus-visible { outline: 2px solid var(--dam); outline-offset: 2px; }
  & svg.lucide { flex: none; width: 20px; height: 20px; }
  & section { display: grid; gap: 8px; padding: 12px; }
  & img { display: block; width: 100%; height: 100%; object-fit: cover; }
  & nav { display: flex; flex-wrap: wrap; gap: 8px; }
  & nav button { min-height: 44px; padding: 0 16px; border: 1px solid var(--vien); border-radius: 99px; font-weight: 600; }
  & nav [aria-pressed="true"] { border-color: var(--chinh); background: var(--chinh); color: var(--tren); }
  & .lon { position: relative; overflow: hidden; max-height: 360px; aspect-ratio: 16 / 9; border-radius: 12px; }
  & .lon span { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 99px; background: #0f1b28cc; color: #ffffff; }
  & .lon svg.lucide { width: 16px; height: 16px; }
  & .nho { display: flex; gap: 8px; padding: 4px; overflow-x: auto; }
  & .nho button { flex: none; overflow: hidden; width: 84px; height: 52px; border-radius: 8px; }
  & .nho [aria-pressed="true"] { box-shadow: 0 0 0 2px var(--nen), 0 0 0 4px var(--chinh); }
  & .xem { position: fixed; inset: 0; z-index: 80; display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 8px; padding: 60px 12px 12px; background: #0b0d10; color: #ffffff; outline: none; }
  & .xem img { object-fit: contain; }
  & .xem p { margin: 0; color: #ffffff; font: inherit; text-align: center; }
  & .xem button { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #ffffff33; }
  & .xem :focus-visible { outline-color: #ffffff; }
  & .dong { top: 8px; right: 8px; }
  & .lui { top: calc(50% - 22px); left: 8px; }
  & .toi { top: calc(50% - 22px); right: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-bo-anh * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
