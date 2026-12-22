import { useEffect, useRef, useState } from "react"

export default function FluxOrb({
  onChange,
  paused = false,
  speed = 1,
}: { onChange?: (active: boolean) => void; paused?: boolean; speed?: number } = {}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState(false)
  const target = useRef({ x: 0, y: 0, energy: 0 })

  useEffect(() => {
    if (paused) return
    const node = canvas.current!
    const ctx = node.getContext("2d")
    if (!ctx) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const tau = 2 * Math.PI
    const palette = ["#55faff", "#4d8aff", "#7952ff", "#fb58ed", "#ff92db", "#6f68ff", "#55faff"]
    const ratio = node.width / 300
    ctx.setTransform(ratio, 0, 0, ratio, node.width / 2, node.height / 2)
    const light = ctx.createConicGradient(-0.7, 0, 0)
    palette.forEach((color, i) => light.addColorStop(i / 6, color))
    const points = Array.from({ length: 145 }, (_, i) => {
      const angle = (i / 144) * tau
      return { angle, x: Math.cos(angle), y: Math.sin(angle) }
    })
    let frame = 0,
      previous = 0,
      time = 1.8,
      x = 0,
      y = 0,
      power = 0,
      visible = false
    const draw = (now: number) => {
      frame = 0
      if (!visible || document.hidden) return
      if (!reduced.matches) frame = requestAnimationFrame(draw)
      if (now - previous < 30 && previous && !reduced.matches) return
      const delta = (Math.min(50, now - previous) * speed) / 1000
      previous = now
      const follow = reduced.matches ? 1 : 1 - Math.exp(-7 * delta)
      power += (target.current.energy - power) * follow
      x += (target.current.x - x) * follow
      y += (target.current.y - y) * follow
      time += delta * (0.7 + power * 1.4)
      ctx.setTransform(ratio, 0, 0, ratio, node.width / 2, node.height / 2)
      ctx.clearRect(-150, -150, 300, 300)
      ctx.globalCompositeOperation = "lighter"
      ctx.translate(x * 9, y * 9)
      ctx.rotate(time * 0.27)
      ctx.strokeStyle = light
      ctx.fillStyle = light
      // A closed, continuously deforming ribbon. Its folds accumulate light.
      for (let layer = 0; layer <= 30; layer++) {
        const u = layer / 30
        ctx.beginPath()
        for (const p of points) {
          const a = p.angle
          const wave =
            Math.sin(a * 3 - time + u * 3.7) * 9 +
            Math.cos(a * 2 + time * 1.6 - u * 4.2) * 8 +
            Math.sin(5 * a - time * 1.3 + u * 5) * 3.6
          const radius = 70 + u * 19 + wave * (1 + power * 0.38) + power * 5
          ctx.lineTo(p.x * radius, p.y * radius)
        }
        ctx.closePath()
        ctx.lineWidth = layer % 6 === 0 ? 1.2 : 0.64
        ctx.globalAlpha = layer % 6 === 0 ? 0.58 : 0.34
        ctx.stroke()
        if (layer % 6 === 0) {
          ctx.globalAlpha = 0.06
          ctx.lineWidth = 14
          ctx.stroke()
          ctx.lineWidth = 33
          ctx.globalAlpha = 0.028
          ctx.stroke()
        }
      }
      for (let i = 0; i < 340; i++) {
        const age = (i * 0.618 + time * 0.14) % 1
        const angle = i * 2.4 + age * 0.39
        const radius = 64 + age * age * (60 + power * 22) + 10 * Math.sin(i * 13)
        ctx.globalAlpha = Math.sin(age * Math.PI) * 0.85
        const size = i % 7 === 0 ? 1.6 : 0.85
        ctx.fillRect(Math.cos(angle) * radius, Math.sin(angle) * radius, size, size)
      }
    }
    function refresh() {
      cancelAnimationFrame(frame)
      previous = 0
      draw(performance.now())
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    observer.observe(node)
    reduced.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      reduced.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [paused, speed])
  return (
    <div
      className="fg-fluxorb"
      data-active={active}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        target.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        target.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      }}
      onPointerLeave={() => {
        target.current.x = 0
        target.current.y = 0
      }}
    >
      <button
        type="button"
        aria-label="Toggle pulse"
        aria-pressed={active}
        onClick={() => {
          target.current.energy = active ? 0 : 1
          setActive(!active)
          onChange?.(!active)
        }}
      >
        <canvas ref={canvas} width={480} height={480} aria-hidden="true" />
        <span>
          {[10, 23, 36, 19, 29, 15, 8].map((height, i) => (
            <i key={i} style={{ height, animationDelay: -i * 0.32 + "s" }} />
          ))}
        </span>
        {active && <b onAnimationEnd={(e) => (e.currentTarget.hidden = true)} />}
      </button>
      <style>{`
.fg-fluxorb {
  display:grid; place-items:center; width:100%; height:100%; min-height:180px; overflow:hidden; container-type:size;
  background:radial-gradient(circle at 62% 36%,#20204a80,transparent 50%), radial-gradient(circle at 36% 64%,#45144875,transparent 46%),#080817;
  & button {display:grid; place-items:center; position:relative; aspect-ratio:1; width:80cqmin; border-radius:100%; cursor:pointer; border:0; padding:0; background:radial-gradient(circle,var(--fg-accent,#06061b) 20%,#452bad44 53%,transparent 71%); color:white}
  & canvas {position:absolute; width:134%; height:134%; pointer-events:none; transition:scale calc(.55s / var(--fg-rate,1)) var(--fg-curve,cubic-bezier(.2,.9,.3,1.35))}
  & button:hover canvas {scale:1.07}
  & button:active canvas {scale:.85}
  & span {display:flex; gap:1.25cqmin; align-items:center; filter:drop-shadow(0 0 10px #8ebaff)}
  & i {background:white; width:1.5cqmin; border-radius:20px; animation:fluxBars calc(1.6s / var(--fg-rate,1)) ease-in-out infinite alternate}
  &[data-active=true] i {animation-duration:calc(.36s / var(--fg-rate,1))}
  & b {position:absolute; inset:20%;border:2px solid #9dcdff; border-radius:50%;animation:fluxBurst calc(.78s / var(--fg-rate,1)) ease-out both}
}
@keyframes fluxBars {0%{transform:scaleY(.5)} 65%{transform:scaleY(1.12)} 100%{transform:scaleY(.8)}}
@keyframes fluxBurst {from{opacity:.95;transform:scale(.4)}to{opacity:0;transform:scale(2.5)}}
@media(prefers-reduced-motion:reduce){.fg-fluxorb *{animation:none!important;transition:none!important} .fg-fluxorb b{display:none} .fg-fluxorb[data-active=true] i{background:#4dfaff}}
    `}</style>
    </div>
  )
}
