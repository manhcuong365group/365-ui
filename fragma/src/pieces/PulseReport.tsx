import { useState } from "react"
import { ArrowUpRight, ChartNoAxesColumn } from "lucide-react"

export default function PulseReport() {
  const [week, set] = useState(0),
    [day, inspect] = useState(4)
  const data = [
    [24, 47, 43, 66, 85, 52, 31],
    [35, 54, 39, 31, 72, 50, 27],
  ][week]
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  return (
    <div className="fg-pulsereport">
      <div className="scene">
        <div className="report">
          <div className="spread">
            <b className="row">
              <ChartNoAxesColumn />
              Visitors
            </b>
            <div className="period">
              {["This week", "Last week"].map((v, i) => (
                <button key={v} onClick={() => set(i)} aria-pressed={week === i}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="row">
            <strong>{(data[day] * 137).toLocaleString("en-US")}</strong>
            <span className="row tiny">
              <ArrowUpRight />
              {days[day]}
            </span>
          </div>
          <div className="graph">
            {data.map((v, i) => (
              <button
                key={i}
                aria-label={days[i] + " " + v * 137}
                aria-pressed={day === i}
                onClick={() => inspect(i)}
              >
                <i style={{ height: v + "%" }} />
                <small>{days[i]}</small>
              </button>
            ))}
          </div>
        </div>
      </div>
      <style>{`
.fg-pulsereport {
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

& .scene{background:#0c1919;color:#f0fbf5;--active:var(--fg-accent,#a2ffd2)}
& .report{width:27.5em;padding:1.4em;border:1px solid #33534d;border-radius:1.3em;background:linear-gradient(160deg,#213c36,#112423 70%)}
& .period{border-radius:.61em;padding:.23em;background:#0d211e}
& .period button{padding:.54em .8em;border-radius:.48em;font-size:.83em}
& .period button[aria-pressed=true]{background:#325149}
& strong{font-weight:510;font-size:3.5em;letter-spacing:-.072em;font-variant-numeric:tabular-nums}
& .tiny{color:var(--active);margin-left:.8em}
& .graph{display:flex;gap:.68em;height:8.8em;background:repeating-linear-gradient(#88ecb018 0 1px,transparent 1px 2.34em)}
& .graph button{flex:1;flex-direction:column;justify-content:end}
& .graph i{display:block;width:100%;background:repeating-linear-gradient(-45deg,#417a6f 0 .24em,#35675e .24em .46em);border-radius:.5em;transition:height calc(.6s / var(--fg-rate,1)) cubic-bezier(.22,.9,.2,1)}
& .graph [aria-pressed=true] i{background:linear-gradient(var(--active),#23a883);box-shadow:0 -.5em 1.8em #7dffd435}
& small{color:#bdd2cd}
}
@media(prefers-reduced-motion:reduce){.fg-pulsereport *{animation:none!important;transition:none!important}}
`}</style>
    </div>
  )
}
