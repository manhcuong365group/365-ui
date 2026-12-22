import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Focus } from "lucide-react"
function paint({ c, t, mix: m, x, y, random: r, glow }: SkyFrame) {
  c.globalCompositeOperation = "lighter"
  const focus = 59 + 90 * x,
    F = y * 104
  for (let i = 0; i < 164; i++) {
    const k = i / 164 - 0.5,
      Y = k * 302
    const target = F + m * Y * 0.72 + Math.sin(t * 2 + i * 0.15) * 1.2
    const angle = (target - Y) / (focus + 95)
    c.beginPath()
    c.moveTo(-620, Y)
    c.lineTo(-95, Y)
    c.lineTo(focus, target)
    c.lineTo(620, target + (620 - focus) * angle)
    c.strokeStyle = "hsla(" + (188 + 47 * k + 116 * m) + ",100%,55%," + (0.18 + r() * 0.28) + ")"
    c.lineWidth = 0.55 + r() * 0.6
    c.stroke()
    const X = ((i * 79 + t * 164) % 800) - 420
    c.fillStyle = "#e2ffff99"
    c.fillRect(X, X < -95 ? Y : target + (X - focus) * angle, 3, 1)
  }
  for (let i = 0; i < 28; i++) {
    c.beginPath()
    c.ellipse(-95, 0, 6 + i, 156, 0, 0, 7)
    c.strokeStyle = i === 27 ? "#d5ffff" : "#39ccff15"
    c.stroke()
  }
  glow(focus, F, 106, m > 0.5 ? "#ff51da35" : "#14dfff94")
  glow(focus, F, 32, m > 0.5 ? "#ffaad455" : "#dcffff")
}
export default function FocalPoint({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-focalpoint">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="tiny">OPTICAL BENCH　/　F.08</div>
          <div className="spread">
            <strong>{active ? "Diffuse" : "Converge"}</strong>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Focus />
              Adjust focus
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-focalpoint {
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
 & .tiny{color:#a1f9fc}& .hud strong{letter-spacing:-.06em}
}
@media(prefers-reduced-motion:reduce){.fg-focalpoint *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
