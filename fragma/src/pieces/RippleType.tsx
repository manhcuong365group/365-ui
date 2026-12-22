import { useState, useRef, useEffect } from "react"
import { Waves, RefreshCw } from "lucide-react"
import { Optic } from "../fx/Optic"

export default function RippleType({
  paused = false,
  speed = 1,
  bend = 32,
}: { paused?: boolean; speed?: number; bend?: number } = {}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [scene, change] = useState(0)
  const drop = useRef<(x: number, y: number) => void>(() => {})
  const photo = scene
    ? "/images/1470770841072-f978cf4d019e.webp"
    : "/images/1507525428034-b723cf961d3e.webp"
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d", { willReadFrequently: true })!
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const image = new Image()
    let w = 0,
      h = 0,
      now = new Float32Array(0),
      last = now,
      frame = 0,
      visible = false,
      time = 0,
      remaining = 0
    let input: Uint8ClampedArray, out: ImageData
    function paint() {
      const a = out.data
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const j = y * w + x,
            i = j * 4,
            dx = now[j + 1] - now[j - 1],
            dy = now[j + w] - now[j - w]
          const sample =
            4 *
            (Math.min(h - 1, Math.max(0, Math.round(y + dy))) * w +
              Math.min(w - 1, Math.max(0, Math.round(x + dx))))
          const specular = (dx + dy) * 2.8 + Math.max(0, dx - dy) ** 2 * 0.12
          for (let c = 0; c < 3; c++) a[i + c] = input[sample + c] + specular
        }
      ctx.putImageData(out, 0, 0)
    }
    function tick(t: number) {
      frame = 0
      if (!visible || paused || still.matches || !w) return
      const step = 1000 / (48 * speed)
      if (t - time >= step) {
        const count = Math.min(3, Math.floor((t - time) / step))
        time = t - ((t - time) % step)
        for (let k = 0; k < count; k++) {
          // Two time slices of the damped wave equation, edges held flat.
          for (let y = 1; y < h - 1; y++)
            for (let i = y * w + 1; i < (y + 1) * w - 1; i++)
              last[i] =
                ((now[i - 1] + now[i + 1] + now[i - w] + now[i + w]) * 0.5 - last[i]) * 0.992
          const tmp = last
          last = now
          now = tmp
          remaining--
        }
        paint()
      }
      if (remaining > 0) frame = requestAnimationFrame(tick)
      else ctx.putImageData(new ImageData(new Uint8ClampedArray(input), w, h), 0, 0)
    }
    function splash(u: number, v: number) {
      if (!w || !visible) return
      const x = Math.round(u * w),
        y = Math.round(v * h)
      for (let b = Math.max(1, y - 13); b < Math.min(h - 1, y + 14); b++)
        for (let a = Math.max(1, x - 13); a < Math.min(w - 1, x + 14); a++) {
          const d = Math.hypot(a - x, b - y)
          if (d < 13)
            now[b * w + a] = Math.min(120, now[b * w + a] + (1 + Math.cos((Math.PI * d) / 13)) * 20)
        }
      if (still.matches) {
        paint()
        now.fill(0)
        return
      }
      remaining = 225
      if (!frame && !paused) frame = requestAnimationFrame(tick)
    }
    drop.current = splash
    function draw() {
      if (!visible || el.clientWidth === 0 || el.clientHeight === 0) return
      const scale = Math.min(1.5, 610 / el.clientWidth, 460 / el.clientHeight)
      w = el.width = Math.max(2, Math.round(el.clientWidth * scale))
      h = el.height = Math.max(2, Math.round(el.clientHeight * scale))
      now = new Float32Array(w * h)
      last = new Float32Array(w * h)
      ctx.fillStyle = scene ? "#28401f" : "#086485"
      ctx.fillRect(0, 0, w, h)
      if (image.naturalWidth) {
        const k = Math.max(w / image.width, h / image.height),
          iw = image.width * k,
          ih = image.height * k
        ctx.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih)
      }
      ctx.fillStyle = scene ? "#08191261" : "#033b5061"
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = "#fffef8"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.font = "italic " + Math.min(w * 0.37, h * 0.58) + "px Georgia,serif"
      ctx.fillText(scene ? "Still" : "Aqua", w * 0.49, h * 0.47)
      out = ctx.getImageData(0, 0, w, h)
      input = out.data.slice()
      if (!still.matches) {
        splash(0.3, 0.51)
        splash(0.72, 0.36)
      }
    }
    image.crossOrigin = "anonymous"
    image.onload = draw
    image.src = photo
    const resize = new ResizeObserver(draw)
    resize.observe(el)
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !paused) draw()
    })
    watch.observe(el)
    still.addEventListener("change", draw)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      watch.disconnect()
      image.onload = null
      still.removeEventListener("change", draw)
    }
  }, [scene, photo, paused, speed])
  function hit(e: React.PointerEvent) {
    const r = e.currentTarget.getBoundingClientRect()
    drop.current((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
  }

  return (
    <div className="fg-rippletype">
      <section>
        <button
          type="button"
          className="pond"
          aria-label="Drop a ripple"
          onPointerDown={hit}
          onPointerMove={(e) => {
            if (e.buttons) hit(e)
          }}
          onClick={(e) => {
            if (!e.detail) drop.current(0.5, 0.5)
          }}
        >
          <canvas ref={canvas} />
        </button>
        <div>
          <Waves /> WATER STUDIES <b>0{scene + 1} / 02</b>
        </div>
        <button
          type="button"
          className="swap"
          aria-label="Switch water poster"
          onClick={() => change(1 - scene)}
        >
          <Optic power={bend} tint="#102c4252" />
          <RefreshCw />
          {scene ? "Still" : "Aqua"}
        </button>
      </section>
      <style>{`
.fg-rippletype {
  position: relative;
  display: grid;
  place-items: center;
  isolation: isolate;
  overflow: hidden;
  container-type: size;
  width: 100%;
  height: 100%;
  min-height: 180px;
  color: #fff;
  font:
    500 14px/1.3 "Inter Variable",
    system-ui,
    sans-serif;
  & * {
    box-sizing: border-box;
  }
  & button,
  & input {
    font: inherit;
    color: inherit;
    border: none;
    background: none;
    padding: 0;
    min-width: 0;
  }
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    gap: 0.5em;
    transition:
      transform calc(0.28s / var(--fg-rate,1)),
      background-color 0.22s,
      color 0.22s;
  }
  & button:active {
    transform: scale(0.96);
  }
  & button:disabled {
    cursor: default;
    opacity: 0.48;
  }
  & :focus-visible {
    outline: 2px solid #438dff;
    outline-offset: 2px;
  }
  & svg.lucide {
    width: 1.35em;
    height: 1.35em;
    flex: none;
  }
  & > section {
    position: relative;
    font-size: clamp(9px, min(3.35cqw, 5cqh), 22px);
  }
  background: #14596d;
  & section,
  & canvas,
  & .pond {
    width: 100%;
    height: 100%;
  }
  & .pond {
    position: absolute;
    inset: 0;
    touch-action: none;
    cursor: crosshair;
  }
  & .pond:active {
    transform: none;
  }
  & .pond:focus-visible {
    outline-offset: -5px;
  }
  & section > div {
    position: absolute;
    top: 9%;
    left: 7%;
    right: 7%;
    display: flex;
    align-items: center;
    gap: 0.8em;
    font-size: 0.78em;
    letter-spacing: 0.2em;
    pointer-events: none;
  }
  & b {
    margin-left: auto;
  }
  & .swap {
    position: absolute;
    bottom: 10%;
    left: 50%;
    translate: -50%;
    border-radius: 50px;
    padding: 0.65em 1.2em;
    isolation: isolate;
    font-size: 0.9em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fg-rippletype *,
  .fg-rippletype *::before,
  .fg-rippletype *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
`}</style>
    </div>
  )
}
