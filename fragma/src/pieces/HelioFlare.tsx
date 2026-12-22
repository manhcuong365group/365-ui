import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Sun, Flame } from "lucide-react"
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

  c.translate(0, 268)
  c.rotate(x * 0.24)
  c.globalCompositeOperation = "lighter"
  glow(0, 0, 456, "#d32b0899")
  for (let i = 0; i < 470; i++) {
    const a = r() * 2 - 1,
      R = 249 + r() * 12,
      L = r() ** 3 * 106 * (1 + m) + 8,
      b = a + 0.035 + L / 310
    const h = L * (0.78 + 0.19 * Math.sin(t * 1.4 + i) - y * 0.17)
    c.beginPath()
    c.moveTo(R * Math.sin(a), -R * Math.cos(a))
    c.bezierCurveTo(
      (R + h) * Math.sin(a - 0.08),
      -(R + h) * Math.cos(a),
      (R + h) * Math.sin(b + 0.07),
      -(R + h) * Math.cos(b),
      R * Math.sin(b),
      -R * Math.cos(b),
    )
    c.strokeStyle = i % 7 === 0 ? "#ffb65770" : "#ff410f59"
    c.lineWidth = r() * 1.7
    c.stroke()
  }
  c.globalCompositeOperation = "source-over"
  const g = c.createRadialGradient(0, 0, 95, 0, 0, 257)
  g.addColorStop(0, "#400509")
  g.addColorStop(0.78, "#e13706")
  g.addColorStop(0.96, "#ff970d")
  g.addColorStop(1, "#fff7a2")
  c.fillStyle = g
  c.beginPath()
  c.arc(0, 0, 257, 0, 7)
  c.fill()
  for (let i = 0; i < 8200; i++) {
    const a = r() * 2.9 - 1.45,
      R = 257 - r() ** 1.6 * 211
    c.fillStyle = i % 2 ? "#ffde6775" : "#8a0a0138"
    c.fillRect(R * Math.sin(a + t * 0.02), -R * Math.cos(a + t * 0.02), r() * 4 + 1, r() * 3)
  }
  c.globalCompositeOperation = "lighter"
  glow(-82, -248, 60 + 90 * m, "#ff9a2f")
}
export default function HelioFlare({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-helioflare">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div>
            <span className="tiny row">
              <Sun />
              HELIOS　/　Hα
            </span>
            <strong>Solar limb</strong>
          </div>
          <div className="spread">
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Flame />
              {active ? "Calm" : "Ignite"}
            </button>
            <b className="tiny">656.3 nm</b>
          </div>
        </div>
      </div>
      <style>{`
.fg-helioflare {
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
 & .scene{background:#150505}& .spread{color:white;text-shadow:0 1px 6px #421700}& .pill{background:#24050099}
}
@media(prefers-reduced-motion:reduce){.fg-helioflare *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
