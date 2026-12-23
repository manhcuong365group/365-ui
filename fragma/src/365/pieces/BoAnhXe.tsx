/* Dựng từ FolioStack của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"

export type BoAnh = { ten: string; anh: { src: string; alt: string }[] }
// Ảnh thật tại xưởng Auto365. Ảnh khách phải che biển số và có đồng ý của chủ xe.
const VI_DU: BoAnh[] = [
  {
    ten: "BMW 330i",
    anh: [
      { src: "/anh365/bmw-330i-goc-ngoai.webp", alt: "BMW 330i, góc trước" },
      { src: "/anh365/bmw-330i-hoan-thien.webp", alt: "BMW 330i, góc sau" },
      { src: "/anh365/bmw-330i-kinh-lai.webp", alt: "BMW 330i, loại phim từng kính" },
      { src: "/anh365/bmw-330i-kinh-suon.webp", alt: "BMW 330i, đo phim kính sườn" },
    ],
  },
  {
    ten: "Mercedes GLE 450",
    anh: [
      { src: "/anh365/gle450-goc-ngoai.webp", alt: "Mercedes GLE 450, góc trước" },
      { src: "/anh365/gle450-kinh-suon.webp", alt: "Mercedes GLE 450, dán kính sườn" },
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
  & .lon { position: relative; overflow: hidden; aspect-ratio: 3 / 2; border-radius: 12px; }
  & .lon span { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 99px; background: #0f1b28cc; color: #ffffff; }
  & .lon svg.lucide { width: 16px; height: 16px; }
  & .nho { display: flex; gap: 8px; padding: 4px; overflow-x: auto; }
  & .nho button { flex: none; overflow: hidden; width: 84px; height: 52px; border-radius: 8px; }
  & .nho [aria-pressed="true"] { box-shadow: 0 0 0 2px var(--nen), 0 0 0 4px var(--chinh); }
  @container (min-width: 800px) {
    section { grid-template-columns: minmax(0, 1fr) 176px; gap: 12px; max-width: 1040px; margin-inline: auto; padding: 24px; }
    nav { grid-column: 1 / -1; }
    .nho { flex-direction: column; gap: 12px; }
    .nho button { width: 100%; height: auto; aspect-ratio: 3 / 2; }
  }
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
