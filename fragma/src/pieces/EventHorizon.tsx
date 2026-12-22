import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Aperture, Scan } from "lucide-react"
function paint({ c, t, mix: m, x, y, random: r, glow }: SkyFrame) {
  for (let i = 0; i < 530; i++) {
    const a = r() * 920 - 460,
      b = r() * 660 - 330,
      k = r() ** 5
    c.fillStyle = "rgba(228,239,255," + (0.2 + k * (0.56 + 0.24 * Math.cos(i + t * 2))) + ")"
    c.fillRect(a + x * k * 6, b + y * k * 5, 0.6 + k * 1.6, 0.6 + k * 1.6)
    if (i % 51 === 0) {
      c.fillRect(a - 3, b, 7, 0.6)
      c.fillRect(a, b - 3, 0.6, 7)
      glow(a, b, 9, "#89bdff55")
    }
  }

  c.rotate(-0.22 + m * 0.39 + x * 0.25)
  c.globalCompositeOperation = "lighter"
  glow(0, 0, 218, "#d83b1260")
  c.save()
  c.scale(1, 0.17)
  glow(0, 0, 420, "#ff793ea0")
  c.restore()
  const core = 78 + m * 9
  const pitch = 0.112 + y * 0.064 + 0.05 * m
  const pi = Math.PI
  const angle = 0.66
  const sin = Math.sin(angle),
    cos = Math.cos(angle)
  const threads = Array.from({ length: 142 }, (_, i) => {
    const q = ((i + r()) / 142) ** 1.65
    const radius = core + 5 + 44 * q
    const span = core + 36 + 246 * q
    const h = span * pitch
    const bright = r()
    return { q, radius, span, h, bright, phase: r() * 600, width: 0.45 + 1.08 * r() }
  })
  for (const front of [false, true]) {
    if (front) {
      c.globalCompositeOperation = "source-over"
      c.fillStyle = "#040207"
      c.beginPath()
      c.arc(0, 0, core, 0, 2 * pi)
      c.fill()
      c.globalCompositeOperation = "lighter"
      c.shadowColor = "#ff5b12"
      c.shadowBlur = 12
      for (let i = 0; i < 4; i++) {
        c.beginPath()
        c.arc(0, 0, core + i * 0.82, 0, 2 * pi)
        c.strokeStyle = i === 0 ? "#fff5d4" : "#ff7a2038"
        c.lineWidth = 1.45
        c.stroke()
      }
      c.shadowBlur = 0
    }
    for (const { q, radius, span, h, bright, phase, width } of threads) {
      c.beginPath()
      if (front) {
        c.ellipse(0, 0, span, h, 0, 0, pi)
      } else {
        // Exact concentric crown. Match the slopes of the ellipse and circle
        // at both ends of each mirrored cubic so tilting never kinks the rim.
        const u = radius * cos,
          v = radius * sin
        const join = Math.min(0.94 * span, 1.5 * radius)
        const alpha = Math.acos(join / span)
        const edge = h * Math.sin(alpha)
        const dx = (join - u) * 0.37
        const dv = (dx * cos) / sin
        const dy = (dx * pitch) / Math.tan(alpha)
        c.ellipse(0, 0, span, h, 0, pi, pi + alpha)
        c.bezierCurveTo(-join + dx, -edge - dy, -u - dx, -v + dv, -u, -v)
        c.arc(0, 0, radius, pi + angle, 2 * pi - angle)
        c.bezierCurveTo(u + dx, -v + dv, join - dx, -edge - dy, join, -edge)
        c.ellipse(0, 0, span, h, 0, 2 * pi - alpha, 2 * pi)
      }
      c.lineWidth = width
      c.strokeStyle = bright > 0.85 ? "#ffe596" : bright > 0.52 ? "#ff9135" : "#ff4e19"
      c.globalAlpha = (0.13 + 0.17 * bright) * (1 - 0.4 * q) * (front ? 0.88 : 1)
      c.stroke()
      // Filaments travel along the same path as the light they emit.
      if (bright > 0.42) {
        c.setLineDash([2 + bright * 5, 18 + q * 29, 1, 32])
        c.lineDashOffset = phase - t * (96 - 65 * q)
        c.globalAlpha = 0.43 * (1 - 0.48 * q)
        c.stroke()
        c.setLineDash([])
      }
    }
    c.globalAlpha = 1
  }
  glow(-core - 12, 4, 64, "#ff9c557f")
}
export default function EventHorizon({ paused, speed }: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-eventhorizon">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="row tiny">
            <Aperture />
            Observatory　/　01
          </div>
          <div className="spread">
            <div>
              <small className="tiny">GRAVITY STUDY</small>
              <br />
              <strong>Event horizon</strong>
            </div>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Scan />
              {active ? "Release" : "Lens shift"}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-eventhorizon {
  position:relative;width:100%;height:100%;container-type:size;isolation:isolate;overflow:hidden;
  & *, & *::before, & *::after{box-sizing:border-box}
  & .scene{position:absolute;inset:0;overflow:auto;scrollbar-width:thin;display:grid;place-items:center;font:500 min(3.1cqw,4.6cqh,24px)/1.32 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.02em}
  & button,& input,& textarea{font:inherit;color:inherit;letter-spacing:inherit;border:0;padding:0;background:none;min-width:0}
  & button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.48em;transition:background calc(.22s / var(--fg-rate,1)),transform calc(.22s / var(--fg-rate,1))}
  & button:hover{filter:brightness(1.1)}
  & button:active{transform:scale(.96)}
  & button:disabled{opacity:.55;cursor:default}
  & :focus-visible{outline:2px solid #669dff;outline-offset:2px}
  & svg.lucide{width:1.28em;height:1.28em;flex:none}
  & .row{display:flex;align-items:center;gap:.6em}
  & .spread{display:flex;align-items:center;justify-content:space-between;gap:.6em}
  & .tiny{font:600 .74em/1.25 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}

 & .scene{background:#05060e;color:white;overflow:hidden}
 & .hud{position:absolute;inset:1.45em;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between}
 & .hud button{pointer-events:auto}
 & .pill{padding:.68em 1.02em;border:1px solid #ffffff4d;background:#ffffff12;border-radius:2em;backdrop-filter:blur(12px);font-size:.88em}
 & .hud strong{font-size:1.6em;font-weight:550;letter-spacing:-.055em}
 & .tiny{color:#ffd4ae}& strong{font-family:Georgia,serif;font-style:italic}
}
@media(prefers-reduced-motion:reduce){.fg-eventhorizon *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
