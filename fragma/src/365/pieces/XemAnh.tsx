import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, ImageOff, X } from "lucide-react"

export type Anh = { src: string; alt: string }
// Dữ liệu mẫu: ảnh sản phẩm trên auto365.vn
const ANH: Anh[] = [
  { src: "/anh365/bi-led-v30-ultra.webp", alt: "Bi LED V30 Ultra, đủ cặp" },
  { src: "/anh365/den-gam-f30-ultra.webp", alt: "Đèn gầm F30 Ultra, còn nguyên hộp" },
  { src: "/anh365/camera-70mai-a810s.webp", alt: "Camera 70mai A810S" },
  { src: "/anh365/bi-led-titan-black.webp", alt: "Bi LED Titan Black" },
]

/** Bấm ảnh nhỏ để xem to. ← → chuyển ảnh, Esc đóng và về lại ảnh vừa xem. */
export default function XemAnh({
  tieuDe = "Ảnh hàng về kho, phiếu PN-1024",
  anh = ANH,
  moSan,
}: { tieuDe?: string; anh?: Anh[]; moSan?: boolean } = {}) {
  const [o, mo] = useState<number | null>(moSan ? 0 : null)
  const [hong, datHong] = useState<string[]>([])
  const hop = useRef<HTMLDivElement>(null)
  const luoi = useRef<HTMLUListElement>(null)
  const dangMo = o !== null
  useEffect(() => {
    if (dangMo && !moSan) hop.current?.focus({ preventScroll: true })
  }, [dangMo, moSan])
  function dong() {
    const i = o ?? 0
    mo(null)
    luoi.current?.querySelectorAll("button")[i]?.focus({ preventScroll: true })
  }
  const sang = (n: number) => mo((i) => ((i ?? 0) + n + anh.length) % anh.length)
  const hinh = (a: Anh, alt: string) =>
    hong.includes(a.src) ? (
      <span className="hong">
        <ImageOff />
        Không tải được ảnh
      </span>
    ) : (
      <img
        src={a.src}
        alt={alt}
        width={480}
        height={480}
        onError={() => datHong((h) => [...h, a.src])}
      />
    )
  return (
    <div className="t365-xem-anh">
      <section>
        <h2>{tieuDe}</h2>
        <ul ref={luoi}>
          {anh.map((a, i) => (
            <li key={a.src}>
              <button type="button" aria-label={"Xem to: " + a.alt} onClick={() => mo(i)}>
                {hinh(a, "")}
              </button>
            </li>
          ))}
        </ul>
        {!anh.length && <p>Phiếu này chưa có ảnh</p>}
      </section>
      {dangMo && (
        <div
          className="nen"
          ref={hop}
          role="dialog"
          aria-modal="true"
          aria-label={tieuDe}
          tabIndex={-1}
          onPointerDown={(e) => (e.target as Element).matches(".nen, figure") && dong()}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault()
              e.stopPropagation()
              dong()
            } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault()
              sang(e.key === "ArrowLeft" ? -1 : 1)
            } else if (e.key === "Tab") {
              const nut = [...e.currentTarget.querySelectorAll("button")]
              const i = nut.indexOf(document.activeElement as HTMLButtonElement)
              e.preventDefault()
              nut.at((i + (e.shiftKey ? -1 : 1)) % nut.length)?.focus()
            }
          }}
        >
          <figure>
            {hinh(anh[o], anh[o].alt)}
            <figcaption aria-live="polite">
              {anh[o].alt}
              <span>
                {o + 1}/{anh.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className="tat" aria-label="Đóng" onClick={dong}>
            <X />
          </button>
          {anh.length > 1 && (
            <>
              <button
                type="button"
                className="truoc"
                aria-label="Ảnh trước"
                onClick={() => sang(-1)}
              >
                <ChevronLeft />
              </button>
              <button type="button" className="sau" aria-label="Ảnh sau" onClick={() => sang(1)}>
                <ChevronRight />
              </button>
            </>
          )}
        </div>
      )}
      <style>{`

.t365-xem-anh {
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
  & h2 { margin-bottom: 12px; font-size: 16px; font-weight: 600; line-height: 24px; }
  & ul { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  & li button { display: block; width: 100%; aspect-ratio: 1; overflow: hidden; border: 1px solid var(--vien); border-radius: 12px; background: #ffffff; }
  & li button:hover { border-color: var(--dam); }
  & img { display: block; width: 100%; height: 100%; object-fit: contain; }
  & .hong { display: grid; place-content: center; justify-items: center; gap: 8px; width: 100%; height: 100%; background: var(--mo); color: var(--phu); font-size: 13px; text-align: center; }
  & .nen { position: fixed; inset: 0; z-index: 60; background: #0b1517f0; color: #ffffff; outline: none; animation: t365-hien .15s ease-out; }
  & figure { display: grid; grid-template-rows: minmax(0, 1fr) auto; justify-items: center; gap: 12px; width: 100%; height: 100%; margin: 0; padding: 16px 64px; }
  & figure img, & figure .hong { width: auto; max-width: 100%; aspect-ratio: 1; border-radius: 12px; background: #ffffff; }
  & figcaption { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 12px; }
  & figcaption span { opacity: .8; font-variant-numeric: tabular-nums; }
  & .nen button { position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #2c383a; }
  & .nen button:hover { background: #46565a; }
  & .nen button:focus-visible { outline-color: #ffffff; }
  & .nen button svg { width: 20px; height: 20px; }
  & .tat { top: 12px; right: 12px; }
  & .truoc { top: calc(50% - 22px); left: 12px; }
  & .sau { top: calc(50% - 22px); right: 12px; }
  @container (max-width: 480px) {
    ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    figure { padding: 64px 16px 72px; }
    .truoc, .sau { top: auto; bottom: 16px; }
  }
}
@keyframes t365-hien { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .t365-xem-anh * { animation-duration: 0s !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
