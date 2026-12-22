import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Axis3d } from "lucide-react"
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

  c.rotate(-0.37 + m * 0.68 + x * 0.2)
  glow(0, 0, 195, "#b68c7250")
  for (let j = 0; j < 2; j++) {
    if (j) {
      c.save()
      c.beginPath()
      c.arc(0, 0, 102, 0, 7)
      c.clip()
      for (let i = -103; i <= 103; i++) {
        const b = Math.sin(i * 0.22) + 0.3 * Math.sin(i * 0.78 + t * 0.3) + r() * 0.42
        c.fillStyle = "hsl(" + (29 + 6 * b) + ",52%," + (63 + b * 12) + "%)"
        c.fillRect(-108, i, 220, 1.3)
      }
      const g = c.createRadialGradient(-73, -63, 8, -67, -42, 175)
      g.addColorStop(0, "#fff6d5a0")
      g.addColorStop(0.44, "#ac6b4f22")
      g.addColorStop(0.78, "#150f1acf")
      g.addColorStop(1, "#0e0a15")
      c.fillStyle = g
      c.fillRect(-110, -110, 220, 220)
      c.restore()
    }
    for (let i = 0; i < 144; i++) {
      const R = 128 + i * 0.76
      if ((R > 179 && R < 189) || (R > 215 && R < 218)) continue
      c.beginPath()
      c.ellipse(
        0,
        0,
        R,
        R * (0.16 + 0.08 * m + y * 0.14),
        0,
        j ? 0 : Math.PI,
        j ? Math.PI : Math.PI * 2,
      )
      c.strokeStyle = "rgba(245,215,180," + (0.13 + r() * 0.44) + ")"
      c.lineWidth = 0.65 + r()
      c.stroke()
    }
  }
  const a = t * 0.22 + 1.35
  glow(241 * Math.cos(a), 151 * Math.sin(a), 18, "#fbcda455")
  c.fillStyle = "#e4c8a0"
  c.beginPath()
  c.arc(241 * Math.cos(a), 151 * Math.sin(a), 6, 0, 7)
  c.fill()
}
export default function RingWorld({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-ringworld">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="tiny">EXOPLANETS　/　VI</div>
          <div className="spread">
            <strong>Aurelia</strong>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Axis3d />
              Tilt rings
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-ringworld {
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
 & .scene{background:linear-gradient(120deg,#152431,#04060f 80%)}& .hud strong{font:normal 2.35em Georgia}
}
@media(prefers-reduced-motion:reduce){.fg-ringworld *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
