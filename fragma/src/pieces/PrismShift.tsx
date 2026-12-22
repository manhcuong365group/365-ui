import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Triangle, Combine } from "lucide-react"
function paint({ c, t, mix: m, x, y, random: r, glow }: SkyFrame) {
  c.rotate(0.05 + x * 0.18)
  c.globalCompositeOperation = "lighter"
  glow(0, 0, 198, "#333d8b36")
  const Y = y * 86
  for (let i = 0; i < 95; i++) {
    const k = i / 94
    c.beginPath()
    c.moveTo(-550, 90 + Y * 3 + (i % 5))
    c.lineTo(-62, 9 + Y * 0.46 + k * 4)
    c.lineTo(54, -15 + k * 24 + Y * 0.22)
    const end = -52 + (k - 0.5) * 220
    c.lineTo(218, end * (1 - m) - 14 * m)
    c.lineTo(560, end * 2.8 * (1 - m) - 14 * m)
    c.lineWidth = i % 7 === 0 ? 2.7 : 1.4
    const grad = c.createLinearGradient(-110, 0, 230, 0)
    grad.addColorStop(0, "#d8e9ff14")
    grad.addColorStop(0.45, "hsla(" + (270 - k * 270) + ",100%,57%,.22)")
    grad.addColorStop(
      1,
      "hsla(" + (270 - k * 270) + ",100%,58%," + (0.48 + 0.22 * Math.sin(i * 0.5 + t * 3)) + ")",
    )
    c.strokeStyle = grad
    c.stroke()
  }
  c.globalCompositeOperation = "source-over"
  for (let i = 0; i < 10; i++) {
    const g = c.createLinearGradient(-95, 0, 100, 60)
    g.addColorStop(0, "#ccedff20")
    g.addColorStop(0.36, "#b3ceff04")
    g.addColorStop(0.56, "#7879db15")
    g.addColorStop(1, "#b6caff03")
    c.fillStyle = g
    c.strokeStyle = i === 0 ? "#f4ffff" : "#cfedff32"
    c.lineWidth = i === 0 ? 1.9 : 0.7
    c.beginPath()
    c.moveTo(-9 + i * 2, -109 + i)
    c.lineTo(106 + i * 1.2, 88 - i * 0.5)
    c.lineTo(-120 + i * 2, 88 - i * 0.5)
    c.closePath()
    c.fill()
    c.stroke()
  }
  c.globalCompositeOperation = "lighter"
  glow(-62, 9 + Y * 0.46, 39, "#d0f8ffb0")
  glow(63, -4 + Y * 0.22, 45, "#e7f7ff8f")
  glow(-9, -106, 16, "#dcfcfff0")
}
export default function PrismShift({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-prismshift">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="row">
            <Triangle />
            <b>SPECTRA</b>
            <span className="tiny">/ 380–740 nm</span>
          </div>
          <div className="spread">
            <button
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
              className="pill"
            >
              <Combine />
              {active ? "Disperse" : "Recombine"}
            </button>
            <span className="tiny">{active ? "WHITE" : "VISIBLE"} LIGHT</span>
          </div>
        </div>
      </div>
      <style>{`
.fg-prismshift {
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
 & .scene{background:radial-gradient(ellipse at bottom,#141637,#05050a 75%)}& b{letter-spacing:.15em}
}
@media(prefers-reduced-motion:reduce){.fg-prismshift *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
