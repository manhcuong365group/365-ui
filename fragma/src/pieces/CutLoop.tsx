import { useState } from "react"
import { Play, Pause } from "lucide-react"

export default function CutLoop() {
  const [a, left] = useState(3),
    [b, right] = useState(14),
    [run, toggle] = useState(false)
  return (
    <div className="fg-cutloop">
      <div className="scene14">
        <section>
          <div className="spread14">
            <button type="button" onClick={() => toggle(!run)}>
              {run ? <Pause /> : <Play />}
              {run ? "Pause" : "Loop"}
            </button>
            <strong>
              {a}s — {b}s
            </strong>
          </div>
          <div className="track14">
            {Array.from({ length: 80 }, (_, i) => (
              <b
                key={i}
                data-on={i >= a * 4 && i < b * 4}
                style={{ height: 12 + Math.abs(Math.sin(i * 0.31) * Math.sin(i * 3.7)) * 85 + "%" }}
              />
            ))}
            {run && (
              <i
                key={a + "-" + b}
                style={{
                  left: a * 5 + "%",
                  width: (b - a) * 5 + "%",
                  animationDuration: b - a + "s",
                }}
              />
            )}
          </div>
          <label>
            In
            <input
              type="range"
              min={0}
              max={19}
              value={a}
              onChange={(e) => left(Math.min(b - 1, +e.target.value))}
            />
          </label>
          <label>
            Out
            <input
              type="range"
              min={1}
              max={20}
              value={b}
              onChange={(e) => right(Math.max(a + 1, +e.target.value))}
            />
          </label>
        </section>
      </div>
      <style>{`
.fg-cutloop{
position:relative;width:100%;height:100%;container-type:size;overflow:hidden;isolation:isolate;
& *,& *::before,& *::after{box-sizing:border-box}
& .scene14{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;font:520 min(3.15cqw,4.6cqh,30px)/1.28 "Inter Variable",system-ui,sans-serif;letter-spacing:-.025em;--rate:var(--fg-rate,1)}
& button,& input,& select{font:inherit;letter-spacing:inherit;color:inherit;border:0;background:none;padding:0;min-width:0}
& button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:.52em;transition:transform calc(.22s / var(--rate)),background-color calc(.25s / var(--rate))}
& button:hover{filter:brightness(1.08)}
& button:active{transform:scale(.955)}
& :focus-visible{outline:.14em solid #5592ff;outline-offset:.18em}
& svg.lucide{width:1.35em;height:1.35em;flex:none}
& .row14,& .spread14{display:flex;align-items:center;gap:.64em}
& .spread14{justify-content:space-between}
& .tag14{font:650 .77em/1.3 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.09em}
& .headline14{font-size:2.22em;line-height:1.04;letter-spacing:-.06em}

background:linear-gradient(150deg,#341f54,#0e1023);color:#e9e0ff;
& section{width:25em}
& button{padding:.82em 1.4em;background:#d8b4ff;color:#25183a;border-radius:3em}
& strong{font:1.45em monospace}
& .track14{position:relative;display:flex;align-items:center;gap:.11em;height:7.8em;margin:1.1em 0}
& b{background:#615574;flex:1;border-radius:1em}
& b[data-on=true]{background:linear-gradient(#bd9cff,#ff94dd)}
& i{position:absolute;height:100%;border-left:.18em solid white;animation:fgLoop14 linear infinite}
& label{display:flex;align-items:center;justify-content:space-between;margin:.85em 0}
& input{width:21em;accent-color:#ffc0ed}
}
@keyframes fgLoop14{to{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.fg-cutloop *,.fg-cutloop *::before,.fg-cutloop *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
