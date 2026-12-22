import { useEffect, useRef, useState } from "react"

export default function GravityWell({
  paused = false,
  speed = 1,
  bounce = 0.82,
}: { paused?: boolean; speed?: number; bounce?: number } = {}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const impulse = useRef(0)
  const redraw = useRef(() => {})
  const [up, flip] = useState(false)
  const spheres = useRef(
    [
      "#ff641c",
      "#dfadff",
      "#1856ec",
      "#f83f78",
      "#cbef40",
      "#24ccaa",
      "#302846",
      "#f3b634",
      "#ed5c38",
    ].map((color, i) => ({
      color,
      r: [31, 20, 34, 16, 26, 16, 21, 22, 19][i],
      x: 46 + (i % 3) * 115,
      y: 36 + Math.floor(i / 3) * 72,
      vx: 50 * Math.sin(i * 15),
      vy: 0,
    })),
  )
  useEffect(() => {
    if (paused) return
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const balls = spheres.current
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0,
      last = 0,
      visible = false,
      grab = -1
    function point(e: PointerEvent) {
      const bounds = canvas.getBoundingClientRect()
      return {
        x: ((e.clientX - bounds.left) * 350) / bounds.width,
        y: ((e.clientY - bounds.top) * 225) / bounds.height,
      }
    }
    function down(e: PointerEvent) {
      const p = point(e)
      grab = balls.findIndex((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r + 5)
      if (grab >= 0) canvas.setPointerCapture(e.pointerId)
    }
    function move(e: PointerEvent) {
      if (grab < 0) return
      const b = balls[grab],
        p = point(e)
      b.vx = Math.max(-480, Math.min(480, (p.x - b.x) * 28))
      b.vy = Math.max(-480, Math.min(480, (p.y - b.y) * 28))
      b.x = Math.min(350 - b.r, Math.max(b.r, p.x))
      b.y = Math.min(225 - b.r, Math.max(b.r, p.y))
      if (reduced.matches) draw()
    }
    function release() {
      grab = -1
    }
    function step(dt: number) {
      for (const [i, b] of balls.entries()) {
        if (i === grab) continue
        b.vy += dt * 680 * (impulse.current ? -1 : 1)
        b.x += dt * b.vx
        b.y += dt * b.vy
      }
      // Equal masses, with an infinite-mass obstacle under the pointer.
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i]
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j],
            dx = b.x - a.x,
            dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 0.001
          const overlap = a.r + b.r - d
          if (overlap <= 0) continue
          const nx = dx / d,
            ny = dy / d
          const correction = overlap / (grab === i || grab === j ? 1 : 2)
          const relative = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
          const shove = (Math.min(0, relative) * (1 + bounce)) / (grab === i || grab === j ? 1 : 2)
          if (i !== grab) {
            a.x -= nx * correction
            a.y -= ny * correction
            a.vx += nx * shove
            a.vy += ny * shove
          }
          if (j !== grab) {
            b.x += nx * correction
            b.y += ny * correction
            b.vx -= nx * shove
            b.vy -= ny * shove
          }
        }
      }
      for (const b of balls) {
        if (b.x < b.r || b.x > 350 - b.r) {
          b.x = Math.max(b.r, Math.min(350 - b.r, b.x))
          b.vx *= -bounce
        }
        if (b.y < b.r || b.y > 225 - b.r) {
          b.y = Math.max(b.r, Math.min(225 - b.r, b.y))
          b.vy *= -bounce
          b.vx *= 0.98
        }
      }
    }
    function draw() {
      ctx.setTransform(2, 0, 0, 2, 0, 0)
      ctx.clearRect(0, 0, 350, 225)
      for (const { x, y, r, color } of balls) {
        const paint = ctx.createRadialGradient(x - r * 0.34, y - r * 0.5, 0, x, y, r)
        paint.addColorStop(0, "#ffffff")
        paint.addColorStop(0.18, color + "99")
        paint.addColorStop(0.62, color)
        paint.addColorStop(1, color)
        ctx.fillStyle = paint
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
        const shade = ctx.createLinearGradient(x, y - r, x + r * 0.45, y + r)
        shade.addColorStop(0.38, "#25002d00")
        shade.addColorStop(0.88, "#26032980")
        shade.addColorStop(1, "#fff5")
        ctx.fillStyle = shade
        ctx.fill()
      }
    }
    redraw.current = draw
    function run(now: number) {
      if (!visible || document.hidden) return
      if (!reduced.matches) {
        frame = requestAnimationFrame(run)
        let time = Math.min(0.05, (now - last) / 1000) * speed
        last = now
        while (time > 0) {
          const dt = Math.min(time, 1 / 120)
          step(dt)
          time -= dt
        }
      }
      draw()
    }
    function resume() {
      cancelAnimationFrame(frame)
      last = performance.now()
      run(last)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      resume()
    })
    observer.observe(canvas)
    canvas.addEventListener("pointerdown", down)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("lostpointercapture", release)
    reduced.addEventListener("change", resume)
    document.addEventListener("visibilitychange", resume)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("lostpointercapture", release)
      reduced.removeEventListener("change", resume)
      document.removeEventListener("visibilitychange", resume)
    }
  }, [paused, speed, bounce])
  return (
    <div className="fg-gravitywell">
      <canvas width={700} height={450} ref={ref} aria-label="Drag the marbles" />
      <button
        type="button"
        aria-pressed={up}
        onClick={() => {
          impulse.current = up ? 0 : 1
          spheres.current.forEach((b, i) => {
            b.vx = 180 * Math.cos(i * 4)
            b.vy = (up ? 1 : -1) * (120 + i * 18)
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) b.y = 225 - b.y
          })
          redraw.current()
          flip(!up)
        }}
      >
        Gravity {up ? "↑" : "↓"}
      </button>
      <style>{`
.fg-gravitywell{
 position:relative;display:grid;place-items:center;width:100%;height:100%;min-height:180px;background:radial-gradient(#1613161a 1px,transparent 1px) center / 14px 14px,var(--fg-accent,#f4f0e6);container-type:size;
 & canvas{position:absolute;width:min(100cqw,155.55cqh);height:min(64.28cqw,100cqh);cursor:grab;touch-action:none}
 & canvas:active{cursor:grabbing}
 & button{position:relative;background:#181719;color:#fcfcff;border:none;padding:11px 19px;border-radius:25px;font:600 14px Inter,system-ui;cursor:pointer;box-shadow:0 4px 12px #1112;transition:transform calc(.25s / var(--fg-rate,1))}
 & button:active{transform:scale(.91)}
}
@media(prefers-reduced-motion:reduce){.fg-gravitywell button{transition:none}}
    `}</style>
    </div>
  )
}
