import { useState } from "react"
import { Plus, Minus, Layers } from "lucide-react"

export default function SeatMeter() {
  const [n, seat] = useState(4)
  const [annual, cycle] = useState(false)
  return (
    <div className="fg-seatmeter">
      <div className="scene14">
        <section>
          <div className="spread14">
            <b className="row14">
              <Layers />
              Studio plan
            </b>
            <button type="button" aria-pressed={annual} onClick={() => cycle(!annual)}>
              {annual ? "Annual −20%" : "Monthly"}
            </button>
          </div>
          <strong aria-live="polite">
            ${n * (annual ? 96 : 10)}
            <small> / {annual ? "yr" : "mo"}</small>
          </strong>
          <div className="row14">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} data-on={n > i} />
            ))}
          </div>
          <div className="spread14">
            <button
              type="button"
              aria-label="Remove seat"
              disabled={n === 1}
              onClick={() => seat(n - 1)}
            >
              <Minus />
            </button>
            {n} seats
            <button
              type="button"
              aria-label="Add seat"
              disabled={n === 10}
              onClick={() => seat(n + 1)}
            >
              <Plus />
            </button>
          </div>
        </section>
      </div>
      <style>{`
.fg-seatmeter{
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
& section{width:23.2em;padding:1.58em;border-radius:1.5em;display:grid;gap:1.05em;box-shadow:0 .8em 2em #0002}
& input{width:100%;padding:.85em 1em;background:#81839c18;border-radius:.68em;font-size:1em}
& button{font-weight:660;padding:.89em;border-radius:.85em;flex:1}
& p{margin:0;font-size:.9em}

background:#bddd61;color:#27251f;
& section{background:#fffbe6;border:.12em solid;box-shadow:.45em .45em}
& button{flex:none;background:#1f211e;color:white;padding:.65em .8em}
& strong{font-size:3.48em;letter-spacing:-.075em}
& small{font-size:.28em;letter-spacing:0}
& i{height:2.3em;background:#e5e4cf;flex:1;border-radius:.25em;transition:transform calc(.31s / var(--rate));transform:scaleY(.55)}
& i[data-on=true]{background:#709729;transform:none}
}

@media(prefers-reduced-motion:reduce){.fg-seatmeter *,.fg-seatmeter *::before,.fg-seatmeter *::after{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
