import { useState } from "react"
import { Observatory, type SkyFrame } from "../fx/Observatory"
import { Infinity as Loop, Shuffle } from "lucide-react"
function paint({ c, t, mix: m, x, y, random: r, glow }: SkyFrame) {
  c.rotate(t * 0.12 + x * 0.68)
  c.globalCompositeOperation = "lighter"
  for (let k = 0; k < 118; k++) {
    const f = k / 118,
      a = t * 0.35 + f * 1.8 + y * 2
    c.strokeStyle =
      "hsla(" + (147 + f * 110 + m * 88) + ",96%,64%," + (0.12 + 0.28 * ((k % 8) / 8)) + ")"
    c.lineWidth = k % 9 === 0 ? 1.7 : 0.65
    c.beginPath()
    for (let i = 0; i <= 280; i++) {
      const w = (i / 280) * Math.PI * 2,
        R = 105 + Math.sin(w * 3 + a) * (38 + f * 23)
      const X = R * Math.cos(2 * w) + m * 32 * Math.cos(w * 5 + a)
      const Y = R * Math.sin(2 * w) - m * 30 * Math.sin(w * 5 + a)
      c.lineTo(X + 19 * Math.cos(w + a * 2), Y + 18 * Math.sin(w * 3 + a * 2))
    }
    c.closePath()
    c.stroke()
  }
  glow(0, 0, 200, m > 0.5 ? "#c12bff22" : "#00eeee1f")
}
export default function FluxGarden({
  paused,
  speed,
}: { paused?: boolean; speed?: number } = {}) {
  const [active, toggle] = useState(false)
  return (
    <div className="fg-fluxgarden">
      <div className="scene">
        <Observatory draw={paint} active={active} speed={speed} paused={paused} />
        <div className="hud">
          <div className="row">
            <Loop />
            <b>Flux</b>
          </div>
          <div className="spread">
            <span className="tiny">Wave / {active ? "05" : "03"}</span>
            <button
              className="pill"
              aria-pressed={active}
              onClick={() => toggle(!active)}
              type="button"
            >
              <Shuffle />
              Reweave
            </button>
          </div>
        </div>
      </div>
      <style>{`
.fg-fluxgarden {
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
 & .scene{background:radial-gradient(ellipse at top,#10232e,#020811)}
}
@media(prefers-reduced-motion:reduce){.fg-fluxgarden *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
