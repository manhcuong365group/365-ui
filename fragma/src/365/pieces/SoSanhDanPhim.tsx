/* Dựng từ IrisCompare của Fragma UI, commit 07b1b1a: https://github.com/minh-kendo25/Fragma-UI (MIT). */
import { useState, type PointerEvent } from "react"
import { ArrowLeftRight, ChevronsLeftRight } from "lucide-react"

type Anh = { src: string; alt: string }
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

/** Kéo vạch so sánh hai ảnh cùng xe, cùng góc chụp. Bàn phím: Tab vào vạch rồi bấm ← →. */
export default function SoSanhDanPhim({
  truoc = {
    src: xe("aliceblue", "slategray", "lightskyblue"),
    alt: "Xe ví dụ, kính chưa dán phim",
  },
  sau = { src: xe("aliceblue", "slategray", "darkslategray"), alt: "Xe ví dụ, kính đã dán phim" },
  nhanTruoc = "Chưa dán",
  nhanSau = "Đã dán phim",
}: { truoc?: Anh; sau?: Anh; nhanTruoc?: string; nhanSau?: string } = {}) {
  const [x, dat] = useState(50)
  const [dao, doi] = useState(false)
  const [trai, phai] = dao ? [sau, truoc] : [truoc, sau]
  const [chuTrai, chuPhai] = dao ? [nhanSau, nhanTruoc] : [nhanTruoc, nhanSau]
  function keo(e: PointerEvent<HTMLElement>) {
    const o = e.currentTarget.getBoundingClientRect()
    dat(Math.round(Math.min(100, Math.max(0, ((e.clientX - o.left) / o.width) * 100))))
  }
  return (
    <div className="t365-so-sanh">
      <section
        onPointerDown={(e) => {
          if (e.button || (e.target as Element).closest("button")) return
          e.currentTarget.setPointerCapture(e.pointerId)
          keo(e)
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && keo(e)}
      >
        <img src={phai.src} alt={phai.alt} draggable={false} />
        <img
          src={trai.src}
          alt={trai.alt}
          draggable={false}
          style={{ clipPath: "inset(0 " + (100 - x) + "% 0 0)" }}
        />
        <span className="nhan">{chuTrai}</span>
        <span className="nhan phai">{chuPhai}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={x}
          aria-label="Vạch so sánh trước và sau"
          aria-valuetext={chuTrai + " " + x + "%, " + chuPhai + " " + (100 - x) + "%"}
          onChange={(e) => dat(Number(e.target.value))}
        />
        <div className="vach" style={{ left: x + "%" }} aria-hidden="true">
          <i>
            <ChevronsLeftRight />
          </i>
        </div>
        <button type="button" aria-label="Đảo hai bên" aria-pressed={dao} onClick={() => doi(!dao)}>
          <ArrowLeftRight />
        </button>
      </section>
      <style>{`
.t365-so-sanh {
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
  display: grid;
  place-items: center;
  & section { position: relative; overflow: hidden; width: 100%; max-height: 480px; aspect-ratio: 16 / 10; cursor: ew-resize; touch-action: pan-y; user-select: none; }
  & img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  & .nhan { position: absolute; top: 12px; left: 12px; padding: 4px 12px; border-radius: 99px; background: #0f1b28cc; color: #ffffff; font-weight: 600; pointer-events: none; }
  & .phai { right: 12px; left: auto; }
  & input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; pointer-events: none; }
  & .vach { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: #ffffff; pointer-events: none; }
  & i { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 44px; height: 44px; translate: -50% -50%; border-radius: 50%; background: var(--chinh); color: var(--tren); box-shadow: 0 0 0 3px #ffffff; }
  & input:focus-visible + .vach i { outline: 3px solid var(--dam); outline-offset: 5px; }
  & button { position: absolute; bottom: 12px; left: 12px; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: #0f1b28cc; color: #ffffff; }
}
@media (prefers-reduced-motion: reduce) {
  .t365-so-sanh * { animation: none !important; transition: none !important; }
}
`}</style>
    </div>
  )
}
