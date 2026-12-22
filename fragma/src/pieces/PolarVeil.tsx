import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Waves, Palette } from "lucide-react"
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

  c.globalCompositeOperation = "lighter"
  for (let i = 0; i < 480; i++) {
    const q = i / 480,
      X = (q - 0.5) * 830,
      A = X * 0.018 + t * 0.6 + x * 4
    const Y = 12 + Math.cos(A + Math.sin(A * 0.52) * 2) * 42 + Math.sin(A * 2.5) * 13 + y * 38
    const H = 170 + Math.cos(A * 0.55) * 66
    const g = c.createLinearGradient(X, Y, X, Y - H)
    const hue = 155 + Math.sin(A * 0.6) * 24 + m * 118
    g.addColorStop(0, "transparent")
    g.addColorStop(0.11, "hsla(" + hue + ",100%,61%,.32)")
    g.addColorStop(0.36, "hsla(" + (hue + 13) + ",100%,52%,.22)")
    g.addColorStop(1, "hsla(" + (hue + 78) + ",100%,60%,0)")
    c.fillStyle = g
    c.globalAlpha = 0.38 + r() * 0.56
    c.save()
    c.transform(1, 0, -0.26, 1, 0, 0)
    c.fillRect(X, Y - H, 6, H)
    c.restore()
  }
  c.globalAlpha = 1
  c.globalCompositeOperation = "source-over"
  for (let j = 0; j < 3; j++) {
    c.fillStyle = ["#243655", "#11203a", "#070e1b"][j]
    c.beginPath()
    c.moveTo(-800, 103)
    for (let i = -800; i <= 800; i += 3)
      c.lineTo(
        i,
        78 +
          j * 14 -
          Math.abs(Math.sin(i * 0.012 + j)) * (25 + Math.abs(i) * 0.117) -
          r() * 7 -
          Math.sin(i * 0.084) * 5,
      )
    c.lineTo(800, 103)
    c.fill()
  }
  const s = c.getTransform().a
  for (let i = 0; i < 120; i++) {
    c.globalAlpha = 0.52 - i / 245
    c.drawImage(
      c.canvas,
      0,
      c.canvas.height / 2 + (98 - i * 1.6) * s,
      c.canvas.width,
      2 * s,
      -c.canvas.width / 2 / s + Math.sin(i * 2 + t * 3) * i * 0.09,
      102 + i,
      c.canvas.width / s,
      1.4,
    )
  }
}
export default function PolarVeil({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-polarveil">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="row tiny">
            <Waves /> Arctic / 68° N
          </div>
          <div className="spread">
            <strong>{active ? "Violet hour" : "Polar night"}</strong>
            <button
              className="pill"
              aria-label="Change aurora"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Palette />
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-polarveil {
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
 & .scene{background:linear-gradient(#08091d,#0b213d 70%,#050a14)}& strong{font:italic 2.1em Georgia!important}
}
@media(prefers-reduced-motion:reduce){.fg-polarveil *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
