import { useEffect, useRef, useState } from "react"
import { Globe2 } from "lucide-react"

const landscape = "/images/1464822759023-fed622ff2c3b.webp"
export default function LumenClock() {
  const [city, choose] = useState(0),
    [now, tick] = useState(() => new Date())
  const canvas = useRef<HTMLCanvasElement>(null)
  const cities = ["Hà Nội", "Paris", "New York"]
  const timeZone = ["Asia/Ho_Chi_Minh", "Europe/Paris", "America/New_York"][city]
  const time = now.toLocaleTimeString("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
  const date = now.toLocaleDateString("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
  })
  useEffect(() => {
    let timer = 0
    function refresh() {
      const date = new Date()
      tick(date)
      timer = window.setTimeout(refresh, 60000 - (date.getTime() % 60000))
    }
    refresh()
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d", { willReadFrequently: true })!
    const img = new Image()
    img.crossOrigin = "anonymous"
    let inView = false
    function render() {
      if (!img.naturalWidth || !inView) return
      const factor = Math.min(2, 1120 / Math.max(el.clientWidth, el.clientHeight))
      const w = (el.width = Math.max(1, Math.round(el.clientWidth * factor)))
      const h = (el.height = Math.max(1, Math.round(el.clientHeight * factor)))
      const scale = Math.max(w / img.width, h / img.height)
      ctx.drawImage(
        img,
        (w - img.width * scale) / 2,
        (h - img.height * scale) / 2,
        img.width * scale,
        img.height * scale,
      )
      const photo = ctx.getImageData(0, 0, w, h)
      const font = Math.min(w * 0.336, h * 0.59)
      function print() {
        ctx.font = "750 " + font + "px Arial,sans-serif"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.letterSpacing = -font * 0.05 + "px"
        ctx.fillStyle = "#fff"
        ctx.fillText(time, w * 0.49, h * 0.51, w * 0.89)
      }
      ctx.clearRect(0, 0, w, h)
      print()
      const mask = ctx.getImageData(0, 0, w, h)
      ctx.clearRect(0, 0, w, h)
      const blur = Math.max(2, font * 0.02)
      ctx.filter = "blur(" + blur + "px)"
      print()
      ctx.filter = "none"
      const height = ctx.getImageData(0, 0, w, h).data
      // Use the gradient of a softened glyph as a normal field for the glass.
      for (let y = 1; y < h - 1; y++)
        for (let x = 1; x < w - 1; x++) {
          const i = 4 * (y * w + x)
          if (!mask.data[i + 3]) continue
          const nx = ((height[i + 7] - height[i - 1]) * blur) / 200
          const ny = ((height[i + 4 * w + 3] - height[i - 4 * w + 3]) * blur) / 200
          const sx = Math.min(w - 1, Math.max(0, Math.round(x + nx * font * 0.16)))
          const sy = Math.min(h - 1, Math.max(0, Math.round(y + ny * font * 0.16 + font * 0.065)))
          const light = 128 * Math.max(0, nx * 0.53 + ny) + 72 * Math.max(0, -ny - nx * 0.35)
          for (let c = 0; c < 3; c++)
            mask.data[i + c] = photo.data[4 * (sy * w + sx) + c] * 0.78 + 70 + light
        }
      ctx.putImageData(mask, 0, 0)
      el.dataset.ready = "true"
    }
    img.onload = render
    img.src = landscape
    const observer = new ResizeObserver(render)
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      render()
    })
    observer.observe(el)
    view.observe(el)
    return () => {
      img.onload = null
      observer.disconnect()
      view.disconnect()
    }
  }, [time])
  return (
    <div className="fg-lumenclock">
      <button
        type="button"
        onClick={() => choose((city + 1) % 3)}
        aria-label={"Change city, " + cities[city] + " " + time}
      >
        <strong>{date}</strong>
        <canvas ref={canvas} aria-hidden="true" />
        <b>{time}</b>
        <small>
          <Globe2 size={13} />
          {cities[city]}
        </small>
      </button>
      <style>{`
.fg-lumenclock{
position:relative;isolation:isolate;display:grid;place-items:center;overflow:hidden;container-type:size;width:100%;height:100%;min-height:180px;font:500 14px/1.35 "Inter Variable",system-ui,sans-serif;color:#fff;
& *{box-sizing:border-box}& button,& input{font:inherit;color:inherit;border:0;background:none;padding:0}& button{cursor:pointer;display:flex;align-items:center;justify-content:center}& button:focus-visible,& input:focus-visible{outline:2px solid #3885ff;outline-offset:2px}

 background:linear-gradient(#06173050,#172b4426 52%,#03162d80),url("/images/1464822759023-fed622ff2c3b.webp") center/cover;
 & button{position:absolute;inset:0;width:100%;height:100%;flex-direction:column;justify-content:space-between;padding:clamp(22px,14cqh,23cqw) 0 clamp(16px,10cqh,18cqw);text-shadow:0 1px 5px #00183a88}
 & button:focus-visible{outline-offset:-4px}
 & canvas,& b{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 & canvas{filter:drop-shadow(0 5px 5px #0315364d);transition:scale .34s}
 & button:active canvas{scale:.96}
 & canvas[data-ready]+b{display:none}
 & b{display:grid;place-items:center;font:bold min(33cqw,60cqh) Arial;letter-spacing:-.07em;color:#fffe}
 & strong{font-weight:560;font-size:clamp(14px,4.6cqw,28px);letter-spacing:-.03em}
 & small{display:flex;align-items:center;gap:6px;background:#0b1b3470;backdrop-filter:blur(14px);font-size:12px;padding:6px 14px;border-radius:30px;box-shadow:inset 0 .8px .6px #fffa}

}

@media(prefers-reduced-motion:reduce){.fg-lumenclock *,.fg-lumenclock *::before,.fg-lumenclock *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`}</style>
    </div>
  )
}
