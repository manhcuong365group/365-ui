import { useEffect, useRef, useState } from "react"

const prints = [
  "/images/1470252649378-9c29740c9fa8.webp",
  "/images/1470770841072-f978cf4d019e.webp",
  "/images/1507525428034-b723cf961d3e.webp",
]
const titles = ["Solstice", "Forest", "Azure"]
export default function ReedGlass({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const [photo, select] = useState(0)
  const pointer = useRef<number | null>(null),
    center = useRef(0.56)
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!
    const pane = document.createElement("canvas"),
      art = pane.getContext("2d")!
    let frame = 0,
      last = 0,
      visible = false,
      ready = false
    const reduced = matchMedia("(prefers-reduced-motion:reduce)")
    const img = new Image()
    function paint(now: number) {
      frame = 0
      if (!visible || !ready || paused || document.hidden) return
      const still = reduced.matches
      if (!still) frame = requestAnimationFrame(paint)
      if (last && now - last < 32) return
      const dt = last ? Math.min(0.068, (now - last) / 1000) : 0
      last = now
      const target =
        pointer.current ?? (still ? 0.5 : 0.52 + 0.23 * Math.sin(now * 0.00076 * speed))
      center.current += (target - center.current) * (still ? 1 : 1 - Math.exp(-10 * dt))
      const w = canvas.width,
        h = canvas.height

      // A circular stack of nested prisms samples alternating angles of the print.
      const cx = w * (0.5 + 0.26 * center.current),
        cy = h * 0.49
      const radius = Math.min(w * 0.33, h * 0.405)
      ctx.drawImage(pane, 0, 0)
      for (let i = 0; i < 12; i++) {
        const r = radius * (1 - i * 0.069)
        ctx.save()
        ctx.translate(cx, cy)
        ctx.beginPath()
        ctx.arc(0, 0, r, 0, Math.PI * 2)
        ctx.clip()
        const rotation = ((0.08 + center.current * 1.6) * (i % 2 ? 1 : -1) * (12 - i)) / 12
        ctx.rotate(rotation)
        const zoom = 1.09 + (12 - i) * 0.044
        ctx.scale(zoom, zoom)
        ctx.drawImage(pane, -cx, -cy)
        ctx.restore()
        const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r)
        g.addColorStop(0, "#fff")
        g.addColorStop(0.32, "#ffffff11")
        g.addColorStop(0.76, "#14102b42")
        g.addColorStop(1, "#b5fffd")
        ctx.strokeStyle = g
        ctx.lineWidth = Math.max(1.2, r * 0.012)
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.stroke()
      }
    }
    function resize() {
      if (!visible || !img.naturalWidth) return
      const scale = Math.min(2, 1100 / Math.max(1, canvas.clientWidth, canvas.clientHeight))
      const w = (canvas.width = pane.width = Math.max(1, Math.round(canvas.clientWidth * scale)))
      const h = (canvas.height = pane.height = Math.max(1, Math.round(canvas.clientHeight * scale)))
      const zoom = Math.max(w / img.width, h / img.height)
      art.drawImage(
        img,
        (w - img.width * zoom) / 2,
        (h - img.height * zoom) / 2,
        img.width * zoom,
        img.height * zoom,
      )
      art.fillStyle = "#09172150"
      art.fillRect(0, 0, w, h)

      ready = true
      refresh()
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      paint(performance.now())
    }
    img.onload = resize
    img.src = prints[photo]
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) resize()
      else cancelAnimationFrame(frame)
    })
    io.observe(canvas)
    ro.observe(canvas)
    canvas.addEventListener("reveal", refresh)
    document.addEventListener("visibilitychange", refresh)
    reduced.addEventListener("change", refresh)
    return () => {
      img.onload = null
      cancelAnimationFrame(frame)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("reveal", refresh)
      document.removeEventListener("visibilitychange", refresh)
      reduced.removeEventListener("change", refresh)
    }
  }, [photo, paused, speed])
  function point(pos: number | null) {
    pointer.current = pos
    if (matchMedia("(prefers-reduced-motion:reduce)").matches)
      ref.current?.dispatchEvent(new Event("reveal"))
  }
  const start = useRef(0),
    moved = useRef(false)

  return (
    <div className="fg-reedglass">
      <button
        type="button"
        aria-label={"Next prism print, " + titles[photo]}
        onPointerDown={(e) => {
          start.current = e.clientX
          moved.current = false
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          if (e.buttons && Math.abs(e.clientX - start.current) > 6) moved.current = true
          point(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)))
        }}
        onPointerLeave={() => point(null)}
        onClick={(e) => {
          if (!e.detail || !moved.current) select((photo + 1) % 3)
        }}
      >
        <canvas ref={ref} aria-hidden="true" />
        <strong key={photo}>{titles[photo]}</strong>
        <span>RADIAL &nbsp; / &nbsp; OPTICS</span>
        <b>0{photo + 1} &nbsp; — &nbsp; 03</b>
      </button>

      <style>{`
.fg-reedglass {
  position: relative;
  isolation: isolate;
  display: grid;
  place-items: center;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  color: #fff;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.54em;
    transition:
      background-color 0.24s,
      color 0.24s;
  }
  & button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  & :focus-visible {
    outline: 2px solid #39a5ff;
    outline-offset: 2px;
  }
  & input[type="range"] {
    cursor: pointer;
    margin: 0;
  }
  & svg.lucide {
    width: 1.36em;
    height: 1.36em;
    flex: none;
  }
  & section {
    position: relative;
    font-size: clamp(9px, min(3.36cqw, 5cqh), 26px);
  }

  background: #181824;
  & button,
  & canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  & button {
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    cursor: ew-resize;
  }
  & button:focus-visible {
    outline-offset: -4px;
  }
  & strong {position:absolute;left:6%;top:41%;font:italic min(15cqw,21cqh)/1 Georgia;letter-spacing:-.055em;text-shadow:0 .06em .2em #16131b85}
  & span,
  & b {
    position: absolute;
    bottom: 7%;
    font: 600 clamp(8px, 2.6cqw, 16px) monospace;
    text-shadow: 0 1px 4px #0008;
    letter-spacing: 0.1em;
  }
  & span {
    left: 6%;
  }
  & b {
    right: 6%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-reedglass *,
  .fg-reedglass *::before,
  .fg-reedglass *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
