import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Sparkles, Maximize, Minimize } from "lucide-react"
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

  c.rotate(-0.4 + x * 0.46)
  c.scale(1, 0.68 + m * 0.16 + y * 0.19)
  c.globalCompositeOperation = "lighter"
  glow(0, 0, 248, "#3834968a")
  glow(0, 0, 125, "#ce65db83")
  glow(0, 0, 55, "#ff9345")
  for (let i = 0; i < 10500; i++) {
    const q = r() ** 0.8,
      R = q * 239,
      a = q * (6 - 2 * m) + (i % 3) * 2.0944 + t * 0.19 + 1.5 * r() ** 3 + 0.2 * Math.sin(R / 22)
    const X = R * Math.cos(a) + (r() + r() - 1) * 27,
      Y = R * Math.sin(a) + (r() + r() - 1) * 27
    const size = 0.42 + r() ** 6 * 1.88
    c.fillStyle = i % 7 === 0 ? "#fca9b9a6" : i % 3 === 0 ? "#6389f493" : "#a69dff70"
    c.fillRect(X, Y, size, size)
    if (i % 21 === 0) glow(X, Y, 9 + r() * 26, i % 3 === 0 ? "#568eff13" : "#914ced18")
  }
  glow(0, 0, 46, "#ffdeaa")
  glow(0, 0, 27, "#fffded")
}
export default function SpiralAtlas({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-spiralatlas">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div>
            <span className="tiny">
              <Sparkles /> DEEP FIELD
            </span>
            <br />
            <strong>Cygnus</strong>
          </div>
          <div className="spread">
            <span className="tiny">RA 20ʰ　DEC +42°</span>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
              aria-label="Unfold galaxy"
            >
              {active ? <Minimize /> : <Maximize />}
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-spiralatlas {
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
 & strong{font:italic 2.35em Georgia!important}& .tiny{color:#d4ccff}
}
@media(prefers-reduced-motion:reduce){.fg-spiralatlas *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
