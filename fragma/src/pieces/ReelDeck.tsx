import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const prints = [
  "/images/1500534314209-a25ddb2bd429.webp",
  "/images/1507525428034-b723cf961d3e.webp",
  "/images/1464822759023-fed622ff2c3b.webp",
  "/images/1470770841072-f978cf4d019e.webp",
  "/images/1470252649378-9c29740c9fa8.webp",
]
export default function ReelDeck() {
  const [page, set] = useState(0)
  const [drag, tilt] = useState(0)
  const start = useRef<{ x: number; t: number } | null>(null)
  const shift = (n: number) => set((i) => (i + n + prints.length) % prints.length)
  return (
    <div
      className="fg-reeldeck"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") shift(1)
        if (e.key === "ArrowLeft") shift(-1)
      }}
    >
      <div
        className="reel"
        data-drag={!!drag}
        onPointerDown={(e) => {
          start.current = { x: e.clientX, t: e.timeStamp }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (start.current) tilt(Math.max(-1, Math.min(1, (e.clientX - start.current.x) / 155)))
        }}
        onPointerCancel={() => {
          tilt(0)
          start.current = null
        }}
        onPointerUp={(e) => {
          if (!start.current) return
          const dx = e.clientX - start.current.x
          const velocity = dx / Math.max(40, e.timeStamp - start.current.t)
          if (Math.abs(dx) > 24) shift(-Math.sign(dx) * (Math.abs(velocity) > 1.2 ? 2 : 1))
          else shift(1)
          tilt(0)
          start.current = null
        }}
      >
        {prints.map((src, i) => {
          const n = ((i - page + 7) % 5) - 2 + drag
          return (
            <img
              key={src}
              src={src}
              alt={["Dunes", "Coast", "Peaks", "Lake", "Dawn"][i]}
              draggable={false}
              aria-hidden={i !== page}
              style={{
                transform:
                  "translateX(" +
                  n * 79 +
                  "%) translateZ(" +
                  -Math.abs(n) * 76 +
                  "px) rotateY(" +
                  -n * 34 +
                  "deg)",
              }}
            />
          )
        })}
      </div>
      <nav>
        <button aria-label="Previous print" onClick={() => shift(-1)}>
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite">0{page + 1} / 05</span>
        <button aria-label="Next print" onClick={() => shift(1)}>
          <ChevronRight size={18} />
        </button>
      </nav>
      <style>{`
.fg-reeldeck {width:100%;height:100%;min-height:180px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 20%,var(--fg-accent,#49515c),#191d25 68%);color:white;container-type:size;
 & .reel {position:absolute;inset:4% 0 20%;display:grid;place-items:center;perspective:660px;transform-style:preserve-3d;touch-action:pan-y;cursor:grab}
 & img {position:absolute;height:88%;aspect-ratio:.78;object-fit:cover;pointer-events:none;box-shadow:0 15px 24px #08142380;border-radius:7%;transition:transform calc(.62s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.82,.22,1.12)),filter calc(.4s / var(--fg-rate,1))}
 & [data-drag=true] img{transition:none}
 & img[aria-hidden=true]{filter:brightness(.66)}
 & nav{position:absolute;bottom:3%;display:flex;align-items:center;justify-content:center;gap:13px;width:100%;font:11px monospace;letter-spacing:2px}
 & button{background:none;color:white;cursor:pointer;border:none;width:36px;height:36px;display:grid;place-items:center;border-radius:50%}
 & button:hover{background:#fff2}
}
@media(prefers-reduced-motion:reduce){.fg-reeldeck img{transition:none}}
 `}</style>
    </div>
  )
}
