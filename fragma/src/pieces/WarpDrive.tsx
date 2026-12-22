import { useRef, useEffect, useState } from "react"
import { Zap, Check } from "lucide-react"

export default function WarpDrive({
  onLaunch,
  paused = false,
  speed = 1,
}: { onLaunch?: () => void; paused?: boolean; speed?: number } = {}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [fired, fire] = useState(false)
  const boost = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    if (!fired) return
    const timer = setTimeout(() => {
      fire(false)
      boost.current = 0
    }, 1500 / speed)
    return () => clearTimeout(timer)
  }, [fired, speed])

  useEffect(() => {
    if (paused) return
    const node = canvas.current!
    const ctx = node.getContext("2d")!
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const sparks = Array.from({ length: 240 }, (_, i) => {
      const angle = i * 2.39996
      return {
        x: Math.cos(angle),
        y: Math.sin(angle),
        depth: Math.random(),
        speed: 0.24 + Math.random() * 0.65,
      }
    })
    let frame = 0,
      last = 0,
      visible = false,
      acceleration = 0,
      dx = 0,
      dy = 0
    function paint(now: number) {
      if (!visible || document.hidden) return
      if (!reduced.matches) frame = requestAnimationFrame(paint)
      if (last && now - last < 24) return
      const dt = (Math.min(50, now - last) * speed) / 1000
      last = now
      acceleration += (boost.current - acceleration) * (1 - Math.exp(-dt * 6))
      dx += (pointer.current.x - dx) * 0.1
      dy += (pointer.current.y - dy) * 0.1
      ctx.clearRect(0, 0, node.width, node.height)
      ctx.lineCap = "round"
      const cx = node.width / 2 + dx * node.width * 0.13
      const cy = node.height / 2 + dy * node.height * 0.14
      const unit = Math.hypot(node.width, node.height) * 0.6
      for (const star of sparks) {
        star.depth = (star.depth + dt * star.speed * (0.33 + acceleration * 2)) % 1
        const t = star.depth
        const distance = (0.06 + t * t) * unit
        const tail =
          Math.max(0.02, distance / unit - t * t * star.speed * (0.41 + 0.5 * acceleration)) * unit
        ctx.strokeStyle = star.speed > 0.74 ? "#efffd1" : star.speed > 0.54 ? "#beff56" : "#6bc949"
        ctx.globalAlpha =
          (0.1 + 0.86 * acceleration + 0.7 * star.speed) * Math.sin(Math.PI * t) * 0.6
        ctx.lineWidth = 0.65 + star.speed * t * 1.9
        ctx.beginPath()
        ctx.moveTo(cx + star.x * tail, cy + star.y * tail)
        ctx.lineTo(cx + star.x * distance, cy + star.y * distance)
        ctx.stroke()
      }
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      paint(performance.now())
    }
    const resize = new ResizeObserver(([{ contentRect: r }]) => {
      const scale = Math.min(1.6, 1280 / r.width, 960 / r.height)
      node.width = r.width * scale
      node.height = r.height * scale
      refresh()
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    observer.observe(node)
    resize.observe(node)
    reduced.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      reduced.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [paused, speed])
  return (
    <div
      className="fg-warpdrive"
      data-fired={fired}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        pointer.current = {
          x: (2 * (e.clientX - r.left)) / r.width - 1,
          y: (2 * (e.clientY - r.top)) / r.height - 1,
        }
      }}
      onPointerLeave={() => (pointer.current = { x: 0, y: 0 })}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <button
        type="button"
        disabled={fired}
        onPointerEnter={() => {
          if (!fired) boost.current = 0.23
        }}
        onPointerLeave={() => {
          if (!fired) boost.current = 0
        }}
        onClick={() => {
          boost.current = 1
          fire(true)
          onLaunch?.()
        }}
        aria-live="polite"
      >
        {fired ? <Check size={20} /> : <Zap fill="currentColor" size={19} />}
        {fired ? "Launched" : "Launch"}
      </button>
      <style>{`
.fg-warpdrive {
  width:100%;height:100%;min-height:180px;display:grid;place-items:center;position:relative;overflow:hidden;
  background:radial-gradient(ellipse at center,#516e20 0%,#18270b 29%,#0a1007 52%,#050705 78%);
  & canvas {position:absolute;inset:0;width:100%;height:100%}
  & button {display:flex;align-items:center;justify-content:center;gap:9px;position:relative;cursor:pointer;color:#142106;background:linear-gradient(#e9ffb1,var(--fg-accent,#acfd32));width:158px;height:54px;border:1px solid #f1ffc0;border-radius:40px;box-shadow:0 0 0 5px #0d110c,0 0 0 6px #c2ff6980,0 0 28px #bdff4b9c,0 0 70px #bbfa2955;font:650 17px/1 Inter,system-ui,sans-serif;transition:transform calc(.3s / var(--fg-rate,1))}
  & button:hover {transform:scale(1.06)}
  & button:active {transform:scale(.9)}
  & button:disabled {animation:warpKick calc(.8s / var(--fg-rate,1)) both}
  & button:disabled:after {content:"";position:absolute;inset:-8px;box-shadow:0 0 12px #e2ff68;border:1px solid #c3ffa3;border-radius:40px;animation:warpRing calc(.75s / var(--fg-rate,1)) ease-out both}
}
@keyframes warpKick {0%{transform:scale(.83)}38%{transform:scale(1.16)}100%{transform:scale(1)}}
@keyframes warpRing {from{opacity:1}to{opacity:0;transform:scale(3.5)}}
@media(prefers-reduced-motion:reduce){.fg-warpdrive *,.fg-warpdrive button:after{animation:none!important;transition:none!important;transform:none!important}}
    `}</style>
    </div>
  )
}
