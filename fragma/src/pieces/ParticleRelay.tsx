import { useState, useRef, useEffect } from "react"
import { Play, Pause } from "lucide-react"

function useFrames(
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  paused: boolean,
  speed: number,
) {
  const ref = useRef<HTMLCanvasElement>(null)
  const latest = useRef(draw)
  const time = useRef(0)
  const wake = useRef(() => {})
  useEffect(() => {
    latest.current = draw
    wake.current()
  }, [draw])
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion:reduce)")
    let frame = 0,
      last = 0,
      visible = false
    function tick(now: number) {
      if (!visible || document.hidden || paused) return
      if (!reduce.matches) frame = requestAnimationFrame(tick)
      if (last && now - last < 31) return
      if (last && !reduce.matches) time.current += Math.min(0.07, (now - last) / 1000) * speed
      last = now
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      latest.current(ctx, canvas.width, canvas.height, time.current)
      ctx.restore()
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = 0
      tick(performance.now())
    }
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      refresh()
    })
    const resize = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect
      const scale = Math.min(2, 1280 / Math.max(width, height, 1))
      canvas.width = Math.max(1, Math.round(width * scale))
      canvas.height = Math.max(1, Math.round(height * scale))
      refresh()
    })
    wake.current = refresh
    observer.observe(canvas)
    resize.observe(canvas)
    reduce.addEventListener("change", refresh)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      reduce.removeEventListener("change", refresh)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [paused, speed])
  return ref
}
export default function ParticleRelay({
  paused = false,
  speed = 1,
}: { paused?: boolean; speed?: number } = {}) {
  const [stage, select] = useState(0),
    [auto, cycle] = useState(false)
  useEffect(() => {
    if (!auto || paused) return
    const timer = setTimeout(() => {
      if (stage === 3) cycle(false)
      else select(stage + 1)
    }, 2350 / speed)
    return () => clearTimeout(timer)
  }, [auto, stage, speed, paused])
  const points = useRef(new Float32Array(840 * 2))
  const state = useRef({ t: -1 })
  const labels = ["Koi", "Tide", "Shell", "Lotus"]
  const ref = useFrames(
    (ctx, w, h, t) => {
      const { cos, sin, PI } = Math
      const m = state.current

      const dt = m.t < 0 ? 0 : t - m.t
      const smooth =
        m.t < 0 || (dt === 0 && matchMedia("(prefers-reduced-motion:reduce)").matches)
          ? 1
          : 1 - Math.exp(-Math.min(dt, 0.08) * 6)
      m.t = t
      const s = Math.min(w / 340, h / 186)
      ctx.translate(w / 2, h / 2)
      ctx.scale(s, s)

      const ink = ["#c33b1a", "#00667c", "#573b86", "#a8004c"][stage]
      for (let i = 0; i < 840; i++) {
        const u = (i % 42) / 41,
          v = Math.floor(i / 42) / 19
        const a = u * PI * 2,
          b = v * 2 - 1
        let x = 0,
          y = 0
        if (stage === 0) {
          // Twenty contours travel through the body and fan into a forked tail.
          const taper =
            u < 0.75 ? Math.pow(Math.sin((u * PI) / 0.75), 0.73) * 37 + 2 : (u - 0.75) * 158 + 2
          x = 104 - u * 204 + Math.abs(b) * Math.max(0, u - 0.74) * -55
          y = taper * b + Math.sin(u * 7 - t * 2) * u * 18
          if (i >= 756) {
            const f = ((i - 756) % 42) / 42
            x = 53 - 57 * f
            y = (i >= 798 ? 1 : -1) * (14 + 31 * Math.sin(f * 2.35)) + Math.sin(t * 2) * 4
          }
        } else if (stage === 1) {
          x = (u - 0.5) * 250
          y = b * 33 + Math.sin(a * 1.4 + t + v * 2) * 23 + Math.cos(a * 3 - t * 1.8) * 9
        } else if (stage === 2) {
          const phi = u * PI * 5 + t * 0.4 + v * 0.08
          const r = (6 + v * 19) * Math.exp(u * 1.31)
          x = r * Math.cos(phi)
          y = r * Math.sin(phi) * 0.88
        } else {
          const angle = Math.floor(i / 42) * PI * 0.1 + t * 0.13
          const len = (v < 0.5 ? 72 : 55) + Math.sin(angle * 3 + t) * 12
          const l = len * Math.sin(u * PI)
          x = l * cos(angle) + sin(a) * 16 * sin(angle)
          y = l * sin(angle) - sin(a) * 16 * cos(angle)
        }
        const px = i * 2,
          p = points.current
        p[px] += (x - p[px]) * smooth
        p[px + 1] += (y - p[px + 1]) * smooth
        ctx.fillStyle = i % 7 === 0 ? "#d58917" : ink
        ctx.globalAlpha = 0.7 + 0.29 * sin(2 * v + t * 1.5)
        ctx.beginPath()
        ctx.arc(p[px], p[px + 1], 1.28 + 0.68 * cos(a + t + v), 0, PI * 2)
        ctx.fill()
      }
    },
    paused,
    speed,
  )
  return (
    <div className="fg-particlerelay">
      <small>FRAGMA &nbsp; / &nbsp; DOT STUDIES &nbsp; 0{stage + 1}</small>
      <canvas ref={ref} aria-hidden="true" />
      <nav aria-label="Particle stages">
        {labels.map((name, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={stage === i}
            onClick={() => {
              cycle(false)
              select(i)
            }}
          >
            {name}
          </button>
        ))}
        <button
          type="button"
          aria-label={auto ? "Pause sequence" : "Run sequence"}
          onClick={() => {
            if (!auto && stage === 3) select(0)
            cycle(!auto)
          }}
        >
          {auto ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </nav>

      <style>{`
.fg-particlerelay {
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

  background:
    radial-gradient(#55402e16 0.6px, transparent 0.8px) 0 0/6px 6px,
    #f9efdc;
  color: #321f16;
  & small {
    position: absolute;
    top: 6%;
    letter-spacing: 0.12em;
    font: 600 clamp(9px, 2.55cqw, 16px) monospace;
  }
  & canvas {
    width: 100%;
    height: 68%;
    position: absolute;
    top: 10%;
    pointer-events: none;
  }
  & nav {
    display: flex;
    align-items: center;
    position: absolute;
    bottom: 6%;
    gap: 0.3em;
    font-size: clamp(10px, 3.23cqw, 20px);
  }
  & button {
    height: 2.7em;
    min-width: 4.25em;
    border-bottom: 2px solid transparent;
  }
  & button[aria-pressed="true"] {
    border-color: #b33b23;
    color: #b33b23;
    font-weight: 750;
  }
  & button:last-child {
    min-width: 2.8em;
    border-radius: 50%;
    background: #29211c;
    color: #fff;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-particlerelay *,
  .fg-particlerelay *::before,
  .fg-particlerelay *::after {
    animation: none !important;
    transition: none !important;
  }
}
`}</style>
    </div>
  )
}
